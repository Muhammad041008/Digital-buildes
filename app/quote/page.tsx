import type { Metadata } from "next";
import QuoteForm from "@/features/inquiry/QuoteForm";
import Footer from "@/features/site/Footer";
import Header from "@/features/site/Header";
import WhatsApp from "@/features/site/WhatsApp";

export const metadata: Metadata = { title: "Get a Free Quote | Digital Buildes" };

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service } = await searchParams;
  return (
    <>
      <Header />
      <main className="bg-gradient-to-b from-violet-50 to-white py-12">
        <div className="wrap max-w-2xl!">
          <h1 className="text-4xl font-extrabold">Get a free project quote</h1>
          <p className="muted mt-2 mb-8">Answer a few simple questions about your business.</p>
          <QuoteForm initial={service} />
        </div>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
