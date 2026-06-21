import { siteConfig } from "@/lib/site";

export function Contact() {
  return (
    <section id="contact" className="section-padding border-t border-white/5 bg-navy-900/40">
      <div className="section-container">
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-energy-400">
              Contact Us
            </p>
            <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
              Let&apos;s Power Your Operations
            </h2>
            <p className="mt-4 text-lg text-slate-400">
              Reach out to discuss petroleum supply, trading, transport, and logistics
              solutions tailored to your business needs.
            </p>
          </div>

          <div className="card-surface p-8">
            <div className="space-y-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Our Office
                </p>
                <p className="mt-2 text-lg font-medium text-white">
                  {siteConfig.location.address}
                </p>
                <p className="text-sm text-slate-400">{siteConfig.location.country}</p>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Phone
                </p>
                <a
                  href={siteConfig.contact.phoneHref}
                  className="mt-2 inline-block text-lg font-medium text-energy-300 transition hover:text-energy-400"
                >
                  {siteConfig.contact.phone}
                </a>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  Email
                </p>
                <a
                  href={siteConfig.contact.emailHref}
                  className="mt-2 inline-block text-lg font-medium text-energy-300 transition hover:text-energy-400"
                >
                  {siteConfig.contact.email}
                </a>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-2">
              {["Safe", "Reliable", "Compliant"].map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-slate-300"
                >
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
