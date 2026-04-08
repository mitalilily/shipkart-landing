import { Link } from "react-router-dom";
import { companyInfo, footerGroups } from "../../utils/siteContent";
import BrandMark from "./BrandMark";

function FooterLink({ item }) {
  if (item.kind === "external") {
    return (
      <a className="footer-link" href={item.href} rel="noreferrer" target="_blank">
        {item.label}
      </a>
    );
  }

  if (item.kind === "muted") {
    return <span className="footer-link footer-link--muted">{item.label}</span>;
  }

  return (
    <Link className="footer-link" to={item.to}>
      {item.label}
    </Link>
  );
}

export default function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#0b1c30] px-4 pb-10 pt-20 text-white sm:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <BrandMark inverse />
            <p className="mt-6 max-w-xl text-base leading-8 text-white/68">
              Your trusted partner in reliable, fast, and affordable delivery solutions. Seamless
              logistics to power your business growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a className="rate-pill !bg-white/10 !text-white" href={`tel:${companyInfo.primaryPhone}`}>
                Phone {companyInfo.primaryPhone}
              </a>
              <span className="rate-pill !bg-white/10 !text-white">{companyInfo.addressLine1}</span>
              <span className="rate-pill !bg-white/10 !text-white">{companyInfo.addressLine2}</span>
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {footerGroups.map((group) => (
              <div key={group.title}>
                <h2 className="font-heading text-lg font-bold tracking-[-0.03em] text-white">{group.title}</h2>
                <div className="mt-5 grid gap-3 text-sm">
                  {group.links.map((item) => (
                    <FooterLink item={item} key={item.label} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-sm text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} Courier Cart. All rights reserved.</p>
          <p>Ready to ship smarter? Get started today and transform your delivery experience.</p>
        </div>
      </div>
    </footer>
  );
}
