const labels = { parts: "قطعات", machines: "ماشین‌آلات", clients: "مشتریان", inquiries: "استعلام‌ها" };
const states = { new: "جدید", review: "در حال بررسی", done: "پاسخ داده شد" };
const login = document.querySelector("#login");
const panel = document.querySelector("#panel");
const editor = document.querySelector("#editor");
const list = document.querySelector("#list");
let token = "";
let current = "parts";
let page = 0;

function element(tag, text, parent) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  parent?.append(node);
  return node;
}
function status(message) { document.querySelector("#status").textContent = message; }
function button(parent, text, action) {
  const control = element("button", text, parent);
  control.type = "button";
  control.addEventListener("click", async () => {
    control.disabled = true;
    try { await action(); } catch (error) { status(error.message); }
    finally { control.disabled = false; }
  });
  return control;
}
async function api(path, options = {}, file = false) {
  const headers = new Headers(options.headers);
  headers.set("Authorization", "Bearer " + token);
  const response = await fetch("/api/manage/" + path, { ...options, headers });
  if (response.ok && file) return response.blob();
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result.error ?? result.message ?? "عملیات انجام نشد.");
  return result;
}
function post(path, data) {
  return api(path, { method: "POST", body: JSON.stringify(data), headers: { "Content-Type": "application/json" } });
}
function input(form, label, name, value, type = "text") {
  const wrapper = element("label", label, form);
  const field = element(type === "textarea" ? "textarea" : "input", "", wrapper);
  if (field.tagName === "INPUT") field.type = type;
  field.name = name;
  if (type === "checkbox") field.checked = Boolean(value);
  else if (type !== "file") field.value = value ?? "";
  return field;
}
function catalogEditor(kind, doc = {}) {
  editor.replaceChildren();
  const form = element("form", "", editor);
  element("h3", doc.id ? "ویرایش" : "افزودن", form);
  input(form, "نام", "name", doc.name).required = true;
  if (kind !== "clients") input(form, "توضیح کوتاه", "summary", doc.summary, "textarea").required = true;
  if (kind === "parts") {
    const slug = input(form, "نشانی قطعه", "slug", doc.slug);
    slug.required = true;
    slug.dir = "ltr";
    slug.pattern = "[a-zA-Z0-9][a-zA-Z0-9_\\-]*";
    if (doc.id) slug.readOnly = true;
    const category = element("select", "", element("label", "دسته‌بندی", form));
    category.name = "category";
    const empty = element("option", "بدون دسته‌بندی", category);
    empty.value = "";
    fetch("/categories.json").then((response) => response.json()).then((items) => {
      for (const item of items) {
        const option = element("option", item.title, category);
        option.value = item.slug;
      }
      if (doc.category && !items.some((item) => item.slug === doc.category)) {
        element("option", doc.category, category).value = doc.category;
      }
      category.value = doc.category ?? "";
    }).catch(() => status("فهرست دسته‌ها بارگذاری نشد."));
    input(form, "توضیحات", "description", doc.description, "textarea");
    const rows = element("div", "", form);
    function addSpec(spec = {}) {
      const row = element("div", "", rows);
      input(row, "عنوان مشخصه", "specLabel", spec.label);
      input(row, "مقدار مشخصه", "specValue", spec.value);
      button(row, "حذف مشخصه", () => row.remove());
    }
    for (const spec of doc.specs ?? []) addSpec(spec);
    button(form, "افزودن مشخصه", () => addSpec());
  }
  if (kind === "machines") input(form, "تعداد", "count", doc.count, "number").min = "0";
  if (kind === "clients") {
    input(form, "ترتیب نمایش", "order", doc.order ?? 100, "number").min = "0";
    input(form, "نمایش در صفحهٔ اصلی", "showOnHome", doc.showOnHome ?? true, "checkbox");
  }
  const oldImage = doc.image ?? doc.logo;
  const photo = input(form, "عکس یا لوگو، حداکثر ۲ مگابایت", "photo", null, "file");
  photo.accept = "image/jpeg,image/png,image/webp,image/gif";
  input(form, "متن جایگزین عکس", "alt", oldImage?.alt);
  if (oldImage) input(form, "برداشتن عکس فعلی", "removeImage", false, "checkbox");
  const save = element("button", "ذخیره", form);
  if (doc.id) button(form, "انصراف", () => catalogEditor(kind));
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    save.disabled = true;
    try {
      const formData = new FormData(form);
      const data = Object.fromEntries(formData);
      const image = photo.files[0];
      let currentImage = formData.has("removeImage") ? null : oldImage;
      if (image) {
        if (image.size > 2 * 1024 * 1024) throw new Error("حجم عکس باید حداکثر ۲ مگابایت باشد.");
        currentImage = await api("image", { method: "POST", body: image, headers: { "Content-Type": image.type } });
      }
      const specs = formData.getAll("specLabel").map((label, i) => ({ label, value: formData.getAll("specValue")[i] }));
      const result = await post("catalog/" + kind + (doc.id ? "/" + doc.id : ""), {
        ...data, specs,
        count: data.count ? Number(data.count) : null,
        order: data.order ? Number(data.order) : 100,
        showOnHome: formData.has("showOnHome"),
        image: currentImage ? { url: currentImage.url, alt: data.alt } : null,
      });
      status(result.published ? "ذخیره شد و ساخت نسخهٔ تازه آغاز شد." : "ذخیره شد. برای انتشار دوباره از دکمهٔ انتشار استفاده کنید.");
      await show(kind);
    } catch (error) { status(error.message); }
    finally { save.disabled = false; }
  });
}
async function show(kind) {
  current = kind;
  document.querySelector("#heading").textContent = labels[kind];
  editor.replaceChildren();
  list.replaceChildren();
  if (kind === "inquiries") {
    const { entries, more } = await api("inquiries?page=" + page);
    if (current !== kind) return;
    if (!entries.length) element("p", "درخواستی ثبت نشده است.", list);
    for (const entry of entries) {
      const card = element("article", "", list);
      element("h3", [entry.name, entry.company, entry.partName].filter(Boolean).join("، "), card);
      element("p", [entry.phone, entry.email, entry.createdAt].filter(Boolean).join(" | "), card);
      element("pre", entry.message, card);
      if (entry.file) button(card, "دریافت پیوست", async () => {
        const url = URL.createObjectURL(await api("inquiries/" + entry.id + "/file", {}, true));
        const link = element("a");
        link.href = url;
        link.download = entry.file;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
      const select = element("select", "", element("label", "وضعیت درخواست", card));
      for (const [value, label] of Object.entries(states)) element("option", label, select).value = value;
      select.value = entry.status;
      button(card, "ذخیرهٔ وضعیت", async () => {
        await post("inquiries/" + entry.id, { status: select.value });
        status("وضعیت ذخیره شد.");
      });
    }
    if (page) button(list, "صفحهٔ قبل", () => { page--; return show(kind); });
    if (more) button(list, "صفحهٔ بعد", () => { page++; return show(kind); });
    return;
  }
  const docs = await api("catalog/" + kind);
  if (current !== kind) return;
  catalogEditor(kind);
  if (!docs.length) element("p", "هنوز موردی ثبت نشده است.", list);
  for (const doc of docs) {
    const card = element("article", "", list);
    element("h3", doc.name, card);
    const image = doc.image ?? doc.logo;
    if (image) {
      const picture = element("img", "", card);
      picture.src = image.url;
      picture.alt = image.alt;
      picture.loading = "lazy";
    }
    button(card, "ویرایش", () => { catalogEditor(kind, doc); editor.scrollIntoView(); });
    button(card, "حذف", async () => {
      if (!confirm("این مورد حذف شود؟")) return;
      const result = await api("catalog/" + kind + "/" + doc.id, { method: "DELETE" });
      status(result.published ? "حذف شد و ساخت نسخهٔ تازه آغاز شد." : "حذف شد. برای انتشار از دکمهٔ انتشار استفاده کنید.");
      await show(kind);
    });
  }
}
login.addEventListener("submit", async (event) => {
  event.preventDefault();
  token = new FormData(login).get("token");
  try {
    await show("parts");
    login.reset();
    login.hidden = true;
    panel.hidden = false;
    status("");
  } catch (error) { token = ""; status(error.message); }
});
document.querySelectorAll("[data-kind]").forEach((item) => item.addEventListener("click", () => {
  page = 0;
  show(item.dataset.kind).catch((error) => status(error.message));
}));
document.querySelector("#publish").onclick = () => post("publish", {}).then(() => status("درخواست انتشار به گیت‌هاب فرستاده شد.")).catch((error) => status(error.message));
document.querySelector("#logout").onclick = () => location.reload();
