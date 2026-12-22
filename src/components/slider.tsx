"use client";

import { Slider as Base } from "@base-ui/react/slider";
import type { ReactNode, Ref } from "react";
import { useFormControl } from "../form-context.js";
import { part, type Painted, type SketchProps } from "../shared.js";
import { TrackFill } from "../track-fill.js";
import { useCrayon } from "./palette.js";

type SliderValue = number | readonly number[];
export type SliderProps<Value extends SliderValue = number> = Omit<
  Painted<Base.Root.Props<Value>>,
  "children"
> &
  SketchProps & {
    label?: ReactNode;
    showValue?: boolean;
    /** One name per handle when controlling a range. */
    thumbLabels?: readonly string[];
    getAriaValueText?: Base.Thumb.Props["getAriaValueText"];
    ref?: Ref<HTMLDivElement>;
  };

// Default each thumb's tabIndex to zero so WebKit includes it in keyboard navigation.
export function Slider<Value extends SliderValue = number>({
  className,
  color,
  label,
  showValue,
  sketchIn,
  thumbLabels,
  getAriaValueText,
  tabIndex = 0,
  "aria-label": name,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: SliderProps<Value>) {
  const values = props.value ?? props.defaultValue;
  const thumbCount = Array.isArray(values) ? values.length : 1;
  const control = useFormControl(props.disabled);
  return (
    <Base.Root<Value>
      key={control.revision}
      className={part("cr cr-slider", className)}
      data-crayon={useCrayon(color)}
      {...props}
      disabled={control.disabled}
    >
      {(label != null || showValue) && (
        <div className="cr-slider-meta">
          {label != null && <Base.Label className="cr-label">{label}</Base.Label>}
          {showValue && <Base.Value className="cr-slider-value" />}
        </div>
      )}
      <Base.Control className="cr-slider-control">
        <Base.Track className="cr-slider-track">
          <Base.Indicator className="cr-slider-fill" render={<TrackFill sketchIn={sketchIn} />} />
          {Array.from({ length: thumbCount }, (_, index) => (
            <Base.Thumb
              key={index}
              index={index}
              className="cr cr-disc cr-slider-thumb"
              tabIndex={tabIndex}
              aria-label={thumbLabels?.[index] ?? name}
              aria-labelledby={thumbLabels?.[index] ? undefined : labelledBy}
              aria-describedby={describedBy}
              getAriaValueText={getAriaValueText}
            />
          ))}
        </Base.Track>
      </Base.Control>
    </Base.Root>
  );
}
