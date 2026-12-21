"use client";

import { Switch as Base } from "@base-ui/react/switch";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { part, type Painted } from "../shared.js";
import { useCrayon } from "./palette.js";

export type SwitchProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;

export function Switch({ children, color, className, ...props }: SwitchProps) {
  const control = useFormControl(props.disabled);
  return (
    <label className="cr cr-choice">
      <Base.Root
        key={control.revision}
        className={part("cr cr-switch", className)}
        data-crayon={useCrayon(color)}
        {...props}
        disabled={control.disabled}
      >
        <Base.Thumb className="cr-switch-thumb" />
      </Base.Root>
      {children}
    </label>
  );
}
