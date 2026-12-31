import Link from "next/link";
import Logo from "./Logo";

const links = [["Services", "/#services"], ["Work", "/#work"], ["About", "/#about"], ["Process", "/#process"], ["Plans", "/#plans"], ["FAQ", "/#faq"]];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Digital Buildes home"><Logo /></Link>
        <nav className="hidden gap-7 text-sm font-medium md:flex">
          {links.map(([l, h]) => <Link key={h} href={h} className="hover:text-violet-600">{l}</Link>)}
        </nav>
        <Link href="/quote" className="btn whitespace-nowrap !px-4 !py-2 text-sm">Get a Free Quote</Link>
      </div>
    </header>
  );
}
