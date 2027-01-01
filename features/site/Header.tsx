import Link from "next/link";
import Logo from "./Logo";
import MobileMenu from "./MobileMenu";
import NavPills from "./NavPills";
import ScrollShadow from "./ScrollShadow";
import { services, work } from "./data";

const links = [["Services", "/#services"], ["Work", "/#work"], ["About", "/#about"], ["Process", "/#process"], ["Plans", "/#plans"], ["FAQ", "/#faq"], ["Contact", "/#contact"]];
const menus = {
  "/#services": services.map((s) => [s.title, `/quote?service=${encodeURIComponent(s.pick)}`]),
  "/#work": work.map((w) => [w.name, "/#work"]),
};

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-navy">
      <div className="wrap flex h-18 items-center justify-between gap-4 py-3">
        <Link href="/" aria-label="DigitalBuildes home"><Logo light /></Link>
        <NavPills links={links} menus={menus} />
        <div className="flex items-center gap-2">
          <Link href="/quote" className="btn whitespace-nowrap !px-4 !py-2 text-sm"><span className="hidden sm:inline">Get a </span>Free Quote<span className="arrow hidden sm:inline-block" aria-hidden="true">&nbsp;→</span></Link>
          <MobileMenu links={links} />
        </div>
      </div>
      <ScrollShadow />
    </header>
  );
}
