
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_APP_PASSWORD
  }
});

export const verifyEmailConnection = async () => {
  return await transporter.verify();
};

export const sendEmail = async ({ to, subject, html, text }) => {
  return await transporter.sendMail({
    from: `"LuxeLane" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
    text
  });
};
