"use server";

import { z } from "zod";

const contactFormSchema = z.object({
    firstName: z.string().min(2, "First name is required"),
    lastName: z.string().min(2, "Last name is required"),
    email: z.string().email("Invalid email address"),
    message: z.string().min(10, "Message must be at least 10 characters"),
});

type FormState = {
    errors?: Record<string, string[]>;
    message?: string;
    success?: boolean;
};

export async function sendEmail(prevState: FormState | null, formData: FormData) {
    const validatedFields = contactFormSchema.safeParse({
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        email: formData.get("email"),
        message: formData.get("message"),
    });

    if (!validatedFields.success) {
        return {
            errors: validatedFields.error.flatten().fieldErrors,
            message: "Missing Fields. Failed to send message.",
        };
    }

    // Simulate email sending delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Here you would integrate with Resend, SendGrid, etc.
    // await resend.emails.send({ ... })

    return {
        success: true,
        message: "Message sent! We'll be in touch shortly.",
    };
}
