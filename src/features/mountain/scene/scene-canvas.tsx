import { createRoot, type ReconcilerRoot, type RenderProps } from "@react-three/fiber";
import { CatchBoundary } from "@tanstack/react-router";
import { type ReactNode, useEffect, useLayoutEffect, useState } from "react";
import { cn } from "#/lib/utils.ts";

type Size = { readonly width: number; readonly height: number; readonly top: 0; readonly left: 0 };

type Props = {
  /** The renderer, camera and loop settings of the root; its size follows the element. */
  readonly config: Omit<RenderProps<HTMLCanvasElement>, "size">;
  readonly className?: string;
  /** Called when the scene fails to render. */
  readonly onError: (error: unknown) => void;
  readonly children: ReactNode;
};

/** The size of `element`'s box, kept up to date. */
function useSize(element: HTMLElement | null): Size | undefined {
  const [size, setSize] = useState<Size>();
  useEffect(() => {
    if (element === null) {
      return;
    }
    const observer = new ResizeObserver(() => {
      setSize({ width: element.clientWidth, height: element.clientHeight, top: 0, left: 0 });
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [element]);
  return size;
}

/**
 * A React Three Fiber root on a canvas that fills its box. R3F's own `<Canvas>` registers all of
 * three.js for its JSX elements (`extend(THREE)`), which keeps the whole library in the scene's
 * chunk. The mountain draws only `<primitive>` objects built in code, so it needs no registry
 * and the chunk carries only the parts of three.js it uses.
 */
export function SceneCanvas({ config, className, onError, children }: Props) {
  const [box, setBox] = useState<HTMLDivElement | null>(null);
  const [canvas, setCanvas] = useState<HTMLCanvasElement | null>(null);
  const [root, setRoot] = useState<ReconcilerRoot<HTMLCanvasElement>>();
  const size = useSize(box);

  useEffect(() => {
    if (canvas === null) {
      return;
    }
    const created = createRoot(canvas);
    setRoot(created);
    return () => created.unmount();
  }, [canvas]);

  useLayoutEffect(() => {
    if (root === undefined || size === undefined || size.width === 0 || size.height === 0) {
      return;
    }
    root
      .configure({ ...config, size })
      .then(() =>
        root.render(
          <CatchBoundary errorComponent={() => null} getResetKey={() => 0} onCatch={onError}>
            {children}
          </CatchBoundary>,
        ),
      )
      .catch(onError);
  });

  return (
    <div className={cn("relative size-full overflow-hidden", className)} ref={setBox}>
      <canvas className="block" ref={setCanvas} />
    </div>
  );
}
