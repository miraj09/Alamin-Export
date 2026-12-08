export default function SpecTable({
  specs,
  dark = false,
  title = "Spec card",
}: {
  specs: { label: string; value: string; highlight?: boolean }[];
  dark?: boolean;
  title?: string;
}) {
  return (
    <div
      className={
        dark
          ? "border-t-2 border-gold bg-espresso p-6 text-ivory sm:p-7"
          : "border-2 border-espresso bg-white p-6 sm:p-7"
      }
    >
      <h3
        className={`font-mono text-[12px] font-bold tracking-[0.18em] uppercase ${
          dark ? "text-ivory" : "text-forest"
        }`}
      >
        {title}
      </h3>
      <dl className="mt-3">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className={`flex items-baseline justify-between gap-4 border-b py-2.5 font-mono text-[13.5px] ${
              dark ? "border-white/15" : "border-line"
            }`}
          >
            <dt className={dark ? "text-paper/70" : "text-espresso"}>
              {spec.label.toUpperCase()}
            </dt>
            <dd
              className={`text-right font-bold ${
                spec.highlight
                  ? dark
                    ? "text-ivory"
                    : "text-forest"
                  : dark
                    ? "text-paper"
                    : "text-forest"
              }`}
            >
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
