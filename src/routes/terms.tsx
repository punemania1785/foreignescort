import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/SiteHeader";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildPageHead } from "@/lib/openGraph";

export const Route = createFileRoute("/terms")({
  head: () =>
    buildPageHead({
      title: "Terms of Use | Foreign Escorts",
      description:
        "Terms for using the Foreign Escorts website and contacting the concierge desk for adult companionship bookings.",
      path: "/terms",
    }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <div className="min-h-screen bg-black text-white">
      <SiteHeader variant="solid" showActions />
      <main className="mx-auto max-w-3xl px-6 pb-24 pt-32 md:px-10">
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Terms of Use", href: "/terms" },
          ]}
        />
        <h1 className="mt-8 font-display text-5xl text-[#d8c58b]">Terms of Use</h1>
        <div className="mt-8 space-y-5 text-base leading-relaxed text-white/70">
          <p>This website is intended only for adults aged 18 or older. If you are under 18, leave the site.</p>
          <p>
            Foreign Escorts provides companionship coordination. All companions listed are independent adults. Any
            meeting must be voluntary, respectful and lawful.
          </p>
          <p>
            Profiles, rates and availability can change. Confirm current details with the concierge before making
            plans. Hotel visitor rules remain the guest&apos;s responsibility.
          </p>
          <p>
            Do not copy site content, photographs or branding without permission. Misuse of the website or harassment
            of companions or staff is not allowed.
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
