import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageHead } from "@/lib/openGraph";

export const Route = createFileRoute("/privacy")({
  head: () =>
    buildPageHead({
      title: "Privacy Policy | Foreign Escorts",
      description:
        "How Foreign Escorts handles enquiry details, WhatsApp conversations and website analytics for visitors in Chennai, Bangalore and Pune.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader variant="solid" showActions />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:px-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Privacy Policy", href: "/privacy" },
          ]}
        />
        <h1 className="mt-8 font-display text-5xl text-[#d8c58b]">Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-white/70">
          <p>
            Foreign Escorts is a private concierge desk. We collect only the details needed to answer an enquiry, such
            as city, preferred time and the type of companionship requested.
          </p>
          <p>
            Conversations usually happen on WhatsApp, phone or Telegram. We do not sell enquiry details, and we do not
            contact you again unless you ask us to continue the conversation.
          </p>
          <p>
            This website uses Google Analytics and Ahrefs analytics to understand traffic. Those tools may set cookies
            according to their own policies. You can block cookies in your browser.
          </p>
          <p>
            If you want an enquiry record removed, message the same WhatsApp or phone number you used to contact the
            desk and ask for deletion.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
