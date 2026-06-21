import { coreServices, logisticsCapabilities } from "@/lib/site";

const icons: Record<string, React.ReactNode> = {
  import: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M12 3v12m0 0l4-4m-4 4l-4-4M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  trading: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M7 7h10v10H7zM4 4h4M16 4h4M4 16h4M16 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  transport: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M3 8h11v8H3zM14 10h3l3 3v3h-6zM7 18a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm10 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    </svg>
  ),
  logistics: (
    <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" aria-hidden="true">
      <path d="M4 6h16M4 12h10M4 18h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

export function Services() {
  return (
    <section id="services" className="section-padding">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
            What We Offer
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Importation, Trading & Logistics
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            End-to-end petroleum solutions — from compliant importation and trading to
            safe, efficient transport across East and Central Africa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {coreServices.map((service) => (
            <article key={service.id} className="card-surface flex flex-col p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-energy-500/15 text-energy-300">
                {icons[service.icon]}
              </div>
              <h3 className="mt-5 text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                {service.description}
              </p>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          <div className="card-surface p-8">
            <h3 className="text-xl font-semibold text-white">Importation & Trading</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-300">
              <li>Diesel, petrol, and sulphur supply</li>
              <li>PBPA framework-compliant structured importation</li>
              <li>Strong supply chain partnerships</li>
              <li>Full regulatory compliance</li>
            </ul>
          </div>
          <div className="card-surface p-8">
            <h3 className="text-xl font-semibold text-white">Transport & Logistics</h3>
            <ul className="mt-5 space-y-3">
              {logisticsCapabilities.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-slate-300">
                  <span className="mt-1 text-energy-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
