import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";
import { companyInfo } from "../utils/siteContent";

const timeline = [
  "Label Created",
  "Pickup Scheduled",
  "In Transit",
  "Out for Delivery",
  "Delivered",
];

const guideSteps = [
  {
    title: "Enter your AWB or tracking ID",
    description: "Paste the tracking number from your courier label or dashboard.",
  },
  {
    title: "Verify the latest scan",
    description: "Check the most recent status update and the next expected milestone.",
  },
  {
    title: "Share updates with buyers",
    description: "Send live status updates to customers to reduce support queries.",
  },
];

const trackingTips = [
  {
    title: "Multiple orders",
    description: "Track bulk shipments by pasting each AWB one at a time for clarity.",
  },
  {
    title: "Delay detection",
    description: "Spot delays early when the same status repeats beyond the ETA window.",
  },
  {
    title: "Customer updates",
    description: "Use status notes to keep buyers informed before delivery attempts.",
  },
];

function resolveStep(value) {
  if (!value) {
    return -1;
  }

  const score = Array.from(value).reduce((acc, char) => acc + char.charCodeAt(0), 0);
  return score % timeline.length;
}

export default function OrderTrackingPage() {
  const [trackingId, setTrackingId] = useState("");
  const activeStep = useMemo(() => resolveStep(trackingId.trim()), [trackingId]);
  const progressPercent = activeStep < 0 ? 0 : (activeStep / (timeline.length - 1)) * 100;

  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              badge="Order Tracking"
              description="Track shipments instantly and keep customers updated with real-time delivery status."
              title="Check the live status of any Courier Cart shipment"
            />

            <motion.div
              className="mt-10"
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.35 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="route-panel p-6 sm:p-8">
                <div className="relative mb-8 overflow-hidden rounded-[1.5rem] bg-gradient-to-r from-[#e9f3ff] via-white to-[#fff4e2] px-6 pb-14 pt-6">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
                    <span>Tracking route</span>
                    <span>{activeStep < 0 ? "Awaiting ID" : `${activeStep + 1} / ${timeline.length}`}</span>
                  </div>
                  <div className="mt-4 h-2 w-full rounded-full bg-white/70">
                    <div
                      className="h-2 rounded-full bg-[#0047d3] transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                  <motion.div
                    className="absolute bottom-6 left-6 flex items-center gap-3 rounded-full bg-white px-3 py-2 text-sm font-semibold text-[#0b1c30] shadow-[0_18px_40px_rgba(11,28,48,0.12)]"
                    initial={false}
                    animate={{ x: `calc(${progressPercent}% - 1.5rem)` }}
                    transition={{ type: "spring", stiffness: 120, damping: 18 }}
                  >
                    <span className="material-symbols-outlined text-[#0047d3]">local_shipping</span>
                    {activeStep < 0 ? "Ready to roll" : timeline[activeStep]}
                  </motion.div>
                </div>
              <form
                className="grid gap-4 md:grid-cols-[1fr_auto]"
                onSubmit={(event) => event.preventDefault()}
              >
                <label className="form-field">
                  <span>Tracking ID</span>
                  <input
                    onChange={(event) => setTrackingId(event.target.value)}
                    placeholder="Enter tracking or AWB number"
                    value={trackingId}
                  />
                </label>
                <button className="cta-button h-[3.35rem] self-end" type="submit">
                  Track Order
                </button>
              </form>

              <div className="mt-8 grid gap-4">
                {timeline.map((step, index) => {
                  const isActive = index <= activeStep && activeStep >= 0;
                  return (
                    <motion.div
                      className={`flex items-center gap-4 rounded-[1.25rem] border px-5 py-4 ${
                        isActive ? "border-[#0047d3]/30 bg-[#eff4ff]" : "border-[#e5eeff] bg-white"
                      }`}
                      key={step}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      whileHover={{ y: -4, boxShadow: "0 22px 50px rgba(11, 28, 48, 0.12)" }}
                    >
                      <div
                        className={`grid h-10 w-10 place-items-center rounded-full text-sm font-bold ${
                          isActive ? "bg-[#0047d3] text-white" : "bg-[#e5eeff] text-[#0047d3]"
                        }`}
                      >
                        {index + 1}
                      </div>
                      <div>
                        <p className="font-heading text-lg font-extrabold text-[#0b1c30]">{step}</p>
                        <p className="text-sm text-slate-500">
                          {isActive
                            ? "Status confirmed for this shipment."
                            : "Awaiting next update in the delivery flow."}
                        </p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8 rounded-[1.25rem] bg-[#eff4ff] px-5 py-4 text-sm leading-7 text-slate-500">
                For a production version, connect this tracker to Courier Cart APIs so statuses update live.
              </div>
              </div>
            </motion.div>

            <div className="mt-10 flex justify-center">
              <Link className="cta-button" to={companyInfo.authPath}>
                Get Started
              </Link>
            </div>

            <section className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <SectionHeading
                  badge="User Guide"
                  description="A quick walkthrough for teams who want fast, accurate tracking updates."
                  title="How to use the order tracking page"
                />
                <div className="mt-8 grid gap-4">
                  {guideSteps.map((step) => (
                    <motion.div
                      className="route-panel p-5 bg-gradient-to-br from-white via-[#f6fbff] to-[#f7f2ff]"
                      key={step.title}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      whileHover={{ y: -6, boxShadow: "0 24px 60px rgba(11, 28, 48, 0.12)" }}
                    >
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Step</p>
                      <h3 className="mt-3 font-heading text-xl font-extrabold tracking-[-0.03em] text-[#0b1c30]">
                        {step.title}
                      </h3>
                      <p className="mt-3 text-sm leading-7 text-slate-500">{step.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
              <div className="route-panel p-6 sm:p-7 bg-gradient-to-br from-white via-[#fff7ec] to-[#fff0f6]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Tracking tips</p>
                <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Keep customers and ops aligned
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Proactive updates reduce support load and give you better control over delivery outcomes.
                </p>
                <motion.div
                  className="mt-6 flex items-center gap-3 rounded-[1.25rem] bg-white/80 px-4 py-4"
                  animate={{ x: [0, 8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="material-symbols-outlined text-[#0047d3]">local_shipping</span>
                  <p className="text-sm font-semibold text-slate-600">
                    Vehicles animate as your shipment progresses.
                  </p>
                </motion.div>
                <div className="mt-6 grid gap-4">
                  {trackingTips.map((tip) => (
                    <motion.div
                      className="rounded-[1.25rem] border border-[#e5eeff] bg-white px-5 py-4"
                      key={tip.title}
                      transition={{ type: "spring", stiffness: 220, damping: 18 }}
                      whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(11, 28, 48, 0.12)" }}
                    >
                      <p className="font-heading text-lg font-extrabold text-[#0b1c30]">{tip.title}</p>
                      <p className="mt-2 text-sm text-slate-500">{tip.description}</p>
                    </motion.div>
                  ))}
                </div>
              </div>
            </section>

            <motion.div
              className="mt-12 route-panel flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-white via-[#f6fbff] to-[#f0fff5]"
              transition={{ type: "spring", stiffness: 180, damping: 18 }}
              whileHover={{ y: -6, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
            >
              <dotlottie-player
                autoplay
                background="transparent"
                className="lottie-frame"
                loop
                speed="1"
                src="/lottie/delivery.lottie"
              />
            </motion.div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
