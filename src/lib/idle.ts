import { useEffect, useState } from "react";

/**
 * How long a task waits for the browser to be idle at most (`timeout`), and how long after the
 * load it waits in browsers without `requestIdleCallback` (`fallback`), in milliseconds.
 */
type IdleTiming = { readonly timeout: number; readonly fallback: number };

const defaultTiming: IdleTiming = { timeout: 5000, fallback: 1500 };

/**
 * Runs `task` once the page has loaded and the browser is idle, so nothing it loads competes
 * with the page's largest image or text. Returns a function that cancels it.
 */
export function afterLoadWhenIdle(
  task: () => void,
  { timeout, fallback }: IdleTiming = defaultTiming,
): () => void {
  let cancelIdle = (): void => undefined;
  const whenIdle = () => {
    if ("requestIdleCallback" in globalThis) {
      const handle = globalThis.requestIdleCallback(task, { timeout });
      cancelIdle = () => globalThis.cancelIdleCallback(handle);
    } else {
      const handle = globalThis.setTimeout(task, fallback);
      cancelIdle = () => globalThis.clearTimeout(handle);
    }
  };
  if (document.readyState === "complete") {
    whenIdle();
  } else {
    globalThis.addEventListener("load", whenIdle, { once: true });
  }
  return () => {
    globalThis.removeEventListener("load", whenIdle);
    cancelIdle();
  };
}

/**
 * Imports a module once the page has loaded and the browser is idle, or right away after
 * `request()`. For controls whose full version can wait: the page renders a plain stand-in and
 * swaps in the module's component when the control is first used, so its code stays out of the
 * first load.
 * `load` must be stable, e.g. defined at module level.
 */
export function useIdleImport<T>(load: () => Promise<T>): readonly [T | undefined, () => void] {
  const [loaded, setLoaded] = useState<{ readonly module: T }>();
  const [requested, setRequested] = useState(false);
  useEffect(() => {
    let current = true;
    const start = () => {
      load()
        .then((module) => current && setLoaded({ module }))
        .catch(() => undefined);
    };
    if (requested) {
      start();
      return () => {
        current = false;
      };
    }
    const cancel = afterLoadWhenIdle(start);
    return () => {
      current = false;
      cancel();
    };
  }, [load, requested]);
  return [loaded?.module, () => setRequested(true)] as const;
}
