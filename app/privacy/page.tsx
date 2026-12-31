import Footer from "@/features/site/Footer";
import Header from "@/features/site/Header";
import WhatsApp from "@/features/site/WhatsApp";

export const metadata = { title: "Privacy | Digital Buildes" };

// Ye simple draft hai, legal advice nahi. Live karne se pehle apne hisaab se check karo.
export default function Privacy() {
  return (
    <>
      <Header />
      <main className="wrap max-w-2xl! space-y-4 py-16">
        <h1 className="text-4xl font-extrabold">Privacy</h1>
        <p>When you send the quote form, we store the contact, business and project details you enter.</p>
        <p>We use them only to reply to your request and prepare a proposal. We do not sell them.</p>
        <p>Our hosting, database and email providers process this data for us.</p>
        <p>To see, correct or delete your details, contact us using the email on this website.</p>
      </main>
      <Footer />
      <WhatsApp />
    </>
  );
}
