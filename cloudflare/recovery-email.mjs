import { EmailMessage } from "cloudflare:email";

export async function sendRecovery(env, destination, url) {
  const from = env.RECOVERY_FROM;
  const text = "برای تنظیم رمز جدید پنل گیتی صنعت بزرگمهر، لینک زیر را باز کنید. لینک ۱۵ دقیقه معتبر است و فقط یک بار کار می‌کند.\r\n\r\n" + url;
  const body = btoa(String.fromCharCode(...new TextEncoder().encode(text)));
  const raw = [
    "From: " + from,
    "To: " + destination,
    "Subject: Gitisanaat admin password reset",
    "MIME-Version: 1.0",
    "Content-Type: text/plain; charset=UTF-8",
    "Content-Transfer-Encoding: base64",
    "",
    ...body.match(/.{1,76}/g),
    "",
  ].join("\r\n");
  await env.RECOVERY_MAIL.send(new EmailMessage(from, destination, raw));
}
