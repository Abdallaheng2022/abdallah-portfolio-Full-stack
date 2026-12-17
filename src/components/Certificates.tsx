import { CERTIFICATES } from "../data";
import Section from "./Section";

export default function Certificates() {
  return (
    <Section
      id="certificates"
      title="Certificates and awards"
      intro="Click a certificate to open the original PDF."
    >
      <ul className="grid gap-8 md:grid-cols-2">
        {CERTIFICATES.map((c) => (
          <li
            key={c.file}
            className={`flex flex-col overflow-hidden rounded-xl border bg-surface ${
              c.highlight ? "border-amber-500/60" : "border-line"
            }`}
          >
            <a href={c.file} target="_blank" rel="noreferrer" className="block border-b border-line">
              <img
                src={c.image}
                alt={`${c.kind}: ${c.title}, issued by ${c.issuer}`}
                width={1287}
                height={910}
                loading="lazy"
                className="aspect-[1.414] w-full object-cover transition-opacity hover:opacity-90"
              />
            </a>
            <div className="flex flex-1 flex-col p-5">
              <p
                className={`text-xs font-semibold uppercase tracking-wide ${
                  c.highlight ? "text-amber-700 dark:text-amber-300" : "text-cobalt"
                }`}
              >
                {c.highlight && <span aria-hidden="true">🏆 </span>}
                {c.kind}
              </p>
              <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-ink">{c.title}</h3>
              <p className="mt-1 text-sm text-muted">
                {c.issuer}, Istanbul · {c.date}
              </p>
              <p className="mt-3 text-sm text-muted">{c.detail}</p>
              {c.serial && <p className="mt-2 text-xs text-muted">Serial No. {c.serial}</p>}
              <div className="mt-auto pt-4">
                <a href={c.file} target="_blank" rel="noreferrer" className="link text-sm">
                  View certificate (PDF)
                </a>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
