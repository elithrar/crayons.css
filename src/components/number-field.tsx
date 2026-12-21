"use client";

import { NumberField as Base } from "@base-ui/react/number-field";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { part, type Painted } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type NumberFieldProps = Omit<
  Painted<ComponentPropsWithRef<typeof Base.Root>>,
  "children"
> & {
  inputProps?: ComponentPropsWithRef<typeof Base.Input>;
  decrementLabel?: string;
  incrementLabel?: string;
};

export function NumberField({
  color,
  className,
  inputProps,
  decrementLabel = "Decrease",
  incrementLabel = "Increase",
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: NumberFieldProps) {
  const control = useFormControl(props.disabled);
  return (
    <Base.Root
      key={control.revision}
      className={part("cr cr-number", className)}
      data-crayon={useCrayon(color)}
      {...props}
      disabled={control.disabled}
    >
      <Base.Group className="cr-number-group">
        <Base.Decrement className="cr cr-step" aria-label={decrementLabel}>
          <Icon name="minus" />
        </Base.Decrement>
        <Base.Input
          aria-label={label}
          aria-labelledby={labelledBy}
          aria-describedby={describedBy}
          {...inputProps}
          className={part("cr cr-input", inputProps?.className)}
        />
        <Base.Increment className="cr cr-step" aria-label={incrementLabel}>
          <Icon name="plus" />
        </Base.Increment>
      </Base.Group>
    </Base.Root>
  );
}
