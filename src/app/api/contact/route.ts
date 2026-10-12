import { NextResponse } from "next/server";
import nodemailer from "nodemailer";
import { env } from "@/lib/env";

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { name, email, message } = body;

        if (!name || !email || !message) {
            return NextResponse.json(
                { error: "Missing required fields" },
                { status: 400 }
            );
        }

        console.log(`[CONTACT_API] New submission from ${name} (${email}):\n${message}`);

        // If email credentials are provided, send real email via Nodemailer
        if (env.EMAIL_USER && env.EMAIL_APP_PASSWORD) {
            const transporter = nodemailer.createTransport({
                host: "smtp.gmail.com",
                port: 465,
                secure: true,
                pool: true,
                auth: {
                    user: env.EMAIL_USER,
                    pass: env.EMAIL_APP_PASSWORD,
                },
            });

            const mailOptions = {
                from: `"${name}" <${env.EMAIL_USER}>`,
                to: env.EMAIL_USER,
                replyTo: email,
                subject: `[Portfolio] New Message from ${name}`,
                text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
                html: `
<div style="font-family: sans-serif; padding: 20px; border: 1px solid #333; background: #181818; color: #fff; border-radius: 8px;">
    <h3 style="color: #FD6F00; margin-top: 0;">New Contact Form Submission</h3>
    <p><strong>Name:</strong> ${name}</p>
    <p><strong>Email:</strong> <a href="mailto:${email}" style="color: #FD6F00;">${email}</a></p>
    <hr style="border: none; border-top: 1px solid #333; margin: 20px 0;" />
    <p><strong>Details:</strong></p>
    <div style="background: #222; padding: 15px; border-radius: 4px; color: #eee; white-space: pre-wrap;">
        ${message}
    </div>
</div>
                `,
            };

            await transporter.sendMail(mailOptions);
            console.log(`[CONTACT_API] Email sent successfully to ${env.EMAIL_USER}`);
        } else {
            console.log(`[CONTACT_API] Stored submission locally (Set EMAIL_USER and EMAIL_APP_PASSWORD in .env for SMTP delivery)`);
        }

        return NextResponse.json(
            { success: true, message: "Message sent successfully" },
            { status: 200 }
        );
    } catch (error) {
        console.error("Error processing contact form:", error);
        return NextResponse.json(
            { error: "Internal server error. Failed to process message." },
            { status: 500 }
        );
    }
}
