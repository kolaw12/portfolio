import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { env } from "@/lib/env";

export async function POST(req: Request) {
    try {
        const { name, email, message } = await req.json();

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        if (!env.EMAIL_USER || !env.EMAIL_APP_PASSWORD) {
            console.error("CRITICAL: Missing EMAIL_USER or EMAIL_APP_PASSWORD environment variables.");
            return NextResponse.json(
                { error: "Server is missing email credentials configuration." },
                { status: 500 }
            );
        }

        // Setup the Nodemailer transporter with an optimized config
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 465, // SSL port
            secure: true, // Use SSL
            pool: true, // Use pooling for better performance
            auth: {
                user: env.EMAIL_USER,
                pass: env.EMAIL_APP_PASSWORD,
            },
        });

        const mailOptions = {
            from: `"${name}" <${env.EMAIL_USER}>`, // Send as if from the user but through the authorized account
            to: env.EMAIL_USER, // Send to the configured user email
            replyTo: email,
            subject: `[Portfolio] New Message from ${name}`,
            text: `
Name: ${name}
Email: ${email}

Message:
${message}
            `,
            html: `
<div style="font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 8px;">
    <h3 style="color: #333; margin-top: 0;">New Contact Form Submission</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> <a href="mailto:${email}">${email}</a></p>
    <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
    <p><strong>Message:</strong></p>
    <div style="background: #f9f9f9; padding: 15px; border-radius: 4px; color: #555;">
        ${message.replace(/\n/g, "<br>")}
    </div>
</div>
            `,
        };

        console.log(`[CONTACT_API] Sending email from ${env.EMAIL_USER}...`);
        
        await transporter.sendMail(mailOptions);
        
        console.log(`[CONTACT_API] Email sent successfully.`);

        return NextResponse.json(
            { success: true, message: "Email sent successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error sending email:", error);
        return NextResponse.json(
            { error: "Internal server error. Failed to send email." },
            { status: 500 }
        );
    }
}
