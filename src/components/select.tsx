"use client";

import { Select as Base } from "@base-ui/react/select";
import type { ComponentPropsWithRef, ReactNode } from "react";
import { Scope, type Tint } from "../scope.js";
import { useFormControl } from "../form-context.js";
import { part, type Painted } from "../shared.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type SelectProps<Value, Multiple extends boolean | undefined = false> = Base.Root.Props<
  Value,
  Multiple
> &
  Tint;

function Root<Value, Multiple extends boolean | undefined = false>({
  color,
  ...props
}: SelectProps<Value, Multiple>) {
  const control = useFormControl(props.disabled);
  return (
    <Scope color={color}>
      <Base.Root<Value, Multiple> key={control.revision} {...props} disabled={control.disabled} />
    </Scope>
  );
}

export type SelectTriggerProps = Painted<ComponentPropsWithRef<typeof Base.Trigger>> & {
  placeholder?: ReactNode;
};

function Trigger({ color, className, children, placeholder, ...props }: SelectTriggerProps) {
  return (
    <Base.Trigger
      className={part("cr cr-input cr-select", className)}
      data-crayon={useCrayon(color)}
      {...props}
    >
      {children ?? <Base.Value placeholder={placeholder} />}
      <Base.Icon className="cr-select-icon">
        <Icon name="chevron-down" />
      </Base.Icon>
    </Base.Trigger>
  );
}

export type SelectPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  width?: "anchor" | "content";
  positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
  container?: Base.Portal.Props["container"];
};

function Popup({
  color,
  className,
  container,
  positionerProps,
  width = "anchor",
  children,
  ...props
}: SelectPopupProps) {
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        <Base.Positioner
          className="cr-positioner"
          alignItemWithTrigger={false}
          sideOffset={6}
          align="start"
          {...positionerProps}
        >
          <Base.Popup
            className={part("cr cr-popup cr-listbox", className)}
            data-crayon={useCrayon(color)}
            data-width={width}
            {...props}
          >
            <Base.List className="cr-options">{children}</Base.List>
          </Base.Popup>
        </Base.Positioner>
      </Base.Portal>
    </Scope>
  );
}

function Item({ children, ...props }: ComponentPropsWithRef<typeof Base.Item>) {
  return (
    <Base.Item {...props}>
      <Base.ItemText>{children}</Base.ItemText>
      <Base.ItemIndicator keepMounted className="cr-selected">
        <Icon name="check" />
      </Base.ItemIndicator>
    </Base.Item>
  );
}

function GroupLabel(props: ComponentPropsWithRef<typeof Base.GroupLabel>) {
  return <Base.GroupLabel {...props} className={part("cr-group-label", props.className)} />;
}

export const Select = {
  Root,
  Trigger,
  Popup,
  Item,
  GroupLabel,
  Value: Base.Value,
  Group: Base.Group,
  Separator: Base.Separator,
};
