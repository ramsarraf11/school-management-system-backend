import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Send an email using nodemailer.
 * @param to - Recipient email address
 * @param subject - Email subject
 * @param html - Email body (HTML format)
 */
export const sendEmail = async (to: string, subject: string, html: string): Promise<void> => {
  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com', // Replace with your SMTP host
    port: 587,
    secure: false, // Use TLS
    auth: {
      user: process.env.EMAIL_USER, // Your email address
      pass: process.env.EMAIL_PASSWORD, // Your email password
    },
  });

  await transporter.sendMail({
    from: `"School Management System" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};