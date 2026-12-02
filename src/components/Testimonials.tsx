import { business } from "@/config/business";
import { Counter } from "./Counter";
import { SetupNote } from "./SetupNote";

export function Testimonials({ showSetup }: { showSetup: boolean }) {
  const { testimonials, caseStudies, stats, credentials, awards, googleBusinessUrl } = business;
  const hasContent = testimonials.length + caseStudies.length + stats.length + credentials.length + awards.length > 0;
  if (!hasContent && !showSetup) return null;
  const [lead, ...rest] = testimonials;

  return (
    <section id="trust" aria-labelledby="trust-title" className="gutter relative bg-bg py-28 md:py-40">
      <h2 id="trust-title" className="display max-w-[16ch] text-[clamp(2.25rem,4.6vw,4.6rem)]">What people say after working with us</h2>
      {!hasContent && (
        <div className="mt-10"><SetupNote show={showSetup}>Add genuine reviews, verified statistics, certifications and case studies in src/config/business.ts. Nothing here is generated.</SetupNote></div>
      )}
      {lead && (
        <figure className="mt-16 max-w-[56rem]">
          <blockquote className="display text-[clamp(1.75rem,3.4vw,3.25rem)] leading-[1.14]">{lead.quote}</blockquote>
          <figcaption className="mt-6 text-muted">{lead.author}, {lead.url ? <a className="underline" href={lead.url} rel="noopener noreferrer" target="_blank">{lead.source}</a> : lead.source}</figcaption>
        </figure>
      )}
      {rest.length > 0 && (
        <ul className="mt-16 grid gap-10 md:grid-cols-2">
          {rest.map((t) => (
            <li key={t.quote}>
              <blockquote className="text-lg leading-relaxed">{t.quote}</blockquote>
              <p className="mt-3 text-sm text-muted">{t.author}, {t.source}</p>
            </li>
          ))}
        </ul>
      )}
      {stats.length > 0 && (
        <dl className="mt-20 flex flex-wrap gap-x-16 gap-y-8">
          {stats.map((s) => (
            <div key={s.label}><dd className="display text-6xl"><Counter value={s.value} suffix={s.suffix} /></dd><dt className="mt-2 text-muted">{s.label}</dt></div>
          ))}
        </dl>
      )}
      {caseStudies.length > 0 && (
        <ul className="mt-20 grid gap-10 md:grid-cols-2">
          {caseStudies.map((c) => (
            <li key={c.title}><h3 className="display text-3xl">{c.title}</h3><p className="mt-3 leading-relaxed text-muted">{c.summary}</p>{c.outcome && <p className="mt-2 font-semibold">{c.outcome}</p>}</li>
          ))}
        </ul>
      )}
      {[...credentials, ...awards].length > 0 && (
        <ul className="mt-16 flex flex-wrap gap-2">{[...credentials, ...awards].map((c) => <li key={c} className="rounded-full bg-ink/6 px-4 py-2 text-sm">{c}</li>)}</ul>
      )}
      {googleBusinessUrl && <a href={googleBusinessUrl} target="_blank" rel="noopener noreferrer" className="mt-10 inline-block font-semibold underline underline-offset-4">Read our Google reviews</a>}
    </section>
  );
}
