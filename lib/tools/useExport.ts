"use client";

import { getFontEmbedCSS, toPng } from "html-to-image";
import { RefObject, useCallback, useRef, useState } from "react";

import { track } from "@/lib/analytics";

const isSafari = () =>
  typeof navigator !== "undefined" &&
  /^((?!chrome|android|crios|fxios).)*safari/i.test(navigator.userAgent);

/**
 * Exports the referenced node as a 1:1 PNG. Cards are authored at their final
 * pixel size (1080 wide), so pixelRatio stays 1: no iOS canvas-size limit issues.
 */
export function useExport(
  ref: RefObject<HTMLElement | null>,
  filename: string,
  trackTool = filename,
) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fontCss = useRef<string | undefined>(undefined);

  const render = useCallback(async () => {
    const node = ref.current;
    if (!node) throw new Error("Nothing to export");
    await document.fonts.ready;
    fontCss.current ??= await getFontEmbedCSS(node);
    const opts = { pixelRatio: 1, fontEmbedCSS: fontCss.current };
    // ponytail: Safari/WebKit often returns a blank first render; warm up once. Upgrade html-to-image for stabilizationAttempts if this proves flaky.
    if (isSafari()) await toPng(node, opts);
    const dataUrl = await toPng(node, opts);
    return (await fetch(dataUrl)).blob();
  }, [ref]);

  const run = useCallback(
    async (after: (blob: Blob) => Promise<void> | void) => {
      setBusy(true);
      setError(null);
      try {
        await after(await render());
      } catch (e) {
        if ((e as Error).name !== "AbortError")
          setError("Export failed. Try again.");
      } finally {
        setBusy(false);
      }
    },
    [render],
  );

  const download = useCallback(
    () =>
      run((blob) => {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${filename}.png`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        track("tool_export_png", { tool: trackTool });
      }),
    [run, filename, trackTool],
  );

  /** Native share sheet (WhatsApp on phones); falls back to a download. */
  const share = useCallback(
    () =>
      run(async (blob) => {
        const file = new File([blob], `${filename}.png`, { type: "image/png" });
        if (navigator.canShare?.({ files: [file] }))
          await navigator.share({ files: [file] });
        else {
          const a = document.createElement("a");
          a.href = URL.createObjectURL(blob);
          a.download = file.name;
          a.click();
        }
        track("tool_share_png", { tool: trackTool });
      }),
    [run, filename, trackTool],
  );

  return { busy, error, download, share };
}
