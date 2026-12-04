import { ArrowUp, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { img, project } from "../data/site";
import { links } from "./Navbar";
import { enquire, scrollToId } from "./ui";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-12 sm:px-6 md:flex-row md:items-center">
          <h2 className="font-display text-4xl leading-tight sm:text-5xl">
            Your <em className="text-gold-grad">Signature</em> home is waiting.
          </h2>
          <button
            onClick={() => enquire()}
            className="shrink-0 rounded-full bg-gold-grad px-7 py-4 font-semibold text-ink"
          >
            Schedule a site visit
          </button>
        </div>
      </div>

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1.3fr]">
        <div>
          <img
            src={img("logo-signature.webp")}
            alt="Sri Nandana Signature"
            className="h-16 w-auto"
          />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            {project.summary}.
          </p>
          <div className="mt-7 inline-flex items-center gap-4 rounded-2xl bg-cream px-4 py-3">
            <span className="text-[10px] uppercase tracking-[0.2em] text-ink/50">
              Project by
            </span>
            <img
              src={img("logo-infra.png")}
              alt="Sri Nandana Infra – Crafting quality homes"
              className="h-16 w-auto"
            />
          </div>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Explore
          </p>
          <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-2.5 text-sm text-white/70">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  onClick={() => scrollToId(l.id)}
                  className="transition hover:text-gold-light"
                >
                  {l.label}
                </button>
              </li>
            ))}
            <li>
              <a
                href={project.brochure}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-gold-light"
              >
                E-brochure
              </a>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-[11px] uppercase tracking-[0.3em] text-gold">
            Visit & contact
          </p>
          <ul className="mt-5 space-y-4 text-sm text-white/75">
            <li className="flex gap-3">
              <MapPin size={18} className="mt-0.5 shrink-0 text-gold" />
              {project.address}
            </li>
            <li>
              <a
                href={project.phoneHref}
                className="flex items-center gap-3 hover:text-gold-light"
              >
                <Phone size={18} className="text-gold" />
                {project.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${project.email}`}
                className="flex items-center gap-3 hover:text-gold-light"
              >
                <Mail size={18} className="text-gold" />
                {project.email}
              </a>
            </li>
            <li className="flex gap-3">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-gold" />
              <span>RERA No: {project.rera}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6">
          <div className="mt-4 flex flex-col items-start justify-between gap-3 text-xs text-white/45 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Sri Nandana Infra. All rights
              reserved.
            </p>
            <button
              onClick={() => scrollToId("home")}
              className="inline-flex items-center gap-2 hover:text-gold-light"
            >
              Back to top <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
