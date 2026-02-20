import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export const dynamic = "force-dynamic";

// Configuration
const smtpHost = process.env.SMTP_HOST;
const smtpPort = parseInt(process.env.SMTP_PORT || "587");
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;
const adminEmail = process.env.ADMIN_EMAIL;
const senderEmail = process.env.SENDER_EMAIL;

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { firstName, lastName, email, contactNumber, message } = body;

    // Validate inputs
    if (!firstName || !lastName || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Missing required fields" },
        { status: 400 },
      );
    }

    if (!smtpHost || !smtpUser || !smtpPass || !adminEmail || !senderEmail) {
      console.error("Missing email configuration environment variables");
      return NextResponse.json(
        { success: false, message: "Server configuration error" },
        { status: 500 },
      );
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465, // true for 465, false for other ports
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    // 1. Send Admin Email
    const adminHtml = `
      <div style="font-family: Arial, sans-serif; color: #333;">
        <h2 style="color: #2563eb;">New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Contact Number:</strong> ${contactNumber || "N/A"}</p>
        <hr style="border: 1px solid #eee; margin: 20px 0;" />
        <p><strong>Message:</strong></p>
        <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px;">
          ${message.replace(/\n/g, "<br/>")}
        </div>
      </div>
    `;

    const adminMailOptions = {
      from: `"ExpinSoft Website" <${senderEmail}>`,
      to: adminEmail,
      replyTo: email,
      subject: `New Lead: ${firstName} ${lastName}`,
      html: adminHtml,
    };

    // 2. Send User Auto-Response
    const currentYear = new Date().getFullYear();
    const userHtml = `
      <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #020817; color: #f8fafc; border-radius: 10px; overflow: hidden; border: 1px solid #1e293b;">
          <div style="background-color: #0f172a; padding: 30px; text-align: center; border-bottom: 1px solid #1e293b;">
              <h1 style="margin: 0; color: #3b82f6; font-size: 24px; letter-spacing: 1px;">EXPINSOFT</h1>
          </div>
          <div style="padding: 40px; line-height: 1.6;">
              <h2 style="color: #f8fafc; margin-top: 0;">Hi ${firstName},</h2>
              <p style="color: #94a3b8; font-size: 16px;">Thank you for reaching out to us. We have received your message and our team is already reviewing it.</p>
              <div style="background-color: #1e293b; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #3b82f6;">
                  <p style="margin: 0; color: #e2e8f0; font-size: 14px;">"We usually respond within 24 hours."</p>
              </div>
              <p style="color: #94a3b8; margin-top: 40px;">Best regards,<br/><strong style="color: #f8fafc;">The ExpinSoft Team</strong></p>
          </div>
          <div style="background-color: #0f172a; padding: 20px; text-align: center; border-top: 1px solid #1e293b; font-size: 12px; color: #475569;">
              <p style="margin: 5px 0;">&copy; ${currentYear} ExpinSoft. All rights reserved.</p>
          </div>
      </div>
    `;

    const userMailOptions = {
      from: `"ExpinSoft Website" <${senderEmail}>`,
      to: email,
      subject: "We received your message - ExpinSoft",
      html: userHtml,
    };

    // Send both emails
    await Promise.all([
      transporter.sendMail(adminMailOptions),
      transporter.sendMail(userMailOptions),
    ]);

    return NextResponse.json({
      success: true,
      message: "Message sent successfully!",
    });
  } catch (error) {
    console.error("Email API Error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to send message. Please try again." },
      { status: 500 },
    );
  }
}
