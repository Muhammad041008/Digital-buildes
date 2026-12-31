import Link from "next/link";
import { HeroArt, Icon } from "@/features/site/Art";
import { faqs, plans, services, steps, work } from "@/features/site/data";
import Footer from "@/features/site/Footer";
import Magnetic from "@/features/motion/Magnetic";
import Tilt from "@/features/motion/Tilt";
import Header from "@/features/site/Header";
import WhatsApp from "@/features/site/WhatsApp";

const Title = ({ kicker, children }: { kicker: string; children: string }) => (
  <div className="mb-10 text-center">
    <p className="mb-2 text-sm font-semibold tracking-widest text-brand-dark uppercase">{kicker}</p>
    <h2 className="text-3xl font-bold sm:text-4xl">{children}</h2>
  </div>
);

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <section className="overflow-hidden border-b border-line bg-soft">
          <div className="wrap grid items-center gap-10 py-16 lg:grid-cols-2 lg:py-20">
            <div className="rise">
              <p className="mb-4 inline-block rounded-md border border-line bg-white px-3 py-1 text-sm font-semibold text-brand-dark">Technology · Digital Growth · Automation</p>
              <h1 className="text-5xl font-bold sm:text-6xl">Build. Scale. <span className="text-brand">Grow.</span></h1>
              <p className="muted mt-5 max-w-lg text-lg">We help businesses build digital products, attract customers and reduce manual work.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Magnetic><Link href="/quote" className="btn">Get a Free Quote →</Link></Magnetic>
                <Link href="#services" className="btn-line">See services</Link>
              </div>
            </div>
            <HeroArt />
          </div>
        </section>

        <section id="services" className="wrap py-20">
          <Title kicker="What we do">Services in simple words</Title>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => (
              <Link key={s.title} href={`/quote?service=${encodeURIComponent(s.pick)}`} data-tilt className="card lift group p-7">
                <span className="grid size-12 place-items-center rounded-xl bg-soft text-navy"><Icon name={s.icon} /></span>
                <h3 className="mt-5 text-xl font-bold">{s.title}</h3>
                <p className="muted mt-2">{s.plain}</p>
                <p className="mt-4 text-sm font-semibold text-brand-dark group-hover:underline">Ask for a quote →</p>
              </Link>
            ))}
          </div>
        </section>

        <section id="work" className="bg-soft py-20">
          <div className="wrap">
            <Title kicker="Our work">Projects we have built</Title>
            <div className="grid gap-5 lg:grid-cols-3">
              {work.map((w) => (
                <article key={w.name} data-tilt className="card lift p-7">
                  <p className="text-sm font-semibold text-brand-dark">{w.tag}{w.status && ` · ${w.status}`}</p>
                  <h3 className="mt-1 mb-4 text-2xl font-bold">{w.name}</h3>
                  {([["Problem", w.problem], ["Solution", w.solution], ["Technology", w.tech]] as const).map(([k, v]) => (
                    <div key={k} className="mb-3 text-sm"><strong>{k}</strong><p className="muted">{v}</p></div>
                  ))}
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
