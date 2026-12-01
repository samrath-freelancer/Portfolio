import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  company: z.string().optional(),
  budget: z.string().optional(),
  projectType: z.string().optional(),
  message: z.string().min(10),
  // Honeypot field — must be empty for a valid submission
  website: z.string().optional(),
});

export async function POST(req: Request) {
  try {
    const body = schema.parse(await req.json());

    // Honeypot check: if the hidden field is filled, it's likely a bot
    if (body.website && body.website.trim() !== "") {
      return NextResponse.json({ ok: false, error: "Spam detected" }, { status: 400 });
    }

    // TODO: Wire up your email provider here.
    // Example with Resend (npm install resend):
    // import { Resend } from "resend";
    // const resend = new Resend(process.env.RESEND_API_KEY);
    // await resend.emails.send({
    //   from: "Portfolio <onboarding@resend.dev>",
    //   to: process.env.CONTACT_EMAIL || "hello@yourdomain.com",
    //   subject: `New portfolio contact: ${body.name}`,
    //   reply_to: body.email,
    //   text: JSON.stringify({ ...body, website: undefined }, null, 2),
    // });

    console.log("[portfolio] New contact form submission:", {
      ...body,
      website: undefined,
    });

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }
}
