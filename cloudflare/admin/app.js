const labels = { parts: "قطعات", machines: "ماشین‌آلات", clients: "مشتریان", inquiries: "استعلام‌ها" };
const singular = { parts: "قطعه", machines: "ماشین‌آلات", clients: "مشتری" };
const states = { new: "جدید", review: "در حال بررسی", done: "پاسخ داده شد" };
const login = document.querySelector("#login");
const panel = document.querySelector("#panel");
const editor = document.querySelector("#editor");
const list = document.querySelector("#list");
const filter = document.querySelector("#filter");
const filterLabel = document.querySelector("#filter-label");
const addRecord = document.querySelector("#add-record");
const count = document.querySelector("#count");
const nav = [...document.querySelectorAll("[data-kind]")];
let catalog = [];
let view = 0;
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
  const response = await fetch("/api/manage/" + path, options);
  if (response.status === 401) signInAgain();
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
  editor.hidden = false;
  const form = element("form", "", editor);
  form.className = "record-form";
  element("h3", (doc.id ? "ویرایش " : "افزودن ") + singular[kind], form);
  const name = input(form, "نام", "name", doc.name);
  name.required = true;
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
    rows.className = "specs";
    function addSpec(spec = {}) {
      const row = element("div", "", rows);
      row.className = "spec-row";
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
  const controls = element("div", "", form);
  controls.className = "form-actions";
  const save = element("button", "ذخیره", controls);
  save.className = "primary";
  button(controls, "انصراف", closeEditor);
  name.focus({ preventScroll: true });
  editor.scrollIntoView({ block: "nearest" });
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
      if (current === kind) await show(kind);
    } catch (error) { status(error.message); }
    finally { save.disabled = false; }
  });
}

function closeEditor() {
  editor.replaceChildren();
  editor.hidden = true;
}

function empty(title, detail) {
  const box = element("div", "", list);
  box.className = "empty";
  element("strong", title, box);
  if (detail) element("p", detail, box);
}

function normalize(value) {
  return String(value ?? "").replaceAll("ي", "ی").replaceAll("ك", "ک").trim().toLowerCase();
}

function renderCatalog() {
  const kind = current;
  if (kind === "inquiries") return;
  list.replaceChildren();
  const query = normalize(filter.value);
  const docs = catalog.filter((doc) => normalize([doc.name, doc.summary, doc.slug].filter(Boolean).join(" ")).includes(query));
  count.hidden = false;
  count.textContent = new Intl.NumberFormat("fa-IR").format(docs.length) + " مورد";
  if (!docs.length) {
    empty(query ? "نتیجه‌ای پیدا نشد" : "هنوز موردی ثبت نشده است", query ? "عبارت دیگری را امتحان کنید." : "برای شروع، از دکمهٔ افزودن استفاده کنید.");
  }
  for (const doc of docs) {
    const row = element("article", "", list);
    row.className = "catalog-row";
    const thumbnail = element("div", "", row);
    thumbnail.className = "thumbnail";
    const image = doc.image ?? doc.logo;
    if (image) {
      const picture = element("img", "", thumbnail);
      picture.src = image.url;
      picture.alt = image.alt ?? "";
      picture.loading = "lazy";
    } else thumbnail.textContent = doc.name.charAt(0);
    const info = element("div", "", row);
    info.className = "row-info";
    element("h3", doc.name, info);
    if (doc.summary) element("p", doc.summary, info);
    const actions = element("div", "", row);
    actions.className = "row-actions";
    button(actions, "ویرایش", () => catalogEditor(kind, doc)).setAttribute("aria-label", "ویرایش " + doc.name);
    const remove = button(actions, "حذف", async () => {
      if (!confirm("«" + doc.name + "» حذف شود؟")) return;
      const result = await api("catalog/" + kind + "/" + doc.id, { method: "DELETE" });
      status(result.published ? "حذف شد و ساخت نسخهٔ تازه آغاز شد." : "حذف شد. برای انتشار از دکمهٔ انتشار استفاده کنید.");
      if (current === kind) await show(kind);
    });
    remove.className = "danger";
    remove.setAttribute("aria-label", "حذف " + doc.name);
  }
}

function renderInquiries(entries, more) {
  if (!entries.length) empty("درخواستی ثبت نشده است", "درخواست‌های فرم سایت اینجا نمایش داده می‌شوند.");
  for (const entry of entries) {
    const card = element("article", "", list);
    card.className = "inquiry";
    const top = element("div", "", card);
    top.className = "inquiry-header";
    const info = element("div", "", top);
    element("h3", [entry.name, entry.company, entry.partName].filter(Boolean).join("، "), info);
    const contact = element("p", "", info);
    [entry.phone, entry.email, entry.createdAt].filter(Boolean).forEach((value, i) => {
      if (i) contact.append(" · ");
      element("bdi", value, contact);
    });
    const controls = element("div", "", top);
    controls.className = "row-actions";
    const select = element("select", "", controls);
    select.setAttribute("aria-label", "وضعیت درخواست " + entry.name);
    for (const [value, label] of Object.entries(states)) element("option", label, select).value = value;
    select.value = entry.status;
    button(controls, "ذخیرهٔ وضعیت", async () => {
      await post("inquiries/" + entry.id, { status: select.value });
      status("وضعیت ذخیره شد.");
    });
    element("pre", entry.message, card);
    if (entry.file) {
      const attachment = element("div", "", card);
      button(attachment, "دریافت پیوست", async () => {
        const url = URL.createObjectURL(await api("inquiries/" + entry.id + "/file", {}, true));
        const link = element("a");
        link.href = url;
        link.download = entry.file;
        link.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      });
    }
  }
  if (page || more) {
    const pagination = element("div", "", list);
    pagination.className = "pagination";
    if (page) button(pagination, "صفحهٔ قبل", () => { page--; return show("inquiries"); });
    if (more) button(pagination, "صفحهٔ بعد", () => { page++; return show("inquiries"); });
  }
}

