import { FAQS } from '../data/wulfData';

export default function FaqSection() {
  return (
    <section
      id="faq"
      className="w-full border-t border-light-outline-variant dark:border-dark-outline-variant bg-light-surface dark:bg-dark-surface py-3xl"
    >
      <div className="max-w-3xl mx-auto px-lg md:px-xl">
        <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface tracking-tight mb-xl">
          Frequently Asked Questions
        </h2>

        <div className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-b border-light-outline-variant dark:border-dark-outline-variant">
          {FAQS.map((faq) => (
            <details key={faq.question} className="group py-lg">
              <summary className="flex items-center justify-between gap-md cursor-pointer list-none select-none">
                <span className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface">
                  {faq.question}
                </span>
                <span
                  className="material-symbols-outlined text-body-lg text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0 transition-transform duration-state-change group-open:rotate-180"
                  aria-hidden="true"
                >
                  arrow_drop_down
                </span>
              </summary>
              <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant pt-md pr-xl max-w-prose">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        <div className="pt-xl flex justify-center">
          <a
            href="#rashguards"
            className="inline-flex items-center gap-xs font-label text-label-md font-bold text-light-on-surface dark:text-dark-on-surface uppercase tracking-widest border-b border-light-primary dark:border-dark-primary pb-xs hover:opacity-75 transition-opacity duration-state-change"
          >
            <span>View All FAQs</span>
            <span className="material-symbols-outlined text-body-md" aria-hidden="true">
              arrow_forward
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
