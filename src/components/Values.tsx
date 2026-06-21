import { values } from "@/lib/site";

export function Values() {
  return (
    <section id="values" className="section-padding">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
            Our Values
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Built on Trust & Operational Excellence
          </h2>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {values.map((value) => (
            <article key={value.title} className="card-surface p-6">
              <h3 className="text-lg font-semibold text-white">{value.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-400">
                {value.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
