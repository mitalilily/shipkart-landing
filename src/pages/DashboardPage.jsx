import { Link, useNavigate } from "react-router-dom";
import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";
import { readSession, signOut } from "../utils/auth";
import { companyInfo } from "../utils/siteContent";

function DashboardCard({ label, value, body }) {
  return (
    <div className="route-panel p-6 sm:p-7">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
        {value}
      </h2>
      <p className="mt-4 text-sm leading-7 text-slate-500">{body}</p>
    </div>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const session = readSession();

  const handleSignOut = () => {
    signOut();
    navigate(companyInfo.authPath, { replace: true });
  };

  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto max-w-7xl">
            <div className="overflow-hidden rounded-[2.5rem] primary-gradient px-6 py-12 text-white shadow-[0_30px_90px_rgba(0,71,211,0.28)] sm:px-10 lg:px-14">
              <SectionHeading
                badge="Dashboard"
                description="The signed-in state now lives inside the Courier Cart UI. You can keep building from here once backend APIs or merchant workflows are ready."
                inverted
                title="You are signed in to the local Courier Cart dashboard"
              />

              <div className="mt-10 grid gap-4 md:grid-cols-3">
                <DashboardCard
                  body="This browser session is active through the local demo login."
                  label="Signed in as"
                  value={session?.maskedEmail || "--"}
                />
                <DashboardCard
                  body="The current auth method stays browser-only until you replace it with live APIs."
                  label="Auth method"
                  value={session?.authMethod || "Local OTP"}
                />
                <DashboardCard
                  body="Use this timestamp to confirm sign-in, refresh behavior, and logout flow while developing."
                  label="Session started"
                  value={session ? new Date(session.signedInAt).toLocaleString() : "--"}
                />
              </div>

              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Link className="cta-button !bg-white !text-[#0047d3] !shadow-[0_18px_40px_rgba(255,255,255,0.18)]" to="/">
                  Back to Website
                </Link>
                <button className="secondary-button !bg-white/12 !text-white" onClick={handleSignOut} type="button">
                  Sign Out
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
