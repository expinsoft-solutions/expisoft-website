"use server";

import sgMail from "@sendgrid/mail";
import { z } from "zod";

if (process.env.SENDGRID_API_KEY) {
    sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

const contactFormSchema = z.object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    contactNumber: z.string().optional(),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof contactFormSchema>;

export async function sendEmail(data: ContactFormData) {
    const validatedFields = contactFormSchema.safeParse(data);

    if (!validatedFields.success) {
        return {
            success: false,
            message: "Invalid fields. Please check your data.",
            errors: validatedFields.error.flatten().fieldErrors,
        };
    }

    const { firstName, lastName, contactNumber, email, message } = validatedFields.data;
    const adminEmail = "contact@expinsoft.com";
    const senderEmail = "contact@expinsoft.com"; // MUST be verified in SendGrid

    // 1. Admin Email Template
    const adminMsg = {
        to: adminEmail,
        from: senderEmail,
        subject: `New Lead: ${firstName} ${lastName}`,
        html: `
            <div style="font-family: Arial, sans-serif; color: #333;">
                <h2 style="color: #2563eb;">New Contact Form Submission</h2>
                <p><strong>Name:</strong> ${firstName} ${lastName}</p>
                <p><strong>Email:</strong> ${email}</p>
                <p><strong>Contact Number:</strong> ${contactNumber || "N/A"}</p>
                <hr style="border: 1px solid #eee; margin: 20px 0;" />
                <p><strong>Message:</strong></p>
                <div style="background-color: #f9fafb; padding: 15px; border-radius: 5px;">
                    ${message.replace(/\n/g, "<br>")}
                </div>
            </div>
        `,
    };

    // 2. User Auto-Response Template
    const userMsg = {
        to: email,
        from: senderEmail,
        subject: "We received your message - ExpinSoft",
        html: `
            <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; background-color: #020817; color: #f8fafc; border-radius: 10px; overflow: hidden; border: 1px solid #1e293b;">
                <!-- Header -->
                <div style="background-color: #0f172a; padding: 30px; text-align: center; border-bottom: 1px solid #1e293b;">
                    <h1 style="margin: 0; color: #3b82f6; font-size: 24px; letter-spacing: 1px;">EXPINSOFT</h1>
                </div>

                <!-- Content -->
                <div style="padding: 40px; line-height: 1.6;">
                    <h2 style="color: #f8fafc; margin-top: 0;">Hi ${firstName},</h2>
                    <p style="color: #94a3b8; font-size: 16px;">
                        Thank you for reaching out to us. We have received your message and our team is already reviewing it.
                    </p>
                    <p style="color: #94a3b8; font-size: 16px;">
                        We specialize in transforming complex challenges into elegant digital solutions, and we're excited to see how we can help you.
                    </p>
                    
                    <div style="background-color: #1e293b; padding: 20px; border-radius: 8px; margin: 30px 0; border-left: 4px solid #3b82f6;">
                        <p style="margin: 0; color: #e2e8f0; font-size: 14px;">"We usually respond within 24 hours."</p>
                    </div>

                    <p style="color: #94a3b8; font-size: 16px;">
                        In the meantime, feel free to check out our <a href="https://expinsoft.com/portfolio" style="color: #3b82f6; text-decoration: none;">latest projects</a>.
                    </p>

                    <p style="color: #94a3b8; margin-top: 40px;">
                        Best regards,<br/>
                        <strong style="color: #f8fafc;">The ExpinSoft Team</strong>
                    </p>
                </div>

                <!-- Footer -->
                <div style="background-color: #0f172a; padding: 20px; text-align: center; border-top: 1px solid #1e293b; font-size: 12px; color: #475569;">
                    <p style="margin: 5px 0;">&copy; ${new Date().getFullYear()} ExpinSoft. All rights reserved.</p>
                    <p style="margin: 5px 0;">1462 Moore Place, Coquitlam, BC</p>
                </div>
            </div>
        `,
    };

    try {
        await Promise.all([
            sgMail.send(adminMsg),
            sgMail.send(userMsg)
        ]);

        return { success: true, message: "Message sent! Check your inbox for confirmation." };
    } catch (error) {
        console.error("SendGrid Error:", error);

        // Detailed error logging for debugging
        const sgError = error as { response?: { body: unknown } };
        if (sgError.response) {
            console.error(sgError.response.body);
        }

        return { success: false, message: "Failed to send message. Please try again." };
    }
}
