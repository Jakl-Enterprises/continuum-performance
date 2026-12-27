import Header from '../components/Header';
import Footer from '../components/Footer';
import { testimonials } from '../content/site';

export default function App() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-flame-600 focus:px-3 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <section className="bg-mist pb-14 pt-36 sm:pb-20 sm:pt-44">
          <div className="container-x">
            <p className="eyebrow">Client stories</p>
            <h1 className="mt-3 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.9] text-navy-900 sm:text-6xl">
              In their own words.
            </h1>
            <p className="mt-5 max-w-2xl text-lg">
              What clients say about training with Kate: new moms, first-time lifters and marathon runners.
            </p>
          </div>
        </section>

        <section className="section !pt-14 sm:!pt-20">
          <ul className="container-x grid gap-8 lg:grid-cols-2">
            {testimonials.map((t) => (
              <li key={t.highlight}>
                <figure className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7 shadow-lg shadow-navy-900/5 sm:p-9">
                  <span className="font-display text-6xl leading-none text-flame-600" aria-hidden="true">“</span>
                  <blockquote className="-mt-4 flex-1 space-y-4 text-navy-900">
                    {t.quote.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </blockquote>
                  <figcaption className="mt-6 border-t border-slate-200 pt-4">
                    {t.name && <span className="block font-semibold text-navy-900">{t.name}</span>}
                    <span className="block text-sm font-medium text-flame-700">{t.detail}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        </section>

        <section className="on-dark bg-navy-900 py-16 text-navy-200 sm:py-20">
          <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="h2">Write your own story.</h2>
              <p className="mt-3 text-lg">Every client starts with a free assessment.</p>
            </div>
            <a href="/#contact" className="btn-primary shrink-0">
              Book a free assessment
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
