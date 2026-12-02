import { Elysia, t } from "elysia";
import { cors } from "@elysiajs/cors";
import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT),
  secure: Number(process.env.SMTP_PORT) === 465,
  requireTLS: Number(process.env.SMTP_PORT) === 587,
  tls: {
    rejectUnauthorized: true,
    minVersion: 'TLSv1.2',
  },
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

const app = new Elysia()
  .use(
    cors({
      origin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
      methods: ["GET", "POST"],
      allowedHeaders: ["Content-Type"],
    })
  )
  .get("/health", () => ({
    status: "ok",
    service: "Nexora API",
  }))
  .post(
    "/api/contact",
    async ({ body, set }) => {
      try {
        await transporter.sendMail({
          from: `"Nexora Website" <${process.env.SMTP_USER}>`,
          to: process.env.CONTACT_RECEIVER,
          replyTo: body.email,
          subject: `New Nexora enquiry from ${body.name}`,
          text: `
Name: ${body.name}
Email: ${body.email}
Company: ${body.company || "Not provided"}

Message:
${body.message}
          `,
        });

        return {
          success: true,
          message: "Your message has been sent successfully.",
        };
      } catch (error) {
        console.error("Email delivery failed:", error);
        set.status = 500;
        return {
          error: "Unable to send your message. Please try again later.",
        };
      }
    },
    {
      body: t.Object({
        name: t.String({ minLength: 2, maxLength: 80 }),
        email: t.String({ format: "email", maxLength: 254 }),
        company: t.Optional(t.String({ maxLength: 120 })),
        message: t.String({ minLength: 10, maxLength: 3000 }),
      }),
    }
  )
  .listen({
  hostname: "0.0.0.0",
  port: Number(process.env.PORT) || 3001,
});

console.log(`Nexora API running at http://localhost:${app.server?.port}`);