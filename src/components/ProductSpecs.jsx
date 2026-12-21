export default function ProductSpecs({ specs, title = 'Technical Specifications' }) {
  if (!specs || specs.length === 0) return null;

  return (
    <div className="border-t border-light-outline-variant dark:border-dark-outline-variant pt-lg flex flex-col gap-md">
      <h2 className="font-label text-label-md uppercase tracking-widest text-light-on-surface-variant dark:text-dark-on-surface-variant">
        {title}
      </h2>
      <dl className="divide-y divide-light-outline-variant dark:divide-dark-outline-variant border-y border-light-outline-variant dark:border-dark-outline-variant">
        {specs.map((spec) => (
          <div
            key={spec.label}
            className="py-sm flex flex-col sm:flex-row sm:items-center sm:justify-between gap-xs"
          >
            <dt className="font-mono text-mono-sm uppercase tracking-wider text-light-on-surface-variant dark:text-dark-on-surface-variant">
              {spec.label}
            </dt>
            <dd className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface sm:text-right">
              {spec.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
