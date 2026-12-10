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

    // Option 1: Send via Resend if RESEND_API_KEY is configured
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

    // Option 2: Zero-config delivery via FormSubmit
    const origin = request.headers.get("origin") || "https://ateefa-portfolio.vercel.app";
    const formSubmitRes = await fetch(
      `https://formsubmit.co/ajax/${encodeURIComponent(RECIPIENT_EMAIL)}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Origin: origin,
          Referer: origin,
        },
        body: JSON.stringify({
          name,
          email,
          _subject: emailSubject,
          _replyto: email,
          _template: "table",
          message,
        }),
      }
    );

    const data = await formSubmitRes.json().catch(() => null);

    if (!formSubmitRes.ok || data?.success === "false" || data?.success === false) {
      return NextResponse.json(
        {
          error:
            data?.message ||
            "Could not deliver message right now. Please email ateefa.hafeez412@gmail.com directly.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      provider: "formsubmit",
      message: data?.message || "Message sent!",
    });
  } catch {
    return NextResponse.json(
      { error: "Unexpected error sending message." },
      { status: 500 }
    );
  }
}
