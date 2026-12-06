import { NextResponse } from "next/server";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  company: z.string().optional(),
  role: z.string().optional(),
  clientWebsite: z.string().optional(),
  budget: z.string().optional(),
  projectType: z.string().optional(),
  timeline: z.string().optional(),
  message: z.string().min(10),
  // Honeypot field — must be empty for a valid submission
  website: z.string().optional(),
});

export async function POST(req: Request) {
  let body: z.infer<typeof schema>;

  try {
    body = schema.parse(await req.json());
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: false, error: "Spam detected" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const recipient = process.env.CONTACT_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !recipient || !sender) {
    return NextResponse.json(
      { ok: false, error: "Email delivery is not configured. Please contact us directly." },
      { status: 503 }
    );
  }

  const text = [
    `Name: ${body.name}`,
    `Email: ${body.email}`,
    body.phone && `Phone: ${body.phone}`,
    body.company && `Business: ${body.company}`,
    body.role && `Role: ${body.role}`,
    body.clientWebsite && `Website: ${body.clientWebsite}`,
    body.budget && `Budget: ${body.budget}`,
    body.projectType && `Project type: ${body.projectType}`,
    body.timeline && `Timeline: ${body.timeline}`,
    "",
    body.message,
  ]
    .filter(Boolean)
    .join("\n");

  let delivery: Response;
  try {
    delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: body.email,
        subject: `Portfolio enquiry from ${body.name}`,
        text,
      }),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Email delivery failed. Please contact us directly." },
      { status: 502 }
    );
  }

  if (!delivery.ok) {
    return NextResponse.json(
      { ok: false, error: "Email delivery failed. Please contact us directly." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true }, { status: 200 });
}
