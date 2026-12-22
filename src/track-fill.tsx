import { useDirection } from "@base-ui/react/direction-provider";
import type { ComponentPropsWithRef } from "react";
import { cx, type SketchProps } from "./shared.js";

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
    />
  );
}
