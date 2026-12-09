import { MinusIcon } from "@phosphor-icons/react/dist/ssr/Minus";
import { PlusIcon } from "@phosphor-icons/react/dist/ssr/Plus";
import { type Dispatch, type SetStateAction, useId } from "react";
import { Button } from "#/components/ui/button.tsx";
import { Input } from "#/components/ui/input.tsx";
import { Label } from "#/components/ui/label.tsx";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "#/components/ui/select.tsx";
import { Textarea } from "#/components/ui/textarea.tsx";
import { m } from "#/paraglide/messages.js";
import type { BookingOption, BookingState } from "./booking-types.ts";

/** Inputs at phone size: 48 px tall and 16 px text, so iOS does not zoom in. */
const fieldClass = "h-12 bg-background text-base md:text-base";
const maxGroup = 30;

type Props = {
  readonly options: readonly BookingOption[];
  readonly state: BookingState;
  readonly setState: Dispatch<SetStateAction<BookingState>>;
};

/** The trip picker: a Base UI select when there is a choice, the trip's name when not. */
function TripField({ options, state, setState }: Props) {
  const id = useId();
  if (options.length < 2) {
    return <p className="font-medium">{options[0]?.label}</p>;
  }
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id}>{m.booking_trip()}</Label>
      <Select
        items={options.map((option) => ({ value: option.id, label: option.label }))}
        onValueChange={(value) => {
          if (typeof value === "string") {
            setState((s) => ({ ...s, option: value }));
          }
        }}
        value={state.option}
      >
        <SelectTrigger className={`${fieldClass} w-full data-[size=default]:h-12`} id={id}>
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem className="min-h-11" key={option.id} value={option.id}>
              {option.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

/** The inputs of the booking sheet. Everything but the trip and group size is optional. */
export function BookingFields({ options, state, setState }: Props) {
  const id = useId();
  const set = <K extends keyof BookingState>(key: K, value: BookingState[K]) =>
    setState((s) => ({ ...s, [key]: value }));
  const group = (value: number) => set("group", Math.min(maxGroup, Math.max(1, value)));
  return (
    <div className="flex flex-col gap-4">
      <TripField options={options} setState={setState} state={state} />
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-date`}>{m.booking_date()}</Label>
          <Input
            className={fieldClass}
            id={`${id}-date`}
            onChange={(event) => set("date", event.target.value)}
            type="date"
            value={state.date}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={`${id}-group`}>{m.booking_group()}</Label>
          <div className="flex gap-2">
            <Button
              aria-label={m.booking_group_less()}
              className="size-12 shrink-0 data-disabled:opacity-50"
              disabled={state.group <= 1}
              focusableWhenDisabled={true}
              onClick={() => group(state.group - 1)}
              variant="outline"
            >
              <MinusIcon aria-hidden="true" className="size-4" weight="bold" />
            </Button>
            <Input
              className={`${fieldClass} text-center tabular-nums`}
              id={`${id}-group`}
              inputMode="numeric"
              max={maxGroup}
              min={1}
              onChange={(event) => group(Number(event.target.value) || 1)}
              type="number"
              value={state.group}
            />
            <Button
              aria-label={m.booking_group_more()}
              className="size-12 shrink-0 data-disabled:opacity-50"
              disabled={state.group >= maxGroup}
              focusableWhenDisabled={true}
              onClick={() => group(state.group + 1)}
              variant="outline"
            >
              <PlusIcon aria-hidden="true" className="size-4" weight="bold" />
            </Button>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-name`}>{m.booking_name()}</Label>
        <Input
          autoComplete="name"
          className={fieldClass}
          id={`${id}-name`}
          onChange={(event) => set("name", event.target.value)}
          type="text"
          value={state.name}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={`${id}-note`}>{m.booking_note()}</Label>
        <Textarea
          className="bg-background min-h-24 text-base md:text-base"
          id={`${id}-note`}
          onChange={(event) => set("note", event.target.value)}
          value={state.note}
        />
      </div>
    </div>
  );
}
