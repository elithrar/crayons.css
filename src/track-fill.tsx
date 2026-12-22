import { useDirection } from "@base-ui/react/direction-provider";
import type { ComponentPropsWithRef } from "react";
import { cx, type SketchProps } from "./shared.js";

// Five uneven up-and-down strokes advance 25 units and return to the same
// height. Offset the second pass so it works back into the gaps.
const strokes =
  "M-1 43" + "l6 -38 -2 40 7 -36 -1 32 5 -38 0 42 6 -36 -2 32 7 -36 -1 38 ".repeat(14);
// SVG dash percentages use the normalized viewBox diagonal, 250 in either
// orientation. Matching pathLength lets us reuse the thumb percentages as-is.
const passes = (
  <>
    <path d={strokes} pathLength={250} />
    <path d={strokes} pathLength={250} transform="translate(1.4 -1)" />
  </>
);

// Base UI has already resolved the interval, including inset and range thumbs.
// Give the artwork the whole track and use those same bounds as its crop.
export function TrackFill({
  className,
  style,
  sketchIn,
  ...props
}: ComponentPropsWithRef<"div"> & SketchProps) {
  // Some CSS builds rewrite :dir(rtl) to a list of languages. The provider
  // that drives the thumbs also works when language and direction differ.
  const direction = useDirection();
  // Indeterminate progress has no interval. Keep its moving swatch.
  if (style?.width == null) return <div {...props} className={className} style={style} />;
  const { width, height, bottom, insetInlineStart, ...base } = style;
  const vertical = bottom != null;
  const bounds = {
    ...base,
    "--cr-from": (vertical ? bottom : insetInlineStart) || "0%",
    "--cr-length": vertical ? height : width,
  };
  return (
    <div
      {...props}
      className={cx("cr-track-fill", className)}
      data-rtl={direction === "rtl" || undefined}
      data-sketch-in={sketchIn || undefined}
      style={bounds}
    >
      {sketchIn && (
        <svg
          className="cr-track-sketch"
          aria-hidden="true"
          fill="none"
          preserveAspectRatio="none"
          viewBox={vertical ? "0 0 50 350" : "0 0 350 50"}
        >
          {vertical ? <g transform="translate(0 350) rotate(-90)">{passes}</g> : passes}
        </svg>
      )}
    </div>
  );
}
