import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";

export default function TermsOfServicePage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              badge="Terms of Service"
              description="Rules, guidelines, and acceptable usage for Courier Cart services."
              title="Courier Cart service terms"
            />
            <div className="mt-10 route-panel p-6 sm:p-8 text-sm leading-7 text-slate-500">
              By using Courier Cart, you agree to follow carrier rules, provide accurate shipment data,
              and comply with service limitations set by courier partners. Courier Cart may update service
              features or pricing to improve reliability. Updated terms are shared through your account
              administrator when applicable.
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
