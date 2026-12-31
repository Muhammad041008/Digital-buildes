import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/features/site/Art";
import { faqs, plans, services, steps, work } from "@/features/site/data";
import Footer from "@/features/site/Footer";
import Magnetic from "@/features/motion/Magnetic";
import Tilt from "@/features/motion/Tilt";
import Header from "@/features/site/Header";
import WhatsApp from "@/features/site/WhatsApp";

const Title = ({ kicker, children, sub }: { kicker: string; children: string; sub?: string }) => (
  <div className="mb-10 text-center">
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
              <p className="mb-5 inline-block rounded-full bg-[#dcebfd] px-4 py-1.5 text-sm font-semibold text-brand-dark">🚀 Digital Growth &amp; Technology Agency</p>
              <h1 className="text-4xl font-extrabold sm:text-5xl xl:text-[3.4rem] xl:leading-[1.1]">We Build Digital Experiences That <span className="text-brand">Grow Businesses.</span></h1>
              <p className="muted mt-5 max-w-lg text-lg">From websites to applications, we help businesses grow with practical technology and digital solutions.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic><Link href="/quote" className="btn">Let&apos;s Build Your Project →</Link></Magnetic>
                <Link href="#work" className="btn-line">▶ Explore Our Work</Link>
              </div>
            </div>
            <Image src="/hero.webp" width={724} height={368} priority unoptimized className="hero-art h-auto w-full" alt="Laptop showing business growth, with development, app, marketing and automation services" />
          </div>
        </section>

        <section id="services" className="py-16">
          <div className="mx-auto max-w-[88rem] px-5">
            <Title kicker="Our Services" sub="Everything you need to grow your business in the digital world.">Comprehensive Digital Solutions</Title>
            <div className="flex flex-wrap justify-center gap-4">
              {services.map((s) => (
                <Link key={s.title} href={`/quote?service=${encodeURIComponent(s.pick)}`} data-tilt className="card lift flex w-[calc(50%-.5rem)] flex-col items-center p-4 text-center sm:w-52 xl:w-[calc((100%-6rem)/7)]">
                  <span className="grid size-14 place-items-center rounded-2xl bg-soft text-brand"><Icon name={s.icon} /></span>
                  <h3 className="mt-3 font-bold leading-snug">{s.title}</h3>
                  <p className="muted mt-2 flex-1 text-sm">{s.plain}</p>
                  <p className="mt-4 text-sm font-semibold text-brand">Learn More →</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="bg-soft py-16">
          <div className="mx-auto max-w-[88rem] px-5">
            <Title kicker="Our Portfolio" sub="A few of the projects we have worked on.">Our Recent Projects</Title>
            <div className="grid gap-5 lg:grid-cols-3">
              {work.map((w) => (
                <article key={w.name} data-tilt className="card lift flex flex-col gap-4 p-3 sm:flex-row">
                  <div className="relative h-44 shrink-0 overflow-hidden rounded-lg bg-navy sm:h-auto sm:min-h-44 sm:w-[46%]">
                    {w.image
                      ? <Image src={w.image} alt={`${w.name} screenshot`} fill unoptimized className="object-contain" />
                      : <div aria-hidden="true" className="grid h-full place-content-center p-3 text-center text-white"><span className="text-lg font-bold">{w.name}</span><span className="text-xs text-[#9cc8ff]">{w.tag}</span></div>}
                  </div>
                  <div className="flex flex-1 flex-col items-start py-1">
                    <h3 className="text-lg font-bold">{w.name} {w.status && <span className="ml-1 rounded-full bg-soft px-2 py-0.5 align-middle text-xs font-semibold text-brand-dark">{w.status}</span>}</h3>
                    <p className="muted mt-1 text-sm">{w.summary}</p>
                    <p className="mt-2 mb-3 flex-1 text-sm"><strong className="block">Technologies:</strong>{w.tech}</p>
                    <Link href={w.url ?? "/quote"} target={w.url ? "_blank" : undefined} className="rounded-full bg-navy px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-brand-dark">{w.url ? "View Project →" : "Build something similar →"}</Link>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="wrap py-20">
          <Title kicker="How it works">From enquiry to launch</Title>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(([t, d], i) => (
              <li key={t} className="card p-6">
                <span className="text-3xl font-bold text-brand">{i + 1}</span>
                <h3 className="mt-2 text-lg font-bold">{t}</h3>
                <p className="muted mt-1 text-sm">{d}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="about" className="bg-soft py-20 text-center">
          <div className="wrap max-w-3xl!">
          <Title kicker="About us">Technology should make business simpler</Title>
          <p className="muted text-lg">We bring design, development and digital problem-solving together. Whether you are starting from scratch or improving an existing business, we understand the problem before we recommend a solution.</p>
          </div>
        </section>

        <section id="plans" className="py-20">
          <div className="wrap">
            <Title kicker="Ways to work with us">Choose what fits your business</Title>
            <div className="grid gap-5 lg:grid-cols-3">
              {plans.map((p) => (
                <article key={p.name} data-tilt className="card lift flex flex-col p-7">
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <p className="muted mt-1">{p.for}</p>
                  <ul className="my-5 flex-1 space-y-2">{p.items.map((i) => <li key={i}><span className="mr-2 text-brand">✓</span>{i}</li>)}</ul>
                  <p className="muted mb-4 text-sm">Price quoted after a consultation.</p>
                  <Link href="/quote" className="btn-line text-center">Get a quote</Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-soft py-20">
          <div className="wrap max-w-3xl!">
          <Title kicker="FAQ">Common questions</Title>
          {faqs.map(([q, a]) => (
            <details key={q} className="card mb-3 p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="muted mt-3">{a}</p>
            </details>
          ))}
          </div>
        </section>

        <section className="wrap py-20">
          <div className="rounded-2xl bg-navy px-6 py-14 text-center text-white">
            <h2 className="text-3xl font-bold text-white sm:text-4xl">Have a project in mind?</h2>
            <p className="mt-3 text-soft">Tell us about your business. We will take it from there.</p>
            <div className="mt-7"><Magnetic><Link href="/quote" className="inline-block rounded-lg bg-white px-7 py-3 font-semibold text-navy transition-colors hover:bg-soft">Get a Free Quote</Link></Magnetic></div>
          </div>
        </section>
      </main>
      <Footer />
      <Tilt />
      <WhatsApp />
    </>
  );
}
