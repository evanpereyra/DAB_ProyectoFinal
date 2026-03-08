import nodemailer from 'nodemailer';

const {
  MAIL_HOST,
  MAIL_PORT,
  MAIL_USER,
  MAIL_PASS,
  MAIL_FROM,
  MAIL_SECURE
} = process.env;

const transporter = nodemailer.createTransport({
  host: MAIL_HOST || 'smtp.gmail.com',
  port: MAIL_PORT ? Number(MAIL_PORT) : 587,
  secure: MAIL_SECURE === 'true',
  auth: MAIL_USER && MAIL_PASS ? { user: MAIL_USER, pass: MAIL_PASS } : undefined
});

export const sendPasswordResetEmail = async (user, token) => {
  const baseUrl =
    process.env.PASSWORD_RESET_URL_BASE ||
    `http://localhost:${process.env.PORT || 3000}/reset-password`;

  const resetUrl = `${baseUrl}?token=${encodeURIComponent(token)}&email=${encodeURIComponent(
    user.email
  )}`;

  const html = `
    <h1>Recuperación de contraseña</h1>
    <p>Has solicitado restablecer tu contraseña. Haz clic en el siguiente botón para continuar:</p>
    <p>
      <a href="${resetUrl}" style="
        display: inline-block;
        padding: 10px 20px;
        background-color: #007bff;
        color: #ffffff;
        text-decoration: none;
        border-radius: 4px;
      ">
        Restablecer contraseña
      </a>
    </p>
    <p>Este enlace expirará en 1 hora.</p>
    <p>Si no solicitaste este cambio, puedes ignorar este correo.</p>
  `;

  await transporter.sendMail({
    from: MAIL_FROM || MAIL_USER,
    to: user.email,
    subject: 'Recuperación de contraseña',
    html
  });
};

export default transporter;

