import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";
import { companyInfo } from "../utils/siteContent";
import { calculateBillableWeight, calculateVolumetricWeight } from "../utils/shippingCalculator";

const initialForm = {
  deadWeight: "",
  length: "",
  width: "",
  height: "",
  divisor: "5000",
};

const guideSteps = [
  {
    title: "Enter dead weight",
    description: "Use the actual weight from your scale or packing station.",
  },
  {
    title: "Add parcel dimensions",
    description: "Input length, width, and height to calculate volumetric weight.",
  },
  {
    title: "Use the billable weight",
    description: "Chargeable weight is the higher of dead and volumetric weight.",
  },
];

const weightTips = [
  {
    title: "Double check units",
    description: "Measurements are in centimeters and kilograms for accurate results.",
  },
  {
    title: "Plan for volumetric charges",
    description: "Bulky items often bill higher than their physical weight.",
  },
  {
    title: "Standardize packaging",
    description: "Consistent box sizes make billable weights predictable.",
  },
];

export default function WeightCalculatorPage() {
  const [form, setForm] = useState(initialForm);

  const volumetricWeight = useMemo(
    () =>
      calculateVolumetricWeight(
        form.length,
        form.width,
        form.height,
        Number.parseFloat(form.divisor) || 5000
      ),
    [form]
  );
  const billableWeight = useMemo(
    () => calculateBillableWeight(form.deadWeight, volumetricWeight),
    [form.deadWeight, volumetricWeight]
  );

  const handleChange = (key) => (event) => {
    setForm((current) => ({
      ...current,
      [key]: event.target.value,
    }));
  };

  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-5xl">
            <SectionHeading
              badge="Weight Calculator"
              description="Compare dead weight and volumetric weight to find the chargeable weight."
              title="Calculate the exact billable weight before you ship"
            />

            <motion.div
              className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]"
              initial={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true, amount: 0.35 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="route-panel p-6 sm:p-8 bg-gradient-to-br from-white via-[#f1f7ff] to-[#f6fbff]">
                <div className="grid gap-4 md:grid-cols-2">
                  <label className="form-field">
                    <span>Dead weight (kg)</span>
                    <input onChange={handleChange("deadWeight")} placeholder="0.5" type="number" value={form.deadWeight} />
                  </label>
                  <label className="form-field">
                    <span>Length (cm)</span>
                    <input onChange={handleChange("length")} placeholder="28" type="number" value={form.length} />
                  </label>
                  <label className="form-field">
                    <span>Width (cm)</span>
                    <input onChange={handleChange("width")} placeholder="18" type="number" value={form.width} />
                  </label>
                  <label className="form-field">
                    <span>Height (cm)</span>
                    <input onChange={handleChange("height")} placeholder="14" type="number" value={form.height} />
                  </label>
                  <label className="form-field">
                    <span>Divisor</span>
                    <input onChange={handleChange("divisor")} placeholder="5000" type="number" value={form.divisor} />
                  </label>
                </div>

                <div className="mt-8 grid gap-4 sm:grid-cols-2">
                  <motion.div
                    className="rounded-[1.25rem] border border-[#e5eeff] bg-white px-5 py-5"
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(11, 28, 48, 0.12)" }}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Volumetric weight</p>
                    <p className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0047d3]">
                      {volumetricWeight > 0 ? `${volumetricWeight} kg` : "--"}
                    </p>
                  </motion.div>
                  <motion.div
                    className="rounded-[1.25rem] border border-[#0047d3]/20 bg-[#eff4ff] px-5 py-5"
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(11, 28, 48, 0.12)" }}
                  >
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Billable weight</p>
                    <p className="mt-3 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0047d3]">
                      {billableWeight > 0 ? `${billableWeight} kg` : "--"}
                    </p>
                  </motion.div>
                </div>
              </div>
              <motion.div
                className="route-panel flex items-center justify-center p-6 sm:p-8 bg-gradient-to-br from-white via-[#fff5ec] to-[#f7f0ff]"
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                whileHover={{ y: -6, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
              >
                <img
                  alt="Weight scale illustration"
                  className="calc-illustration"
                  src="/images/weight-scale.webp"
                />
              </motion.div>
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
                  description="Follow these steps to calculate the weight couriers will bill for."
                  title="How to use the weight calculator"
                />
                <div className="mt-8 grid gap-4">
                  {guideSteps.map((step) => (
                    <motion.div
                      className="route-panel p-5 bg-gradient-to-br from-white via-[#f6fbff] to-[#f0fff5]"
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
              <div className="route-panel p-6 sm:p-7 bg-gradient-to-br from-white via-[#fff5ec] to-[#f7f0ff]">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Pro tips</p>
                <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Keep your quotes accurate
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Use billable weight for pricing to avoid post-dispatch adjustments.
                </p>
                <div className="mt-6 grid gap-4">
                  {weightTips.map((tip) => (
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
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
