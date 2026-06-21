import Image from "next/image";
import { fleetShowcase } from "@/lib/site";

export function Fleet() {
  const { featured, gallery, highlights } = fleetShowcase;

  return (
    <section id="fleet" className="section-padding border-t border-white/5 bg-navy-900/30">
      <div className="section-container">
        <div className="max-w-3xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
            Operations
          </p>
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            {fleetShowcase.title}
          </h2>
          <p className="mt-4 text-lg text-slate-400">{fleetShowcase.subtitle}</p>
        </div>

        <div className="relative mt-12 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/30">
          <div className="relative aspect-[16/7] sm:aspect-[21/8]">
            <Image
              src={featured.src}
              alt={featured.alt}
              fill
              sizes="(max-width: 1280px) 100vw, 1280px"
              className="object-cover object-center"
              priority
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/40 to-transparent"
              aria-hidden="true"
            />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-energy-300">
                Featured
              </p>
              <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                {featured.title}
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {featured.caption}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {gallery.map((image) => (
            <article
              key={image.src}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-navy-950/50 shadow-xl shadow-black/20 transition hover:border-energy-500/30"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-[1.03]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>
              <div className="p-6 sm:p-8">
                <h3 className="text-xl font-semibold text-white">{image.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {image.caption}
                </p>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {highlights.map((item) => (
            <div key={item.title} className="card-surface p-6">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-energy-500/15 text-energy-300">
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
                  <path
                    d="M5 13l4 4L19 7"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="mt-4 font-semibold text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
