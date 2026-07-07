import { NextResponse } from "next/server";

type Body = {
  name?: string;
  subject?: string;
  company?: string;
  email?: string;
  phone?: string;
  message?: string;
  locale?: string;
};

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const email = (body.email ?? "").trim();
  const name = (body.name ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (!name || name.length < 2) {
    return NextResponse.json({ ok: false, error: "name" }, { status: 400 });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "email" }, { status: 400 });
  }
  if (!subject || subject.length < 2) {
    return NextResponse.json({ ok: false, error: "subject" }, { status: 400 });
  }
  if (!message || message.length < 10) {
    return NextResponse.json({ ok: false, error: "message" }, { status: 400 });
  }

  const payload = {
    name,
    subject,
    company: (body.company ?? "").trim() || null,
    email,
    phone: (body.phone ?? "").trim() || null,
    message,
    locale: body.locale ?? "fr",
    receivedAt: new Date().toISOString(),
  };

  if (process.env.NODE_ENV === "development") {
    console.info("[contact]", payload);
  }

  /** Branchez ici Odoo, e-mail transactionnel (Resend, etc.) ou webhook CRM. */
  return NextResponse.json({ ok: true });
}
