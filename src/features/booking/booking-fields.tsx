import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { type Dispatch, type SetStateAction, useId } from "react";
import { m } from "#/paraglide/messages.js";
import type { BookingOption, BookingState } from "./booking-types.ts";

const fieldClass =
  "bg-background min-h-12 w-full rounded-lg border border-input px-3 text-base focus-visible:focus-ring";
const labelClass = "text-sm font-medium";
const stepClass =
  "bg-secondary grid size-12 shrink-0 place-items-center rounded-lg border disabled:opacity-40";
const maxGroup = 30;

type Props = {
  readonly options: readonly BookingOption[];
  readonly state: BookingState;
  readonly setState: Dispatch<SetStateAction<BookingState>>;
};

/** The inputs of the booking sheet. Every field is optional except the trip and group size. */
export function BookingFields({ options, state, setState }: Props) {
  const id = useId();
  const set = <K extends keyof BookingState>(key: K, value: BookingState[K]) =>
    setState((s) => ({ ...s, [key]: value }));
  const group = (value: number) => set("group", Math.min(maxGroup, Math.max(1, value)));
  return (
    <div className="flex flex-col gap-4">
      {options.length > 1 ? (
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor={`${id}-trip`}>
            {m.booking_trip()}
          </label>
          <select
            className={fieldClass}
            id={`${id}-trip`}
            onChange={(event) => set("option", event.target.value)}
            value={state.option}
          >
            {options.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      ) : (
        <p className="font-medium">{options[0]?.label}</p>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor={`${id}-date`}>
            {m.booking_date()}
          </label>
          <input
            className={fieldClass}
            id={`${id}-date`}
            onChange={(event) => set("date", event.target.value)}
            type="date"
            value={state.date}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <label className={labelClass} htmlFor={`${id}-group`}>
            {m.booking_group()}
          </label>
          <div className="flex gap-2">
            <button
              aria-label={m.booking_group_less()}
              className={stepClass}
              disabled={state.group <= 1}
              onClick={() => group(state.group - 1)}
              type="button"
            >
              <MinusIcon aria-hidden="true" className="size-4" weight="bold" />
            </button>
            <input
              className={`${fieldClass} text-center tabular-nums`}
              id={`${id}-group`}
              inputMode="numeric"
              max={maxGroup}
              min={1}
              onChange={(event) => group(Number(event.target.value) || 1)}
              type="number"
              value={state.group}
            />
            <button
              aria-label={m.booking_group_more()}
              className={stepClass}
              disabled={state.group >= maxGroup}
              onClick={() => group(state.group + 1)}
              type="button"
            >
              <PlusIcon aria-hidden="true" className="size-4" weight="bold" />
            </button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor={`${id}-name`}>
          {m.booking_name()}
        </label>
        <input
          autoComplete="name"
          className={fieldClass}
          id={`${id}-name`}
          onChange={(event) => set("name", event.target.value)}
          type="text"
          value={state.name}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <label className={labelClass} htmlFor={`${id}-note`}>
          {m.booking_note()}
        </label>
        <textarea
          className={`${fieldClass} min-h-24 py-2`}
          id={`${id}-note`}
          onChange={(event) => set("note", event.target.value)}
          value={state.note}
        />
      </div>
    </div>
  );
}
