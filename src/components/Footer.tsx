import { Logo } from "@/components/Logo";
import { footerQuote, siteConfig } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="section-container py-12">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div className="max-w-xl">
            <div>
              <Logo
                size="footer"
                className="rounded-lg bg-white px-3 py-2 shadow-md shadow-black/20"
              />
              <p className="mt-3 text-sm text-slate-400">{siteConfig.location.address}</p>
            </div>
            <p className="mt-5 text-sm italic leading-relaxed text-slate-400">
              &ldquo;{footerQuote}&rdquo;
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Contact
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>
                  <a href={siteConfig.contact.phoneHref} className="hover:text-energy-300">
                    {siteConfig.contact.phone}
                  </a>
                </li>
                <li>
                  <a href={siteConfig.contact.emailHref} className="hover:text-energy-300">
                    {siteConfig.contact.email}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Quick Links
              </p>
              <ul className="mt-3 space-y-2 text-sm text-slate-300">
                <li>
                  <a href="#about" className="hover:text-energy-300">
                    About
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-energy-300">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#fleet" className="hover:text-energy-300">
                    Fleet
                  </a>
                </li>
                <li>
                  <a href="#products" className="hover:text-energy-300">
                    Products
                  </a>
                </li>
                <li>
                  <a href="#contact" className="hover:text-energy-300">
                    Contact
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-white/10 pt-6 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {siteConfig.legalName}. All rights reserved.</p>
          <p>Petroleum Importation · Trading · Logistics</p>
        </div>
      </div>
    </footer>
  );
}
