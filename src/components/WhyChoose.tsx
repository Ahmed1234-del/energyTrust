import { whyChooseUs } from "@/lib/site";

export function WhyChoose() {
  return (
    <section className="section-padding border-t border-white/5 bg-navy-900/40">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
              Why Choose Us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Why Choose Energy Trust Sarl
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              A partner you can rely on for compliant, efficient, and professional
              energy solutions across the region.
            </p>
          </div>

          <ol className="space-y-4">
            {whyChooseUs.map((item, index) => (
              <li key={item} className="card-surface flex gap-4 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-energy-500/15 text-sm font-bold text-energy-300">
                  {index + 1}
                </span>
                <p className="pt-2 text-sm leading-relaxed text-slate-300">{item}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
