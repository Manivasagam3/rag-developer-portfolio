import { NextRequest, NextResponse } from "next/server";
import { PROFILE_META } from "@/lib/portfolioData";

export const runtime = "nodejs";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export async function POST(req: NextRequest) {
  let body: unknown;

  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Please submit a valid message." },
      { status: 400 }
    );
  }

  if (!isRecord(body)) {
    return NextResponse.json(
      { error: "Please submit a valid message." },
      { status: 400 }
    );
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (
    name.length < 2 ||
    name.length > 80 ||
    email.length > 254 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    message.length < 10 ||
    message.length > 3000
  ) {
    return NextResponse.json(
      { error: "Please check your name, email, and message, then try again." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !from) {
    console.error("Contact form requires RESEND_API_KEY and CONTACT_FROM_EMAIL.");
    return NextResponse.json(
      {
        error: `The contact form isn't configured yet. Please email me at ${PROFILE_META.email}.`,
      },
      { status: 503 }
    );
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [PROFILE_META.email],
        reply_to: email,
        subject: `Portfolio message from ${name}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.error(`Resend rejected contact message (${response.status}).`);
      return NextResponse.json(
        {
          error: `Your message couldn't be sent. Please email me at ${PROFILE_META.email}.`,
        },
        { status: 502 }
      );
    }

    return NextResponse.json({ message: "Message sent." });
  } catch (error) {
    console.error("Contact message delivery failed.", error);
    return NextResponse.json(
      {
        error: `Your message couldn't be sent. Please email me at ${PROFILE_META.email}.`,
      },
      { status: 502 }
    );
  }
}
