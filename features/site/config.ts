export const company = {
  founder: "Muhammad Imran",
  office: "Gurugram (Gurgaon), Haryana, India",
  linkedin: "https://www.linkedin.com/in/muhammad-imran-681b06321/",
  phone: "+91 95172 69424",
};

export const contact = {
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP?.replace(/\D/g, "") || "919517269424",
  email: process.env.NEXT_PUBLIC_EMAIL || "",
  booking: process.env.NEXT_PUBLIC_BOOKING_URL || "",
};
