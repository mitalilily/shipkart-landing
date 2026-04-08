import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";
import {
  brandMarquee,
  companyInfo,
  featureHighlights,
  heroStats,
  insightCards,
  integrationHighlights,
  powerfulFeatures,
  productHighlights,
  whatYouGet,
} from "../utils/siteContent";

function StatCard({ item }) {
  return (
    <motion.div
      className="route-panel p-5"
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ y: -6, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
    >
      <p className="font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0047d3]">
        {item.value}
      </p>
      <p className="mt-3 text-sm leading-6 text-slate-500">{item.label}</p>
    </motion.div>
  );
}

function FeatureCard({ item }) {
  return (
    <motion.article
      className="route-panel p-6 sm:p-7"
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ y: -8, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
    >
      <span className="material-symbols-outlined rounded-2xl bg-[#e7efff] p-3 text-[#0047d3]">
        {item.icon}
      </span>
      <h3 className="mt-5 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0b1c30]">
        {item.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-500">{item.description}</p>
    </motion.article>
  );
}

function SimpleCard({ item, kicker }) {
  return (
    <motion.article
      className="route-panel p-6 sm:p-7"
      transition={{ type: "spring", stiffness: 220, damping: 18 }}
      whileHover={{ y: -8, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
    >
      {kicker ? (
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{kicker}</p>
      ) : null}
      <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0b1c30]">
        {item.title}
      </h3>
      <p className="mt-4 text-sm leading-7 text-slate-500">{item.description}</p>
    </motion.article>
  );
}

function MotionSection({ children, className, id }) {
  return (
    <motion.section
      className={className}
      id={id}
      initial={{ opacity: 0, y: 24 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
      whileInView={{ opacity: 1, y: 0 }}
    >
      {children}
    </motion.section>
  );
}

export default function HomePage() {
  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <MotionSection className="relative overflow-hidden px-4 pb-16 pt-8 sm:px-8 lg:px-16" id="hero">
          <div className="hero-blur hero-blur--left" />
          <div className="hero-blur hero-blur--right" />
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, y: 18 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true, amount: 0.4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <span className="inline-flex rounded-full bg-[#6bff8f] px-4 py-1.5 text-sm font-bold uppercase tracking-[0.18em] text-[#007432]">
                Smart Shipping
              </span>
              <h1 className="mt-6 font-heading text-5xl font-extrabold leading-[1.02] tracking-[-0.06em] text-[#0b1c30] sm:text-6xl xl:text-7xl">
                {companyInfo.tagline}
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 sm:text-xl">
                Simplify logistics with an all-in-one shipping platform that connects your store, improves
                delivery performance, and lowers operational cost.
              </p>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link className="cta-button" to={companyInfo.authPath}>
                  Get Started
                </Link>
              </div>

              <div className="mt-10 grid gap-4 sm:grid-cols-3">
                {heroStats.map((item) => (
                  <StatCard item={item} key={item.label} />
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative z-10"
              initial={{ opacity: 0, y: 24 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true, amount: 0.4 }}
              whileInView={{ opacity: 1, y: 0 }}
            >
              <div className="glass-card rounded-[2rem] p-4 shadow-[0_30px_80px_rgba(0,71,211,0.18)] sm:p-5">
                <img
                  alt="Courier Cart shipping poster"
                  className="w-full rounded-[1.5rem] object-cover"
                  src={companyInfo.posterImage}
                />
              </div>
            </motion.div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 pb-10 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl rounded-[2rem] tonal-panel px-6 py-8 sm:px-8">
            <div className="text-center">
              <p className="text-sm font-bold uppercase tracking-[0.22em] text-slate-500">
                Trusted by leading platforms
              </p>
              <p className="mt-3 text-base text-slate-500">
                Seamlessly integrate with 10+ ecommerce platforms and courier services.
              </p>
            </div>
            <div className="mt-10 space-y-4">
              {[0, 1].map((row) => (
                <div className={`logo-marquee ${row === 1 ? "logo-marquee--reverse" : ""}`} key={row}>
                  <div className="logo-marquee__track">
                    {brandMarquee.map((item) => (
                      <motion.div
                        className="logo-badge"
                        key={`${row}-${item.label}`}
                        style={{ "--logo-color": item.color }}
                        transition={{ type: "spring", stiffness: 220, damping: 16 }}
                        whileHover={{ y: -8, rotate: -2, boxShadow: "0 20px 40px rgba(11, 28, 48, 0.16)" }}
                      >
                        {item.logo ? (
                          <>
                            <img
                              alt={item.label}
                              className="logo-badge__image"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                              src={item.logo}
                            />
                            <span className="logo-badge__text logo-badge__text--visible">{item.label}</span>
                          </>
                        ) : (
                          <span className="logo-badge__text logo-badge__text--visible">{item.label}</span>
                        )}
                      </motion.div>
                    ))}
                    {brandMarquee.map((item) => (
                      <motion.div
                        className="logo-badge"
                        key={`${row}-dup-${item.label}`}
                        style={{ "--logo-color": item.color }}
                        transition={{ type: "spring", stiffness: 220, damping: 16 }}
                        whileHover={{ y: -8, rotate: 2, boxShadow: "0 20px 40px rgba(11, 28, 48, 0.16)" }}
                      >
                        {item.logo ? (
                          <>
                            <img
                              alt={item.label}
                              className="logo-badge__image"
                              onError={(event) => {
                                event.currentTarget.style.display = "none";
                              }}
                              src={item.logo}
                            />
                            <span className="logo-badge__text logo-badge__text--visible">{item.label}</span>
                          </>
                        ) : (
                          <span className="logo-badge__text logo-badge__text--visible">{item.label}</span>
                        )}
                      </motion.div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 py-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              badge="Powerful Features"
              center
              description="Everything you need to streamline shipping operations and grow with confidence."
              title="Built to keep every shipment moving"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {powerfulFeatures.map((item) => (
                <FeatureCard item={item} key={item.title} />
              ))}
            </div>
            <div className="mt-12 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
              <motion.div
                className="route-panel p-7 sm:p-8"
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                whileHover={{ y: -8, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">All-in-one shipping</p>
                <h3 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Connect stores, couriers, labels, and tracking in one place.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  A single dashboard for multi-channel sellers who want speed, visibility, and predictable delivery outcomes.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rate-pill !bg-[#e9f3ff] !text-[#003ab2]">Unified dashboard</span>
                  <span className="rate-pill !bg-[#e6fff0] !text-[#007432]">Live tracking</span>
                  <span className="rate-pill !bg-[#fff3e1] !text-[#a85100]">Courier rules</span>
                </div>
              </motion.div>
              <motion.div
                className="route-panel p-7 sm:p-8"
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                whileHover={{ y: -8, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Live support</p>
                <h3 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Dedicated shipping advisors who move fast with you.
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  Resolve delivery questions quickly and keep your operations running smoothly during peak volume.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="rate-pill !bg-[#f2e9ff] !text-[#4a2ea8]">Priority response</span>
                  <span className="rate-pill !bg-[#ffe8f0] !text-[#9a1f53]">Ops guidance</span>
                </div>
              </motion.div>
            </div>
            <div className="mt-10 flex justify-center">
              <Link className="cta-button" to={companyInfo.authPath}>
                Get Started
              </Link>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 py-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl rounded-[2.5rem] bg-[#eff4ff] px-6 py-10 sm:px-8 lg:px-10">
            <SectionHeading
              badge="What You Get"
              description="Everything you need to streamline shipping in one powerful platform."
              title="A complete shipping stack, ready for scale"
            />
            <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {whatYouGet.map((item) => (
                <SimpleCard item={item} key={item.title} />
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Link className="cta-button" to={companyInfo.authPath}>
                Get Started
              </Link>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 py-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              badge="Unlock Actionable Insights"
              description="Make data-led decisions with real-time visibility into delivery performance, courier costs, COD, RTO, and customer satisfaction."
              title="Turn shipping data into confident decisions"
            />
            <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {insightCards.map((item) => (
                <SimpleCard item={item} key={item.title} />
              ))}
            </div>
            <div className="mt-10 flex justify-center">
              <Link className="cta-button" to={companyInfo.authPath}>
                Get Started
              </Link>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 py-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl grid gap-12 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <SectionHeading
                badge="eCommerce Integration"
                description="Connect Shopify, WooCommerce, Magento, BigCommerce, Wix, and more. Orders, AWB updates, and tracking stay synced in real time."
                title="Connect your stores and marketplaces"
              />
              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {integrationHighlights.map((item) => (
                  <SimpleCard item={item} key={item.title} />
                ))}
              </div>
              <div className="mt-10">
                <Link className="cta-button" to={companyInfo.authPath}>
                  Get Started
                </Link>
              </div>
            </div>
            <div className="glass-card rounded-[2rem] p-6 sm:p-7">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Analytics dashboard</p>
              <h3 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                One dashboard to monitor costs, couriers, COD flow, and customer experience.
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                Keep every channel aligned with live tracking updates and automated AWB updates.
              </p>
              <div className="mt-6 grid gap-4">
                {[
                  { label: "COD visibility", value: "Daily remittance" },
                  { label: "Carrier mix", value: "Lane insights" },
                  { label: "Service health", value: "Delivery confidence" },
                ].map((item) => (
                  <motion.div
                    className="flex items-center justify-between rounded-[1.1rem] border border-white/60 bg-white/80 px-4 py-3 text-sm text-slate-600 shadow-[0_12px_26px_rgba(11,28,48,0.08)]"
                    key={item.label}
                    transition={{ type: "spring", stiffness: 220, damping: 18 }}
                    whileHover={{ y: -3 }}
                  >
                    <span className="font-semibold text-[#0b1c30]">{item.label}</span>
                    <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#0047d3]">
                      {item.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 pb-20 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2.5rem] primary-gradient px-6 py-12 text-center shadow-[0_30px_90px_rgba(0,71,211,0.28)] sm:px-10 lg:px-16">
            <span className="inline-flex rounded-full bg-white/12 px-4 py-1.5 text-sm font-bold uppercase tracking-[0.18em] text-white/80">
              Ready to ship smarter?
            </span>
            <h2 className="mx-auto mt-6 max-w-4xl font-heading text-4xl font-extrabold leading-tight tracking-[-0.05em] text-white sm:text-5xl">
              Get started today and transform your delivery experience.
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-white/78 sm:text-lg">
              Reliable, fast, and affordable delivery solutions that power business growth.
            </p>
            <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
              <Link className="cta-button cta-button--light" to={companyInfo.authPath}>
                Get Started
              </Link>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 pb-20 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
            <div className="route-panel p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Become a franchise owner</p>
              <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                Build a local shipping business with a proven platform.
              </h2>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                Take Courier Cart into your market with a ready-to-sell logistics story and platform support.
              </p>
              <div className="mt-6">
                <Link className="cta-button" to={companyInfo.authPath}>
                  Get Started
                </Link>
              </div>
            </div>
            <div className="route-panel p-7 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Parcels graphic</p>
              <h3 className="mt-4 font-heading text-2xl font-extrabold tracking-[-0.03em] text-[#0b1c30]">
                Reliable delivery operations with visible performance and support.
              </h3>
              <p className="mt-4 text-sm leading-7 text-slate-500">
                Combine local relationships with automated shipping tech for predictable growth.
              </p>
            </div>
          </div>
        </MotionSection>

        <MotionSection className="px-4 pb-10 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl grid gap-10 lg:grid-cols-2">
            <div>
              <SectionHeading
                badge="Product"
                description="Core tools that keep shipments, inventory, and analytics in sync."
                title="Run your shipping operations from one place"
              />
              <div className="mt-10 grid gap-4">
                {productHighlights.map((item) => (
                  <SimpleCard item={item} key={item.title} />
                ))}
              </div>
              <motion.div
                className="mt-8 route-panel p-4 sm:p-5 bg-gradient-to-br from-white via-[#f6fbff] to-[#f0fff5]"
                transition={{ type: "spring", stiffness: 180, damping: 18 }}
                whileHover={{ y: -6, boxShadow: "0 28px 70px rgba(11, 28, 48, 0.12)" }}
              >
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Operations flow</p>
                <h3 className="mt-3 font-heading text-2xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Warehouse delivery visibility
                </h3>
                <div className="mt-4 rounded-[1.5rem] bg-white p-3 shadow-[0_18px_40px_rgba(11,28,48,0.08)]">
                  <dotlottie-player
                    autoplay
                    background="transparent"
                    className="lottie-frame"
                    loop
                    speed="1"
                    src="/lottie/warehouse-delivery.lottie"
                  />
                </div>
              </motion.div>
            </div>
            <div>
              <SectionHeading
                badge="Features"
                description="Operational tools that reduce risk and improve delivery outcomes."
                title="Boost performance with smart shipping features"
              />
              <div className="mt-10 grid gap-4">
                {featureHighlights.map((item) => (
                  <SimpleCard item={item} key={item.title} />
                ))}
              </div>
            </div>
          </div>
        </MotionSection>
      </main>

      <SiteFooter />
    </div>
  );
}
