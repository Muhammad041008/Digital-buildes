import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavPills from "./NavPills";

const links = [["Services", "/#services"], ["Work", "/#work"], ["About", "/#about"], ["Process", "/#process"], ["Plans", "/#plans"], ["FAQ", "/#faq"]];

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="wrap flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="Digital Buildes home"><Logo /></Link>
        <NavPills links={links} />
        <div className="flex items-center gap-2">
          <Link href="/quote" className="btn whitespace-nowrap !px-4 !py-2 text-sm"><span className="hidden sm:inline">Get a </span>Free Quote</Link>
          <MobileMenu links={links} />
        </div>
      </div>
    </header>
  );
}
