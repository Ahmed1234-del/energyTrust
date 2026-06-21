import Image from "next/image";
import { aboutContent, fleetShowcase } from "@/lib/site";

export function About() {
  const tankerImage = fleetShowcase.gallery[0];

  return (
    <section id="about" className="section-padding border-t border-white/5 bg-navy-900/40">
      <div className="section-container">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
              About Company
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              {aboutContent.title}
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-300">
              {aboutContent.summary}
            </p>
            <p className="mt-4 leading-relaxed text-slate-400">{aboutContent.detail}</p>
          </div>

          <div className="space-y-6">
            <div className="relative overflow-hidden rounded-2xl border border-white/10 shadow-xl shadow-black/20">
              <div className="relative aspect-[4/3]">
                <Image
                  src={tankerImage.src}
                  alt={tankerImage.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="card-surface p-8">
            <h3 className="text-lg font-semibold text-white">Our Core Concepts</h3>
            <ul className="mt-6 space-y-4">
              {["Importation", "Trading", "Transportation", "Logistics"].map((item) => (
                <li key={item} className="flex items-center gap-3 text-slate-300">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-energy-500/15 text-sm font-bold text-energy-300">
                    ✓
                  </span>
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 rounded-xl border border-white/10 bg-navy-950/60 p-5">
              <p className="text-sm font-semibold uppercase tracking-wider text-gold-400">
                Sulphur Expertise
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Specialized importation, handling, and transportation of sulphur — a
                critical industrial commodity for fertiliser production, chemical
                manufacturing, and mining operations, delivered with the highest safety
                and containment standards.
              </p>
            </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
