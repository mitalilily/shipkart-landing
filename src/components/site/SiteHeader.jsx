import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { readSession } from "../../utils/auth";
import { companyInfo, headerLinks } from "../../utils/siteContent";
import BrandMark from "./BrandMark";

function HeaderLink({ item, onClick, pathname }) {
  const isActive = item.to === pathname;

  return (
    <Link
      className={`nav-link ${isActive ? "text-[#0047d3]" : ""}`}
      onClick={onClick}
      to={item.to}
    >
      {item.label}
    </Link>
  );
}

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const session = readSession();
  const loginTarget = session ? companyInfo.dashboardPath : companyInfo.authPath;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-8">
      <nav className="mx-auto flex max-w-7xl items-center justify-between rounded-[1.75rem] border border-white/50 bg-white/80 px-5 py-4 shadow-[0_20px_60px_rgba(0,71,211,0.12)] backdrop-blur-xl sm:px-6">
        <Link to="/">
          <BrandMark />
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {headerLinks.map((item) => (
            <HeaderLink item={item} key={item.label} pathname={pathname} />
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Link className="cta-button" to={loginTarget}>
            Get Started
          </Link>
        </div>

        <button
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="grid h-11 w-11 place-items-center rounded-full border border-[#c3c5d9] bg-white text-[#0b1c30] md:hidden"
          onClick={() => setMenuOpen((current) => !current)}
          type="button"
        >
          <span className="space-y-1.5">
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
            <span className="block h-0.5 w-5 bg-current" />
          </span>
        </button>
      </nav>

      {menuOpen ? (
        <div className="mx-auto mt-3 max-w-7xl rounded-[1.75rem] border border-white/50 bg-white/92 p-4 shadow-[0_20px_60px_rgba(0,71,211,0.12)] backdrop-blur-xl md:hidden">
          <div className="grid gap-2">
            {headerLinks.map((item) => (
              <HeaderLink
                item={item}
                key={item.label}
                onClick={() => setMenuOpen(false)}
                pathname={pathname}
              />
            ))}
            <div className="mt-3 grid gap-3">
              <Link className="cta-button" onClick={() => setMenuOpen(false)} to={loginTarget}>
                Get Started
              </Link>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
