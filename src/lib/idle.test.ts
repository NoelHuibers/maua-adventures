// @vitest-environment happy-dom
import { describe, expect, it, vi } from "vitest";
import { afterLoadWhenIdle } from "./idle.ts";

describe("afterLoadWhenIdle", () => {
  function idleAfter(ms: number): void {
    vi.stubGlobal("requestIdleCallback", (callback: () => void) => setTimeout(callback, ms));
    vi.stubGlobal("cancelIdleCallback", (handle: number) => clearTimeout(handle));
  }

  it("waits for the load event, then for an idle moment", () => {
    vi.useFakeTimers();
    idleAfter(300);
    vi.spyOn(document, "readyState", "get").mockReturnValue("loading");
    const task = vi.fn();
    afterLoadWhenIdle(task);
    vi.advanceTimersByTime(5000);
    expect(task).not.toHaveBeenCalled();
    globalThis.dispatchEvent(new Event("load"));
    expect(task).not.toHaveBeenCalled();
    vi.advanceTimersByTime(300);
    expect(task).toHaveBeenCalledOnce();
    vi.useRealTimers();
  });

  it("can be cancelled before it runs", () => {
    vi.useFakeTimers();
    idleAfter(300);
    vi.spyOn(document, "readyState", "get").mockReturnValue("complete");
    const task = vi.fn();
    const cancel = afterLoadWhenIdle(task);
    cancel();
    vi.advanceTimersByTime(5000);
    expect(task).not.toHaveBeenCalled();
    vi.useRealTimers();
  });
});
