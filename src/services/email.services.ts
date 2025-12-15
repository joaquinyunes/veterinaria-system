import nodemailer from "nodemailer";

// Configuración del transporte (el cartero)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "tu_email_veterinaria@gmail.com", // PON AQUÍ TU GMAIL REAL
    pass: "tu_contraseña_de_aplicacion", // PON AQUÍ TU APP PASSWORD DE GMAIL
  },
});

export const sendEmailNotification = async (
  to: string,
  subject: string,
  text: string
) => {
  try {
    const info = await transporter.sendMail({
      from: '"VetCare 🐶" <tu_email_veterinaria@gmail.com>',
      to,
      subject,
      text,
    });
    console.log("Correo enviado: %s", info.messageId);
    return true;
  } catch (error) {
    console.error("Error al enviar correo:", error);
    return false;
  }
};
