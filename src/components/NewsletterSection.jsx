import { useState } from 'react';

export default function NewsletterSection({ onSubscribe }) {
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setEmail('');
    onSubscribe();
  };

  return (
    <section
      id="newsletter"
      className="w-full bg-light-surface-container-low dark:bg-dark-surface-container-low border-t border-light-outline-variant dark:border-dark-outline-variant py-2xl"
    >
      <div className="max-w-7xl mx-auto px-lg md:px-xl flex flex-col md:flex-row md:items-center justify-between gap-xl">
        <div className="flex flex-col gap-xs max-w-xl">
          <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant uppercase tracking-widest">
            03 · Dispatch
          </span>
          <h2 className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface uppercase tracking-tight">
            Join The Pack.
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Early access to limited seasonal drops, restocks, and competitor kits. No spam.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="w-full md:w-auto md:min-w-[420px] flex flex-col sm:flex-row items-stretch gap-sm sm:gap-0"
        >
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="athlete@wulfbjj.com"
            aria-label="Email address for newsletter"
            className="flex-1 bg-light-surface dark:bg-dark-surface-container text-light-on-surface dark:text-dark-on-surface placeholder-light-on-surface-variant dark:placeholder-dark-on-surface-variant border border-light-outline dark:border-dark-outline px-md py-md font-body text-body-md rounded-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center bg-light-primary dark:bg-dark-primary text-light-on-primary dark:text-dark-on-primary px-xl py-md rounded-none uppercase tracking-wider transition-colors duration-state-change ease-state-change hover:bg-light-primary-container dark:hover:bg-dark-secondary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary dark:focus-visible:outline-dark-primary"
          >
            <span className="font-label text-label-lg font-bold">Subscribe</span>
          </button>
        </form>
      </div>
    </section>
  );
}
