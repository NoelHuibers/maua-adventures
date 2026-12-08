/** A value the page writes (scroll progress) and the 3D scene reads every frame. */
export type ProgressStore = {
  readonly get: () => number;
  readonly set: (value: number) => void;
  readonly subscribe: (listener: () => void) => () => void;
};

/** Makes a store that notifies its listeners when the value changes. */
export function createProgressStore(initial = 0): ProgressStore {
  let value = initial;
  const listeners = new Set<() => void>();
  return {
    get: () => value,
    set: (next) => {
      if (next !== value) {
        value = next;
        for (const listener of listeners) {
          listener();
        }
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
  };
}
