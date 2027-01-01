import Link from "next/link";
import { company, contact } from "./config";
import Logo from "./Logo";

const link = "transition-colors hover:text-white";
const heading = "mb-3 font-semibold text-white";

export default function Footer() {
  return (
    <footer id="contact" className="bg-navy pt-14 pb-24 text-sm text-[#dce5ef]">
      <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-base text-white">Build Better. Grow Bigger.</p>
          <p className="mt-2 max-w-xs leading-relaxed">Websites, apps and digital growth for businesses.</p>
        </div>
        <div>
          <p className={heading}>Founder &amp; Owner</p>
          <p>{company.founder}</p>
          <a className={`${link} mt-2 inline-block underline`} href={company.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a>
        </div>
        <div className="flex flex-col items-start gap-2">
          <p className="font-semibold text-white">Office &amp; contact</p>
          <p>{company.office}</p>
          <a className={link} href={`tel:${company.phone.replace(/\s/g, "")}`}>{company.phone}</a>
          {contact.email && <a className={link} href={`mailto:${contact.email}`}>{contact.email}</a>}
        </div>
        <div className="flex flex-col items-start gap-2">
          <p className="font-semibold text-white">Company</p>
          <Link className={link} href="/#services">Services</Link>
          <Link className={link} href="/#work">Work</Link>
          <Link className={link} href="/#about">About</Link>
          <Link className={link} href="/quote">Get a Free Quote</Link>
          {contact.booking && <a className={link} href={contact.booking} target="_blank" rel="noreferrer">Book a call</a>}
          <Link className={link} href="/privacy">Privacy</Link>
        </div>
        <p className="border-t border-white/15 pt-5 text-xs sm:col-span-2 lg:col-span-4">© {new Date().getFullYear()} DigitalBuildes</p>
      </div>
    </footer>
  );
}
