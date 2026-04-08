import { companyInfo } from "../../utils/siteContent";

export default function BrandMark({ inverse = false }) {
  return (
    <div className="flex items-center gap-3">
      <img
        alt="Shipkart logo"
        className={`brand-logo ${inverse ? "brand-logo--inverse" : ""}`}
        src="/images/shipkart-logo.png"
      />
      <div className="min-w-0">
        <p className={`text-[0.68rem] ${inverse ? "text-white/70" : "text-slate-500"}`}>{companyInfo.tagline}</p>
      </div>
    </div>
  );
}
