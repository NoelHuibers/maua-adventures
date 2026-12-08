import { CheckIcon } from "@phosphor-icons/react/dist/ssr/Check";
import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { m } from "#/paraglide/messages.js";

function List({
  items,
  included,
}: {
  readonly items: readonly string[];
  readonly included: boolean;
}) {
  const Icon = included ? CheckIcon : MinusIcon;
  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => (
        <li className="flex gap-2" key={item}>
          <Icon
            aria-hidden="true"
            className={`mt-1 size-4 shrink-0 ${included ? "text-primary" : "text-muted-foreground"}`}
            weight="bold"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** What the price covers and what it does not, side by side from tablet width. */
export function IncludeLists({
  inclusions,
  exclusions,
}: {
  readonly inclusions: readonly string[];
  readonly exclusions: readonly string[];
}) {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {inclusions.length === 0 ? null : (
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold">{m.included_heading()}</h3>
          <List included={true} items={inclusions} />
        </div>
      )}
      {exclusions.length === 0 ? null : (
        <div className="flex flex-col gap-3">
          <h3 className="text-lg font-semibold">{m.excluded_heading()}</h3>
          <List included={false} items={exclusions} />
        </div>
      )}
    </div>
  );
}
