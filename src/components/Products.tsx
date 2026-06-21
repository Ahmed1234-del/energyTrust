import { products } from "@/lib/site";

export function Products() {
  return (
    <section id="products" className="section-padding border-t border-white/5 bg-navy-900/40">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
            Our Products
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Petroleum & Industrial Solutions
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Premium fuel and industrial commodities for businesses, transport networks,
            and industrial operations across the region. We also supply to Mines and Domestic (Petrol stations)
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {products.map((product) => (
            <article key={product.id} className="card-surface flex flex-col p-8">
              <span className="inline-flex w-fit rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gold-400">
                {product.category}
              </span>
              <h3 className="mt-4 text-2xl font-bold text-white">{product.name}</h3>
              <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">
                {product.description}
              </p>
              <ul className="mt-6 space-y-2 border-t border-white/10 pt-6">
                {product.highlights.map((highlight) => (
                  <li key={highlight} className="flex items-center gap-2 text-sm text-slate-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-energy-400" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
