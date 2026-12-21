"use client";

import type { ReactNode } from "react";
import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import { useFormControl } from "../form-context.js";
import { Scope } from "../scope.js";
import { part } from "../shared.js";

export { DirectionProvider, type TextDirection } from "@base-ui/react/direction-provider";
export { useCrayon } from "../scope.js";

export const colors = [
  "yellow",
  "orange",
  "red",
  "pink",
  "purple",
  "blue",
  "teal",
  "green",
  "graphite",
] as const;
export type CrayonColor = (typeof colors)[number];

export type CrayonsProps = {
  color: CrayonColor;
  children: ReactNode;
};

/** Provides a color across React portals without adding a wrapper to the page. */
export function Crayons({ color, children }: CrayonsProps) {
  return <Scope color={color}>{children}</Scope>;
}

export type ColorPickerProps = Omit<RadioGroup.Props<CrayonColor>, "children" | "color"> & {
  /** Color choices in display order. */
  colors?: readonly CrayonColor[];
  /** Provide the label for each crayon, e.g. for a translated interface. */
  getLabel?: (color: CrayonColor) => string;
};

export function ColorPicker({
  className,
  colors: options = colors,
  getLabel = (color) => color[0]?.toUpperCase() + color.slice(1),
  "aria-label": label = "Crayon color",
  ...props
}: ColorPickerProps) {
  const control = useFormControl(props.disabled);
  return (
    <RadioGroup<CrayonColor>
      key={control.revision}
      aria-label={label}
      className={part("cr cr-picker", className)}
      {...props}
      disabled={control.disabled}
    >
      {options.map((color) => {
        const name = getLabel(color);
        return (
          <Radio.Root
            value={color}
            key={color}
            className="cr cr-crayon"
            data-crayon={color}
            aria-label={name}
            title={name}
          >
            <span aria-hidden="true" className="cr-wrapper" />
          </Radio.Root>
        );
      })}
    </RadioGroup>
  );
}
