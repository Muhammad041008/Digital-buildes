import Image from "next/image";
import type { CSSProperties } from "react";
import Link from "next/link";
import { Icon } from "@/features/site/Art";
import { faqs, plans, principles, services, steps, work } from "@/features/site/data";
import Footer from "@/features/site/Footer";
import Magnetic from "@/features/motion/Magnetic";
import Reveal from "@/features/motion/Reveal";
import Tilt from "@/features/motion/Tilt";
import Header from "@/features/site/Header";
import ProjectDialog from "@/features/site/ProjectDialog";
import WhatsApp from "@/features/site/WhatsApp";

const delay = (i: number) => ({ "--delay": `${i * 70}ms` }) as CSSProperties;
const Arrow = () => <span className="arrow" aria-hidden="true">→</span>;

const Title = ({ kicker, children, sub }: { kicker: string; children: string; sub?: string }) => (
  <div data-reveal className="mb-10 text-center">
    <p className="mb-2 flex items-center justify-center gap-3 font-semibold text-brand before:h-px before:w-10 before:bg-brand/50 after:h-px after:w-10 after:bg-brand/50">{kicker}</p>
    <h2 className="text-3xl font-bold sm:text-4xl">{children}</h2>
    {sub && <p className="muted mt-2">{sub}</p>}
  </div>
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="hero overflow-hidden">
          <div className="wrap grid items-center gap-8 py-12 lg:grid-cols-[1fr_1.15fr] lg:py-16">
            <div className="rise">
              <p className="mb-5 inline-block rounded-full border border-line bg-soft px-4 py-1.5 text-sm font-semibold text-brand-dark">Digital Growth &amp; Technology Agency</p>
              <h1 className="text-4xl font-extrabold sm:text-5xl xl:text-[3.4rem] xl:leading-[1.1]">We Build Digital Experiences That <span className="text-brand">Grow Businesses.</span></h1>
              <p className="muted mt-5 max-w-lg text-lg">From websites to applications, we help businesses grow with practical technology and digital solutions.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic><Link href="/quote" className="btn">Let&apos;s Build Your Project <Arrow /></Link></Magnetic>
                <Link href="#work" className="btn-line">Explore Our Work <Arrow /></Link>
              </div>
            </div>
            <Image src="/hero.webp" width={724} height={368} priority unoptimized className="hero-art h-auto w-full" alt="Laptop showing business growth, with development, app, marketing and automation services" />
          </div>
        </section>

        <section id="services" className="py-16">
          <div className="mx-auto max-w-[88rem] px-5">
            <Title kicker="Our Services" sub="Everything you need to grow your business in the digital world.">Comprehensive Digital Solutions</Title>
            <div className="flex flex-wrap justify-center gap-4">
              {services.map((s, i) => (
                <Link key={s.title} href={`/quote?service=${encodeURIComponent(s.pick)}`} data-tilt data-reveal style={delay(i)} className="card lift flex w-[calc(50%-.5rem)] flex-col items-center p-4 text-center sm:w-52 xl:w-[calc((100%-6rem)/7)]">
                  <span className="grid size-14 place-items-center rounded-2xl bg-soft text-brand"><Icon name={s.icon} /></span>
                  <h3 className="mt-3 font-bold leading-snug">{s.title}</h3>
                  <p className="muted mt-2 flex-1 text-sm">{s.plain}</p>
                  <p className="mt-4 text-sm font-semibold text-brand">Learn More <Arrow /></p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="bg-soft py-16">
          <div className="mx-auto max-w-[88rem] px-5">
            <Title kicker="Our Portfolio" sub="A few of the projects we have worked on.">Our Recent Projects</Title>
            <div className="grid gap-5 lg:grid-cols-3">
              {work.map((w, i) => (
                <article key={w.name} data-reveal data-tilt style={delay(i)} className="card lift group flex flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-navy">
                    {w.image
                      ? <Image src={w.image} alt={`${w.name} website screenshot`} fill unoptimized className="object-cover object-top transition-transform duration-300 group-hover:scale-105" />
                      : <div aria-hidden="true" className="grid h-full place-content-center text-center text-white transition-transform duration-300 group-hover:scale-105"><span className="text-2xl font-bold">{w.name}</span><span className="mt-1 text-sm text-soft">{w.tag}</span></div>}
                  </div>
                  <div className="flex flex-1 flex-col items-start p-6">
                    <p className="text-sm font-semibold text-brand-dark">{w.tag}{w.status && ` · ${w.status}`}</p>
                    <h3 className="mt-1 text-xl font-bold">{w.name}</h3>
                    <p className="muted mt-2">{w.summary}</p>
                    <ul aria-label="Technologies" className="mt-4 mb-5 flex flex-1 flex-wrap content-start gap-2">
                      {w.tech.map((t) => <li key={t} className="rounded-md bg-soft px-2.5 py-1 text-xs font-semibold text-navy">{t}</li>)}
                    </ul>
                    <ProjectDialog project={w} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="wrap py-20">
          <Title kicker="How it works">From enquiry to launch</Title>
          <ol className="grid lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} data-reveal style={delay(i)} className="relative pb-8 pl-16 last:pb-0 lg:px-4 lg:pb-0 lg:text-center">
                {i < steps.length - 1 && <span aria-hidden="true" className="absolute top-11 bottom-0 left-[1.35rem] w-px bg-line lg:top-[1.35rem] lg:bottom-auto lg:left-[calc(50%+1.75rem)] lg:h-px lg:w-[calc(100%-3.5rem)]" />}
                <span className="absolute left-0 grid size-11 place-items-center rounded-full border-2 border-brand bg-white font-bold text-navy lg:static lg:mx-auto">{i + 1}</span>
                <h3 className="pt-2 text-lg font-bold lg:pt-4">{t}</h3>
                <p className="muted mt-1 text-sm">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="bg-soft py-20">
          <div className="wrap grid items-center gap-10 lg:grid-cols-2">
            <div data-reveal>
              <p className="mb-2 font-semibold text-brand-dark">About us</p>
              <h2 className="text-3xl font-bold sm:text-4xl">Technology should make business simpler</h2>
              <p className="muted mt-5 text-lg">We bring design, development and digital problem-solving together. Whether you are starting from scratch or improving an existing business, we understand the problem before we recommend a solution.</p>
              <Link href="/quote" className="btn mt-7">Talk to us <Arrow /></Link>
            </div>
            <ul className="space-y-4">
              {principles.map(([t, d], i) => (
                <li key={t} data-reveal style={delay(i)} className="card border-l-4 border-l-brand p-5">
                  <h3 className="font-bold">{t}</h3>
                  <p className="muted mt-1">{d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="plans" className="py-20">
          <div className="wrap">
            <Title kicker="Ways to work with us">Choose what fits your business</Title>
            <div className="grid items-stretch gap-6 lg:grid-cols-3">
              {plans.map((p, i) => (
                <article key={p.name} data-reveal data-tilt style={delay(i)} className={`card lift relative flex flex-col p-8 ${p.featured ? "border-2 border-brand! shadow-lg" : ""}`}>
                  {p.featured && <p className="absolute -top-3 left-8 rounded-full bg-navy px-3 py-1 text-xs font-semibold text-white">Suggested for growth</p>}
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="muted mt-1">{p.for}</p>
                  <ul className="my-6 flex-1 space-y-3 border-t border-line pt-6">{p.items.map((item) => <li key={item}><span aria-hidden="true" className="mr-2 text-brand">✓</span>{item}</li>)}</ul>
                  <p className="muted mb-4 text-sm">Price quoted after a consultation.</p>
                  <Link href="/quote" className={`${p.featured ? "btn" : "btn-line"} text-center`}>Get a quote <Arrow /></Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-soft py-20">
          <div className="wrap max-w-3xl!">
          <Title kicker="FAQ">Common questions</Title>
          {faqs.map(([q, a]) => (
            <details key={q} data-reveal className="card mb-3 p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="muted mt-3">{a}</p>
            </details>
          ))}
          </div>
        </section>

        <section className="wrap py-20">
          <div data-reveal className="rounded-2xl bg-navy px-6 py-14 text-center text-white">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Have a project in mind?</h2>
            <p className="mt-3 text-soft">Tell us about your business. We will take it from there.</p>
            <div className="mt-7"><Magnetic><Link href="/quote" className="inline-block rounded-lg bg-white px-7 py-3 font-semibold text-navy transition-colors hover:bg-soft">Get a Free Quote <Arrow /></Link></Magnetic></div>
          </div>
        </section>
      </main>
      <Footer />
      <Reveal />
      <Tilt />
      <WhatsApp />
    </>
  );
}