async function show(kind) {
  const request = ++view;
  current = kind;
  catalog = [];
  document.querySelector("#heading").textContent = labels[kind];
  document.querySelector("#section-title").textContent = kind === "inquiries" ? "درخواست‌های استعلام" : "فهرست " + labels[kind];
  nav.forEach((item) => item.dataset.kind === kind ? item.setAttribute("aria-current", "page") : item.removeAttribute("aria-current"));
  closeEditor();
  filter.value = "";
  filterLabel.hidden = true;
  addRecord.hidden = true;
  count.hidden = true;
  list.replaceChildren();
  list.setAttribute("aria-busy", "true");
  empty("در حال بارگذاری…");
  try {
    if (kind === "inquiries") {
      const { entries, more } = await api("inquiries?page=" + page);
      if (request !== view) return;
      list.replaceChildren();
      renderInquiries(entries, more);
      return;
    }
    const docs = await api("catalog/" + kind);
    if (request !== view) return;
    catalog = docs;
    filterLabel.hidden = false;
    addRecord.hidden = false;
    addRecord.textContent = "افزودن " + singular[kind];
    renderCatalog();
  } catch (error) {
    if (request !== view) return;
    list.replaceChildren();
    empty("بارگذاری انجام نشد", error.message);
    throw error;
  } finally {
    if (request === view) list.setAttribute("aria-busy", "false");
  }
}

addRecord.addEventListener("click", () => catalogEditor(current));
filter.addEventListener("input", renderCatalog);

const signIn = document.querySelector("#sign-in");
function signInAgain() {
  ++view;
  panel.hidden = true;
  signIn.hidden = false;
  closeEditor();
  catalog = [];
  list.replaceChildren();
}

async function session(action, payload) {
  const options = payload === undefined ? undefined : {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  };
  const response = await fetch("/api/admin/" + action, options);
  const result = await response.json();
  if (!response.ok) throw new Error(result.error ?? result.message ?? "ورود به پنل انجام نشد.");
  return result;
}

async function openPanel() {
  await show("parts");
  login.reset();
  signIn.hidden = true;
  panel.hidden = false;
  document.querySelector("#heading").focus();
  status("");
}

login.addEventListener("submit", async (event) => {
  event.preventDefault();
  const submit = login.querySelector("button");
  submit.disabled = true;
  try {
    await session("login", { password: new FormData(login).get("password") });
    await openPanel();
  } catch (error) { status(error.message); }
  finally { submit.disabled = false; }
});
session("session").then(({ authenticated }) => {
  if (authenticated) return openPanel();
}).catch((error) => status(error.message));
nav.forEach((item) => item.addEventListener("click", () => {
  page = 0;
  show(item.dataset.kind).catch((error) => status(error.message));
}));
document.querySelector("#publish").onclick = () => post("publish", {}).then(() => status("درخواست انتشار به گیت‌هاب فرستاده شد.")).catch((error) => status(error.message));
document.querySelector("#logout").onclick = async () => {
  try {
    await session("logout", {});
    signInAgain();
    status("");
    login.querySelector("input").focus();
  } catch (error) { status(error.message); }
};

const passwordDialog = document.querySelector("#password-dialog");
const recoveryToken = new URLSearchParams(location.hash.slice(1)).get("reset");

function passwordForm(mode) {
  passwordDialog.replaceChildren();
  const labels = { forgot: "بازیابی رمز", reset: "انتخاب رمز جدید", change: "تغییر رمز" };
  const form = element("form", "", passwordDialog);
  element("h2", labels[mode], form).id = "password-title";
  if (mode === "forgot") element("p", "لینک بازیابی به ایمیل ثبت‌شدهٔ مدیر ارسال می‌شود.", form);
  if (mode === "change") {
    const currentPassword = input(form, "رمز فعلی", "password", "", "password");
    currentPassword.required = true;
    currentPassword.autocomplete = "current-password";
  }
  if (mode !== "forgot") {
    for (const [label, name] of [["رمز جدید", "newPassword"], ["تکرار رمز جدید", "confirm"]]) {
      const field = input(form, label, name, "", "password");
      field.required = true;
      field.minLength = 12;
      field.maxLength = 200;
      field.autocomplete = "new-password";
    }
  }
  const message = element("p", "", form);
  message.setAttribute("role", "status");
  const controls = element("div", "", form);
  controls.className = "form-actions";
  const submit = element("button", mode === "forgot" ? "ارسال لینک بازیابی" : "ذخیرهٔ رمز", controls);
  submit.className = "primary";
  button(controls, "بستن", () => passwordDialog.close());
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form));
    if (values.newPassword !== values.confirm) {
      message.textContent = "رمز جدید و تکرار آن یکسان نیستند.";
      return;
    }
    submit.disabled = true;
    try {
      await session(mode, { password: values.password, newPassword: values.newPassword, token: recoveryToken });
      if (mode === "forgot") {
        message.textContent = "لینک بازیابی ارسال شد. پوشهٔ هرزنامه را هم بررسی کنید.";
        submit.hidden = true;
        return;
      }
      passwordDialog.close();
      signInAgain();
      status("رمز تغییر کرد. با رمز تازه وارد شوید.");
    } catch (error) {
      message.textContent = error.message;
    } finally { submit.disabled = false; }
  });
  passwordDialog.showModal();
}

document.querySelector("#forgot-password").onclick = () => passwordForm("forgot");
document.querySelector("#change-password").onclick = () => passwordForm("change");
if (recoveryToken) {
  history.replaceState(null, "", location.pathname + location.search);
  passwordForm("reset");
}
