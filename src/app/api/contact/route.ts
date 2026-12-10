import { NextRequest, NextResponse } from "next/server";

const RECIPIENT_EMAIL = "ateefa.hafeez412@gmail.com";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const name = String(body?.name ?? "").trim();
    const email = String(body?.email ?? "").trim();
    const subject = String(body?.subject ?? "").trim();
    const message = String(body?.message ?? "").trim();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Please fill in your name, email, and message." },
        { status: 400 }
      );
    }

    const emailSubject = subject || `Portfolio Inquiry from ${name}`;

    // If RESEND_API_KEY is configured, send directly via Resend
    const resendApiKey = process.env.RESEND_API_KEY;
    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [RECIPIENT_EMAIL],
          reply_to: email,
          subject: emailSubject,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        const errText = await resendRes.text();
        return NextResponse.json(
          { error: `Email service error: ${errText}` },
          { status: 502 }
        );
      }

      return NextResponse.json({ ok: true, provider: "resend" });
    }

    // Otherwise instruct client to submit directly via FormSubmit
    return NextResponse.json({ ok: true, useClientFormSubmit: true });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error sending message." },
      { status: 500 }
    );
  }
}
