/** A row of key numbers under a page title: label above, value below. */
export function KeyFacts({ facts }: { readonly facts: readonly (readonly [string, string])[] }) {
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-3 sm:flex sm:flex-wrap">
      {facts.map(([label, value]) => (
        <div className="flex flex-col" key={label}>
          <dt className="text-muted-foreground text-sm">{label}</dt>
          <dd className="text-lg font-semibold tabular-nums">{value}</dd>
        </div>
      ))}
    </dl>
  );
}
