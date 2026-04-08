export default function SectionHeading({ badge, title, description, center = false, inverted = false }) {
  const alignment = center ? "mx-auto max-w-3xl text-center" : "max-w-3xl";
  const badgeClass = inverted
    ? "bg-white/12 text-white"
    : "bg-[#dff9e6] text-[#007432]";
  const titleClass = inverted ? "text-white" : "text-[#0b1c30]";
  const copyClass = inverted ? "text-white/72" : "text-slate-500";

  return (
    <div className={alignment}>
      <span className={`inline-flex rounded-full px-4 py-1.5 text-sm font-bold tracking-[0.2em] uppercase ${badgeClass}`}>
        {badge}
      </span>
      <h2 className={`mt-5 font-heading text-4xl font-extrabold leading-tight tracking-[-0.04em] sm:text-5xl ${titleClass}`}>
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-base leading-8 sm:text-lg ${copyClass}`}>{description}</p>
      ) : null}
    </div>
  );
}
