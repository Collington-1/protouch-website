import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  const { name, email, phone, company, service, message } = body ?? {};

  if (!name?.trim() || !isValidEmail(email) || !message?.trim()) {
    return Response.json(
      { error: "Please fill in your name, a valid email, and a message." },
      { status: 400 }
    );
  }

  try {
    await resend.emails.send({
      from: "ProTouch Website <onboarding@resend.dev>",
      to: process.env.CONTACT_TO_EMAIL,
      replyTo: email,
      subject: `New project inquiry from ${name}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        company ? `Company: ${company}` : null,
        service ? `Service: ${service}` : null,
        "",
        "Message:",
        message,
      ]
        .filter(Boolean)
        .join("\n"),
    });

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Resend send failed:", err);
    return Response.json(
      { error: "Something went wrong sending your message. Please try WhatsApp or email us directly." },
      { status: 500 }
    );
  }
}
