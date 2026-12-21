"use client";

import { Menu as Base } from "@base-ui/react/menu";
import { Separator } from "@base-ui/react/separator";
import type { ComponentPropsWithRef, Ref } from "react";
import { Scope, type Tint } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { Button } from "./button.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type MenuProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;

function Root<Payload = unknown>({ color, ...props }: MenuProps<Payload>) {
  return (
    <Scope color={color}>
      <Base.Root<Payload> {...props} />
    </Scope>
  );
}

function Trigger<Payload = unknown>({
  render,
  children,
  ...props
}: Base.Trigger.Props<Payload> & { ref?: Ref<HTMLElement> }) {
  return (
    <Base.Trigger<Payload> render={render ?? <Button variant="outline" />} {...props}>
      {render ? (
        children
      ) : (
        <>
          {children}
          <Icon name="chevron-down" />
        </>
      )}
    </Base.Trigger>
  );
}

export type MenuPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
  container?: Base.Portal.Props["container"];
};

function Popup({ color, className, container, positionerProps, ...props }: MenuPopupProps) {
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        <Base.Positioner
          className="cr-positioner"
          sideOffset={7}
          align="start"
          {...positionerProps}
        >
          <Base.Popup
            className={part("cr cr-popup cr-menu", className)}
            data-crayon={useCrayon(color)}
            {...props}
          />
        </Base.Positioner>
      </Base.Portal>
    </Scope>
  );
}

function CheckboxItem({ children, ...props }: ComponentPropsWithRef<typeof Base.CheckboxItem>) {
  return (
    <Base.CheckboxItem closeOnClick={false} {...props}>
      {children}
      <Base.CheckboxItemIndicator keepMounted className="cr-selected">
        <Icon name="check" />
      </Base.CheckboxItemIndicator>
    </Base.CheckboxItem>
  );
}

function RadioItem({ children, ...props }: ComponentPropsWithRef<typeof Base.RadioItem>) {
  return (
    <Base.RadioItem {...props}>
      {children}
      <Base.RadioItemIndicator keepMounted className="cr-selected">
        <Icon name="check" />
      </Base.RadioItemIndicator>
    </Base.RadioItem>
  );
}

function SubmenuTrigger({ children, ...props }: ComponentPropsWithRef<typeof Base.SubmenuTrigger>) {
  return (
    <Base.SubmenuTrigger {...props}>
      {children}
      <Icon name="chevron-right" className="cr-submenu-chevron" />
    </Base.SubmenuTrigger>
  );
}

function GroupLabel(props: ComponentPropsWithRef<typeof Base.GroupLabel>) {
  return <Base.GroupLabel {...props} className={part("cr-group-label", props.className)} />;
}

export const Menu = {
  Root,
  Trigger,
  Popup,
  CheckboxItem,
  RadioItem,
  SubmenuTrigger,
  GroupLabel,
  Item: Base.Item,
  LinkItem: Base.LinkItem,
  Group: Base.Group,
  Separator,
  RadioGroup: Base.RadioGroup,
  SubmenuRoot: Base.SubmenuRoot,
};
