"use client";

import { forwardRef, ReactNode, useEffect, useRef, useState } from "react";

/**
 * Shows a card authored at its real pixel size (e.g. 1080x1350) scaled down to fit the
 * available width and ~75% of the viewport height. The scale transform is on an ancestor of
 * the exported node, never on the node itself, so it is not baked into the PNG.
 */
export const FixedCanvas = forwardRef<
  HTMLDivElement,
  Readonly<{
    width: number;
    height: number;
    dir?: "ltr" | "rtl";
    children: ReactNode;
  }>
>(function FixedCanvas({ width, height, dir = "ltr", children }, cardRef) {
  const wrap = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const fit = () =>
      setScale(
        Math.min(
          1,
          el.clientWidth / width,
          (window.innerHeight * 0.75) / height,
        ),
      );
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    window.addEventListener("resize", fit);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", fit);
    };
  }, [width, height]);

  return (
    <div ref={wrap} className="w-full">
      <div
        className="relative mx-auto overflow-hidden rounded-xl bg-gray-200 shadow"
        style={{ width: width * scale, height: height * scale }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width,
            height,
            transform: `scale(${scale})`,
            transformOrigin: "0 0",
          }}
        >
          <div
            ref={cardRef}
            dir={dir}
            style={{ width, height }}
            className="overflow-hidden"
          >
            {children}
          </div>
        </div>
      </div>
    </div>
  );
});
