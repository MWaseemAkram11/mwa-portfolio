import nodemailer from "nodemailer";

// This route runs as a Vercel serverless function (Next.js Route Handlers
// deploy this way automatically — no separate backend needed). It's the
// only place SMTP credentials are ever read; they live in environment
// variables (set in Vercel's dashboard, never committed to git) and are
// never sent to, or visible from, the browser.

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return Response.json({ success: false, error: "Invalid request body." }, { status: 400 });
  }

  const name = (body.name || "").toString().trim();
  const email = (body.email || "").toString().trim();
  const subject = (body.subject || "").toString().trim();
  const message = (body.message || "").toString().trim();

  // --- Basic server-side validation ---
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!name || !email || !message) {
    return Response.json({ success: false, error: "Name, email, and message are required." }, { status: 400 });
  }
  if (!emailPattern.test(email)) {
    return Response.json({ success: false, error: "Please enter a valid email address." }, { status: 400 });
  }
  if (name.length > 150 || email.length > 150 || subject.length > 200 || message.length > 5000) {
    return Response.json({ success: false, error: "One of the fields is too long." }, { status: 400 });
  }

  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM } = process.env;
  if (!EMAIL_HOST || !EMAIL_PORT || !EMAIL_USER || !EMAIL_PASS) {
    console.error("[api/contact] Missing SMTP environment variables.");
    return Response.json(
      { success: false, error: "Email sending isn't configured on the server yet." },
      { status: 500 },
    );
  }

  try {
    const transporter = nodemailer.createTransport({
      host: EMAIL_HOST,
      port: Number(EMAIL_PORT),
      secure: Number(EMAIL_PORT) === 465, // true for port 465, false for 587 (STARTTLS)
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });

    const escapeHtml = (str) =>
      str.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    await transporter.sendMail({
      from: `"Portfolio Contact Form" <${EMAIL_FROM || EMAIL_USER}>`,
      to: EMAIL_USER,
      replyTo: email,
      subject: subject ? `Portfolio: ${subject}` : `New portfolio message from ${name}`,
      text: `From: ${name} <${email}>\n\n${message}`,
      html: `
        <p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p>
        ${subject ? `<p><strong>Subject:</strong> ${escapeHtml(subject)}</p>` : ""}
        <p style="white-space:pre-wrap">${escapeHtml(message)}</p>
      `,
    });

    return Response.json({ success: true });
  } catch (err) {
    console.error("[api/contact] Failed to send email:", err.message);
    return Response.json({ success: false, error: "Failed to send your message. Please try again." }, { status: 502 });
  }
}
