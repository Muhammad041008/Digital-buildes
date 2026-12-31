export const contact = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || "919517269424",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "",
};
