import { Logo } from "@/components/Logo";
import { siteConfig } from "@/lib/site";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-28 sm:pt-32 lg:pt-36">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(31,170,89,0.18),transparent_45%),radial-gradient(circle_at_bottom_left,rgba(201,162,39,0.12),transparent_40%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-20 h-72 w-72 rounded-full bg-energy-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="section-container relative pb-20 sm:pb-24 lg:pb-28">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
          <div>
            <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-energy-500/30 bg-energy-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-energy-300">
              <span className="h-1.5 w-1.5 rounded-full bg-energy-400" />
              Petroleum · Trading · Logistics
            </p>

            <h1 className="text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
              <span className="gradient-text">{siteConfig.headline}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-lg font-medium text-slate-200 sm:text-xl">
              {siteConfig.tagline}
            </p>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-400 sm:text-lg">
              Trusted petroleum importation, trading, and transportation solutions
              from {siteConfig.location.city}, {siteConfig.location.countryCode}.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center rounded-full bg-energy-500 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-energy-400"
              >
                Get in Touch
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center rounded-full border border-white/15 px-7 py-3.5 text-sm font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/5"
              >
                Explore Our Services
              </a>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-2xl rounded-2xl border border-white/10 bg-white p-6 shadow-2xl shadow-black/30 sm:p-10">
              <Logo
                priority
                size="hero"
                className="mx-auto"
              />
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {[
            { label: "Core Services", value: "4" },
            { label: "Key Products", value: "3" },
            { label: "Regional Reach", value: "East & Central Africa" },
          ].map((stat) => (
            <div key={stat.label} className="card-surface p-5">
              <p className="text-2xl font-bold text-white sm:text-3xl">{stat.value}</p>
              <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {["Safe", "Reliable", "Compliant"].map((badge) => (
            <span
              key={badge}
              className="rounded-full border border-gold-500/30 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-gold-400"
            >
              {badge}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
