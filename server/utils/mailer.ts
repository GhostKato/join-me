import nodemailer from "nodemailer";

export const sendMail = async (options: {
  to: string;
  subject: string;
  html: string;
  replyTo?: string;
}) => {
  const config = useRuntimeConfig();

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: config.gmailUser,
      pass: config.gmailAppPassword,
    },
  });

  await transporter.sendMail({
    from: `"Join Me" <${config.gmailUser}>`,
    to: options.to,
    replyTo: options.replyTo,
    subject: options.subject,
    html: options.html,
  });
};
