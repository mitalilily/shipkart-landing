import { posterBenefits, priceLadder, serviceModes } from "../../utils/siteContent";

export default function RateBoard({ compact = false }) {
  const wrapperClass = compact ? "p-5" : "p-6 sm:p-7";

  return (
    <div className={`glass-card rounded-[2rem] ${wrapperClass}`}>
      <div className="rounded-[1.5rem] bg-[#fff3a6] px-5 py-4 text-[#653e00] shadow-[0_18px_40px_rgba(121,75,0,0.14)]">
        <p className="text-sm font-semibold uppercase tracking-[0.18em]">Better than market rates</p>
        <h3 className="mt-2 font-heading text-2xl font-extrabold tracking-[-0.04em] sm:text-3xl">
          Starting @ Just ?19/500gms*
        </h3>
      </div>

      <div className="mt-5 grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
        <div className="overflow-hidden rounded-[1.5rem] border border-[#c3c5d9]/50 bg-white/90">
          <div className="grid grid-cols-[1fr_auto] border-b border-[#e5eeff] bg-[#eff4ff] px-5 py-3 text-xs font-bold uppercase tracking-[0.18em] text-slate-500">
            <span>Weight</span>
            <span>Rate</span>
          </div>
          {priceLadder.map((item) => (
            <div key={item.weight} className="grid grid-cols-[1fr_auto] border-b border-[#eff4ff] px-5 py-3 text-base font-semibold text-[#0b1c30] last:border-b-0">
              <span>{item.weight}</span>
              <span className="text-[#ba1a1a]">? {item.price}/-</span>
            </div>
          ))}
          <div className="bg-[#eff4ff] px-5 py-4 text-sm font-semibold text-[#003ab2]">
            Save up to 30% on your shipping costs.
          </div>
        </div>

        <div className="rounded-[1.5rem] bg-[#0f2e80] p-5 text-white shadow-[0_24px_50px_rgba(0,71,211,0.28)]">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/68">What sellers get</p>
          <div className="mt-4 grid gap-3">
            {posterBenefits.map((item) => (
              <div key={item.label} className="flex items-center gap-3 rounded-[1rem] bg-white/8 px-4 py-3">
                <span className="material-symbols-outlined rounded-full bg-[#6bff8f] p-2 text-[#006e2f]">
                  {item.icon}
                </span>
                <span className="text-sm font-semibold text-white/92">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3">
        {serviceModes.map((mode) => (
          <span key={mode} className="rate-pill">
            {mode}
          </span>
        ))}
      </div>
    </div>
  );
}
