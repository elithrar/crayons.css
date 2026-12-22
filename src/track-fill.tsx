import { useDirection } from "@base-ui/react/direction-provider";
import type { ComponentPropsWithRef } from "react";
import { cx, type SketchProps } from "./shared.js";

// The path is the finished drawing. Each run advances 175 units and returns
// to its starting height, with a little variation in the slant and spacing.
const zigzag =
  "M-1 43" +
  (
    "l5 -40 -1 42 8 -38 -3 39 8 -42 -2 41 7 -42 -3 43 6 -41 1 36 " +
    "4 -33 1 36 4 -35 -1 34 7 -40 0 41 4 -39 1 37 6 -34 -1 36 " +
    "6 -38 -3 38 8 -41 -3 42 6 -40 1 36 4 -33 -1 30 8 -32 -1 38 " +
    "6 -39 -3 40 7 -39 -2 39 7 -37 -2 34 8 -35 -1 36 6 -40 -3 39 " +
    "7 -39 -2 38 7 -31 -2 32 7 -38 -1 34 6 -33 0 34 5 -35 -2 38 " +
    "8 -33 -2 35 7 -37 -2 37 6 -40 0 36 5 -36 0 42 6 -36 -3 35 " +
    "6 -38 -1 36 7 -36 0 34 4 -37 0 40 5 -37 1 32 4 -33 0 37 "
  ).repeat(2);

// SVG dash percentages use the normalized viewBox diagonal, 250 in either
// orientation. Matching pathLength lets us reuse the thumb percentages as-is.
const stroke = <path d={zigzag} pathLength={250} />;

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
  const { width, height, bottom, insetInlineStart, ...base } = style ?? {};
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
      data-sketch-in={(sketchIn && width != null) || undefined}
      style={bounds}
    >
      <svg
        className="cr-track-sketch"
        aria-hidden="true"
        fill="none"
        preserveAspectRatio="none"
        viewBox={vertical ? "0 0 50 350" : "0 0 350 50"}
      >
        {vertical ? <g transform="translate(0 350) rotate(-90)">{stroke}</g> : stroke}
      </svg>
    </div>
  );
}
