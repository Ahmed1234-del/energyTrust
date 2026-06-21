import { mission, vision } from "@/lib/site";

export function MissionVision() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <div className="grid gap-6 lg:grid-cols-2">
          <article className="card-surface p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
              {mission.title}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {mission.headline}
            </h2>
            <p className="mt-5 leading-relaxed text-slate-400">{mission.body}</p>
          </article>

          <article className="card-surface border-gold-500/20 bg-gradient-to-br from-gold-500/10 to-transparent p-8">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gold-400">
              {vision.title}
            </p>
            <h2 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
              {vision.headline}
            </h2>
            <p className="mt-5 leading-relaxed text-slate-400">{vision.body}</p>
          </article>
        </div>
      </div>
    </section>
  );
}
