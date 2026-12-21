"use client";

import { Combobox as Base } from "@base-ui/react/combobox";
import type { ComponentPropsWithRef } from "react";
import { Scope, useCrayon } from "./scope.js";
import { part, type Painted } from "./shared.js";

// Base UI shares the popup, list and empty state between the two input types.
export type OptionsPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  width?: "anchor" | "content";
  positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
  container?: Base.Portal.Props["container"];
};

export function Popup({
  color,
  className,
  container,
  positionerProps,
  width = "anchor",
  ...props
}: OptionsPopupProps) {
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        <Base.Positioner
          className="cr-positioner"
          sideOffset={6}
          align="start"
          {...positionerProps}
        >
          <Base.Popup
            className={part("cr cr-popup cr-listbox", className)}
            data-crayon={useCrayon(color)}
            data-width={width}
            {...props}
          />
        </Base.Positioner>
      </Base.Portal>
    </Scope>
  );
}

export function List(props: ComponentPropsWithRef<typeof Base.List>) {
  return <Base.List {...props} className={part("cr-options", props.className)} />;
}

export function Empty(props: ComponentPropsWithRef<typeof Base.Empty>) {
  return <Base.Empty {...props} className={part("cr-options-empty", props.className)} />;
}
