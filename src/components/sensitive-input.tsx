"use client";

import { PasswordFieldPreview as Base } from "@base-ui/react/password-field";
import type { ComponentPropsWithRef } from "react";
import { useFormControl } from "../form-context.js";
import { useCrayon } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { Button } from "./button.js";

export type SensitiveInputProps = Omit<
  Painted<ComponentPropsWithRef<typeof Base.Input>>,
  "children"
> &
  Pick<Base.Root.Props, "disabled" | "revealed" | "defaultRevealed" | "onRevealedChange"> & {
    showLabel?: string;
    hideLabel?: string;
  };

/** Keeps the native input mounted when changing visibility. */
export function SensitiveInput({
  color,
  id,
  disabled,
  className,
  revealed,
  defaultRevealed,
  onRevealedChange,
  showLabel = "Show",
  hideLabel = "Hide",
  ...props
}: SensitiveInputProps) {
  const control = useFormControl(disabled);
  const crayon = useCrayon(color);
  return (
    <Base.Root
      key={control.revision}
      id={id}
      disabled={control.disabled}
      revealed={revealed}
      defaultRevealed={defaultRevealed}
      onRevealedChange={onRevealedChange}
    >
      <Base.Group className="cr cr-input cr-input-group cr-sensitive" data-crayon={crayon}>
        <Base.Input className={part("cr cr-input", className)} data-crayon={crayon} {...props} />
        {/* Keep both visible commands in the name. aria-pressed announces the state. */}
        <Base.Toggle
          aria-label={showLabel === hideLabel ? showLabel : showLabel + " / " + hideLabel}
          render={(button, state) => (
            <Button {...button} size="sm" variant="ghost" color={crayon}>
              {state.revealed ? hideLabel : showLabel}
            </Button>
          )}
        />
      </Base.Group>
    </Base.Root>
  );
}
