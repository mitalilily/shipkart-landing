import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";

export default function RefundPolicyPage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-4xl">
            <SectionHeading
              badge="Refund & Cancellation Policy"
              description="A clear outline of how refund and cancellation requests are handled."
              title="Refund & cancellation overview"
            />
            <div className="mt-10 route-panel p-6 sm:p-8 text-sm leading-7 text-slate-500">
              Courier Cart processes refunds and cancellations based on shipment state and carrier rules.
              Requests made before pickup are reviewed fastest, while in-transit or delivered shipments are
              handled as per carrier policies. Use your tracking ID to raise any refund or cancellation
              request through your internal account team.
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
