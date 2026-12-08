import { type ErrorComponentProps, useRouter } from "@tanstack/react-router";
import { Button } from "#/components/ui/button.tsx";
import { m } from "#/paraglide/messages.js";

/** Shown when a page throws: a short message and a way to try again. */
export function DefaultCatchBoundary({ reset }: ErrorComponentProps) {
  const router = useRouter();
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-start gap-4 px-4 py-16" role="alert">
      <h1 className="text-3xl font-semibold">{m.error_title()}</h1>
      <p className="text-muted-foreground">{m.error_body()}</p>
      <Button
        className="h-11 px-4"
        onClick={() => {
          reset();
          void router.invalidate();
        }}
        variant="outline"
      >
        {m.error_retry()}
      </Button>
    </section>
  );
}
