"use client";
import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { name, email, type, message } = await req.json();

    if (!name || !email || !message) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to: "kolawolepsalmson@gmail.com",
      replyTo: email,
      subject: `New message from ${name} — ${type || "Portfolio Contact"}`,
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; background: #09090b; color: #ffffff; padding: 32px; border-radius: 12px;">
          <h2 style="color: #6ee7b7; margin: 0 0 24px;">New Portfolio Message</h2>

          <table style="width: 100%; border-collapse: collapse;">
            <tr>
              <td style="padding: 10px 0; color: #a1a1aa; font-size: 13px; width: 120px;">Name</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${name}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #a1a1aa; font-size: 13px;">Email</td>
              <td style="padding: 10px 0; color: #6ee7b7; font-size: 14px;">${email}</td>
            </tr>
            <tr>
              <td style="padding: 10px 0; color: #a1a1aa; font-size: 13px;">Project Type</td>
              <td style="padding: 10px 0; color: #ffffff; font-size: 14px;">${type || "Not specified"}</td>
            </tr>
          </table>

          <div style="margin-top: 24px; padding: 20px; background: #1c1c1f; border-radius: 8px; border-left: 3px solid #6ee7b7;">
            <p style="color: #a1a1aa; font-size: 12px; margin: 0 0 8px; text-transform: uppercase; letter-spacing: 0.08em;">Message</p>
            <p style="color: #ffffff; font-size: 14px; line-height: 1.7; margin: 0;">${message.replace(/\n/g, "<br/>")}</p>
          </div>

          <p style="margin-top: 24px; color: #52525b; font-size: 12px;">
            Reply directly to this email to respond to ${name}.
          </p>
        </div>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "Failed to send message" },
      { status: 500 }
    );
  }
}