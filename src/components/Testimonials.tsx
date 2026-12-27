import { testimonials } from '../content/site';

const featured = testimonials.filter((t) => t.featured);

/** Front-page testimonials: one sentence from each featured client, with a link to the full stories. */
export default function Testimonials() {
  return (
    <section id="testimonials" aria-labelledby="testimonials-title" className="on-dark section bg-navy-900 text-navy-200">
      <div className="container-x">
        <p className="eyebrow">Client stories</p>
        <h2 id="testimonials-title" className="h2">The work speaks.</h2>
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {featured.map((t) => (
            <li key={t.highlight}>
              <figure className="flex h-full flex-col rounded-xl border border-navy-700 bg-navy-800/60 p-7">
                <span className="font-display text-6xl leading-none text-flame-400" aria-hidden="true">“</span>
                <blockquote className="-mt-4 flex-1 text-lg text-white">{t.highlight}</blockquote>
                <figcaption className="mt-6 border-t border-navy-700 pt-4">
                  {t.name && <span className="block font-semibold text-white">{t.name}</span>}
                  <span className="block text-sm text-navy-200">{t.detail}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
        <a href="/testimonials/" className="btn-light mt-10">
          Read all {testimonials.length} client stories
        </a>
      </div>
    </section>
  );
}
