import { NextResponse } from 'next/server';
import { Resend } from 'resend';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    // Honeypot: silently accept automated submissions without sending mail.
    if (body.website) return NextResponse.json({ ok: true });
    const name = String(body.name ?? '').trim();
    const email = String(body.email ?? '').trim();
    const subject = String(body.subject ?? '').trim();
    const message = String(body.message ?? '').trim();
    if (name.length < 2 || name.length > 100 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200 || subject.length < 3 || subject.length > 150 || message.length < 10 || message.length > 4000) {
      return NextResponse.json({ error: 'Invalid form data' }, { status: 400 });
    }
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.CONTACT_FROM_EMAIL;
    const to = process.env.CONTACT_TO_EMAIL;
    if (!apiKey || !from || !to) return NextResponse.json({ error: 'Contact service is not configured yet' }, { status: 503 });
    const resend = new Resend(apiKey);
    const safeSubject = subject.replace(/[\r\n]+/g, ' ').slice(0, 150);
    const result = await resend.emails.send({
      from, to, replyTo: email,
      subject: `Web sitesi iletişim: ${safeSubject}`,
      text: `Ad: ${name}\nE-posta: ${email}\nKonu: ${safeSubject}\n\nMesaj:\n${message}`
    });
    if (result.error) return NextResponse.json({ error: 'Email provider error' }, { status: 502 });
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: 'Unexpected error' }, { status: 500 });
  }
}
