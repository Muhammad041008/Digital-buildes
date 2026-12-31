import { contact } from "./config";

export default function WhatsApp() {
  if (!contact.whatsapp) return null;
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Digital Buildes, I want to discuss a project.")}`}
      target="_blank" rel="noreferrer"
      className="fixed right-4 bottom-4 z-30 rounded-full bg-green-600 px-5 py-3 text-sm font-semibold text-white shadow-lg"
    >
      WhatsApp us
    </a>
  );
}
