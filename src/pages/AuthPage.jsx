import { useMemo, useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import SiteFooter from "../components/site/SiteFooter";
import SiteHeader from "../components/site/SiteHeader";
import SectionHeading from "../components/site/SectionHeading";
import {
  clearChallenge,
  isValidEmail,
  readChallenge,
  readSession,
  requestOtp,
  signInWithPassword,
  verifyOtp,
} from "../utils/auth";
import { companyInfo } from "../utils/siteContent";

function formatExpiry(timestamp) {
  return new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AuthPage() {
  const navigate = useNavigate();
  const session = readSession();
  const initialChallenge = useMemo(() => readChallenge(), []);
  const [mode, setMode] = useState("otp");
  const [email, setEmail] = useState(initialChallenge?.email ?? "");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [challenge, setChallenge] = useState(initialChallenge);
  const [status, setStatus] = useState({ type: "idle", message: "" });

  if (session) {
    return <Navigate replace to={companyInfo.dashboardPath} />;
  }

  const handleRequestOtp = (event) => {
    event.preventDefault();

    if (!isValidEmail(email)) {
      setStatus({
        type: "error",
        message: "Enter a valid email address before requesting an OTP.",
      });
      return;
    }

    try {
      const nextChallenge = requestOtp(email);
      setChallenge(nextChallenge);
      setOtp("");
      setStatus({
        type: "success",
        message: "OTP generated locally. Use the on-screen code to continue.",
      });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  };

  const handleVerifyOtp = (event) => {
    event.preventDefault();
    const result = verifyOtp(email, otp);

    if (!result.ok) {
      setStatus({ type: "error", message: result.message });
      return;
    }

    setStatus({ type: "success", message: "OTP verified. Opening the dashboard." });
    navigate(companyInfo.dashboardPath, { replace: true });
  };

  const handlePasswordLogin = (event) => {
    event.preventDefault();
    const result = signInWithPassword(email, password);

    if (!result.ok) {
      setStatus({ type: "error", message: result.message });
      return;
    }

    setStatus({ type: "success", message: "Signed in. Opening the dashboard." });
    navigate(companyInfo.dashboardPath, { replace: true });
  };

  const handleChangeMode = (nextMode) => {
    setMode(nextMode);
    setStatus({ type: "idle", message: "" });
    if (nextMode === "password") {
      clearChallenge();
      setChallenge(null);
      setOtp("");
    }
  };

  const handleChangeEmail = (event) => {
    setEmail(event.target.value);
    if (challenge) {
      clearChallenge();
      setChallenge(null);
    }
  };

  const statusClass =
    status.type === "success"
      ? "border-emerald-500/20 bg-emerald-500/5 text-emerald-700"
      : status.type === "error"
        ? "border-red-500/20 bg-red-500/5 text-red-700"
        : "border-[#e5eeff] bg-white text-slate-500";

  return (
    <div className="site-shell">
      <SiteHeader />

      <main className="pt-28">
        <section className="px-4 pb-16 pt-8 sm:px-8 lg:px-16">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <SectionHeading
                badge="Login / Signup"
                description="Use the local email OTP or email + password demo flow while backend auth is being prepared."
                title="Sign in to Courier Cart"
              />

              <div className="glass-card mt-10 rounded-[2rem] p-6 sm:p-7">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Courier Cart demo</p>
                <h2 className="mt-4 font-heading text-3xl font-extrabold tracking-[-0.04em] text-[#0b1c30]">
                  Choose the login method you want to test right now.
                </h2>
                <p className="mt-4 text-sm leading-7 text-slate-500">
                  The OTP is shown on-screen for development, and password login accepts any 6+ character demo
                  password.
                </p>
              </div>
              <div className="mt-8 rounded-[2rem] bg-white p-4 shadow-[0_24px_60px_rgba(11,28,48,0.12)]">
                <img
                  alt="Shipkart poster"
                  className="w-full rounded-[1.5rem] object-cover"
                  src={companyInfo.posterImage}
                />
              </div>
            </div>

            <div className="route-panel p-6 sm:p-8">
              <div className="flex flex-wrap gap-3">
                <button
                  className={`secondary-button ${mode === "otp" ? "!bg-[#0047d3] !text-white" : ""}`}
                  onClick={() => handleChangeMode("otp")}
                  type="button"
                >
                  Email OTP
                </button>
                <button
                  className={`secondary-button ${mode === "password" ? "!bg-[#0047d3] !text-white" : ""}`}
                  onClick={() => handleChangeMode("password")}
                  type="button"
                >
                  Email + Password
                </button>
              </div>

              <form className="mt-8 grid gap-4" onSubmit={mode === "otp" ? handleRequestOtp : handlePasswordLogin}>
                <label className="form-field">
                  <span>Email address</span>
                  <input onChange={handleChangeEmail} placeholder="name@company.com" value={email} />
                </label>

                {mode === "password" ? (
                  <label className="form-field">
                    <span>Password</span>
                    <input onChange={(event) => setPassword(event.target.value)} type="password" value={password} />
                  </label>
                ) : null}

                <button className="cta-button" type="submit">
                  {mode === "otp" ? "Generate OTP" : "Sign In"}
                </button>
              </form>

              {mode === "otp" && challenge ? (
                <div className="mt-6 rounded-[1.5rem] border border-[#dce9ff] bg-[#eff4ff] p-5">
                  <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-slate-500">Local OTP</p>
                      <p className="mt-3 font-heading text-5xl font-extrabold tracking-[0.42em] text-[#0b1c30] sm:text-6xl">
                        {challenge.otp}
                      </p>
                    </div>
                    <div className="text-sm leading-7 text-slate-500">
                      <p>For {challenge.maskedEmail}</p>
                      <p>Expires at {formatExpiry(challenge.expiresAt)}</p>
                    </div>
                  </div>

                  <form className="mt-6 grid gap-4" onSubmit={handleVerifyOtp}>
                    <label className="form-field">
                      <span>Enter OTP</span>
                      <input inputMode="numeric" maxLength={6} onChange={(event) => setOtp(event.target.value)} placeholder="Enter OTP" value={otp} />
                    </label>
                    <div className="flex flex-col gap-3 sm:flex-row">
                      <button className="cta-button" type="submit">
                        Verify OTP
                      </button>
                      <button
                        className="secondary-button"
                        onClick={() => {
                          clearChallenge();
                          setChallenge(null);
                        }}
                        type="button"
                      >
                        Clear OTP
                      </button>
                    </div>
                  </form>
                </div>
              ) : null}

              {status.type !== "idle" ? (
                <div className={`mt-5 rounded-[1.25rem] border px-4 py-3 text-sm leading-7 ${statusClass}`}>
                  {status.message}
                </div>
              ) : null}

              <div className="mt-6 rounded-[1.25rem] bg-[#eff4ff] px-5 py-4 text-sm leading-7 text-slate-500">
                This demo login is built for internal testing while production auth is being prepared.
              </div>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
