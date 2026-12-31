import Link from "next/link";
import { contact } from "./config";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="bg-slate-950 py-12 text-slate-300">
      <div className="wrap flex flex-wrap items-start justify-between gap-8">
        <div><Logo light /><p className="mt-3 text-sm">Build Better. Grow Bigger.</p></div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/quote">Get a Free Quote</Link>
          {contact.email && <a href={`mailto:${contact.email}`}>{contact.email}</a>}
          {contact.booking && <a href={contact.booking} target="_blank" rel="noreferrer">Book a call</a>}
          <Link href="/privacy">Privacy</Link>
        </div>
        <p className="w-full border-t border-white/10 pt-5 text-xs">© {new Date().getFullYear()} Digital Buildes</p>
      </div>
    </footer>
  );
}
