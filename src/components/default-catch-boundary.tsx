import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";
import { m } from "#/paraglide/messages.js";

/** Shown when a page throws: a short message and a way to try again. */
export function DefaultCatchBoundary({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-16" role="alert">
      <h1 className="text-3xl font-semibold">{m.error_title()}</h1>
      <p className="text-muted-foreground">{m.error_body()}</p>
      <button
        className="border-border bg-card hover:bg-secondary min-h-11 rounded-lg border px-4"
        onClick={() => {
          reset();
          void router.invalidate();
        }}
        type="button"
      >
        {m.error_retry()}
      </button>
    </section>
  );
}
