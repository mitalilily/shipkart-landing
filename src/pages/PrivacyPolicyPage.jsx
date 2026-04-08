import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";

export default function PrivacyPolicyPage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              badge="Privacy Policy"
              description="How Courier Cart collects, uses, and protects your data."
              title="Privacy at Courier Cart"
            />
            <div className="mt-10 route-panel p-6 sm:p-8 text-sm leading-7 text-slate-500">
              Courier Cart only collects the information required to deliver shipping services, manage
              accounts, and provide analytics. Data is stored securely and never shared beyond operational
              needs with courier partners. Data requests are handled through the account owner or internal
              admin team on file.
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
