import { contact } from "./config";

export default function WhatsApp() {
  return (
    <a
      href={`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent("Hi Digital Buildes, I want to discuss a project.")}`}
      target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"
      className="whatsapp"
    >
      <span className="tooltip" aria-hidden="true">Chat with us on WhatsApp</span>
      <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3 21l1.6-4.4A8.8 8.8 0 1 1 8 19.7z" />
        <path d="M9 8.5c0 3.5 3 6.500 6.500 6.500l1-1.500-2.200-1-1 1c-1.200-.500-2.300-1.600-2.800-2.800l1-1-1-2.200z" />
      </svg>
    </a>
  );
}
