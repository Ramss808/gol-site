"use server";

import { promises as fs } from "fs";
import path from "path";

export type FormState = { ok: boolean; message: string };

export async function submitInquiry(
  prev: FormState,
  formData: FormData
): Promise<FormState> {
  // کادر مخفی برای شناسایی رباتی که فرم را خودکار پر می‌کند
  if (String(formData.get("website") ?? "") !== "") {
    return { ok: true, message: "درخواست شما ثبت شد." };
  }

  const name = String(formData.get("name") ?? "").trim();
  const company = String(formData.get("company") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (name.length < 3) {
    return { ok: false, message: "لطفاً نام خود را وارد کنید." };
  }
  if (phone.length < 8) {
    return { ok: false, message: "شماره تماس معتبر وارد کنید." };
  }
  if (message.length < 10) {
    return { ok: false, message: "لطفاً شرح درخواست را کامل‌تر بنویسید." };
  }

  const entry = {
    id: Date.now(),
    createdAt: new Date().toISOString(),
    name,
    company,
    phone,
    email,
    message,
  };

  const dir = path.join(process.cwd(), "data");
  const file = path.join(dir, "inquiries.json");
  await fs.mkdir(dir, { recursive: true });

  let list: unknown[] = [];
  try {
    list = JSON.parse(await fs.readFile(file, "utf8"));
  } catch {
    // فایل هنوز وجود ندارد؛ از فهرست خالی شروع می‌کنیم
  }
  list.push(entry);
  await fs.writeFile(file, JSON.stringify(list, null, 2), "utf8");

  return {
    ok: true,
    message: "درخواست شما ثبت شد. به‌زودی با شما تماس می‌گیریم.",
  };
}