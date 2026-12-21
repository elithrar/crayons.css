"use client";

import { Popover as Base } from "@base-ui/react/popover";
import type { ComponentPropsWithRef, ReactNode, Ref } from "react";
import { Scope, type Tint } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { Button, IconButton } from "./button.js";
import { useCrayon } from "./palette.js";

export type PopoverProps<Payload = unknown> = Base.Root.Props<Payload> & Tint;
function Root<Payload = unknown>({ color, ...props }: PopoverProps<Payload>) {
  return (
    <Scope color={color}>
      <Base.Root<Payload> {...props} />
    </Scope>
  );
}

function Trigger<Payload = unknown>({
  render = <Button variant="outline" />,
  ...props
}: Base.Trigger.Props<Payload> & { ref?: Ref<HTMLElement> }) {
  return <Base.Trigger<Payload> render={render} {...props} />;
}

export type PopoverPopupProps = Painted<ComponentPropsWithRef<typeof Base.Popup>> & {
  positionerProps?: Omit<Base.Positioner.Props, "children" | "className">;
  container?: Base.Portal.Props["container"];
};

function Popup({ color, className, container, positionerProps, ...props }: PopoverPopupProps) {
  return (
    <Scope color={color}>
      <Base.Portal container={container}>
        <Base.Positioner className="cr-positioner" sideOffset={9} {...positionerProps}>
          <Base.Popup
            className={part("cr cr-popup cr-popover", className)}
            data-crayon={useCrayon(color)}
            {...props}
          />
        </Base.Positioner>
      </Base.Portal>
    </Scope>
  );
}

function Title(props: ComponentPropsWithRef<typeof Base.Title>) {
  return <Base.Title {...props} className={part("cr-popup-title", props.className)} />;
}
function Description(props: ComponentPropsWithRef<typeof Base.Description>) {
  return <Base.Description {...props} className={part("cr-popup-description", props.className)} />;
}
function Close({
  render = <Button variant="outline" />,
  ...props
}: ComponentPropsWithRef<typeof Base.Close>) {
  return <Base.Close render={render} {...props} />;
}

export const Popover = { Root, Trigger, Popup, Title, Description, Close };

export type HelpProps = Tint & {
  /** An accessible name for the question-mark button. */
  label: string;
  title?: ReactNode;
  children: ReactNode;
  side?: Base.Positioner.Props["side"];
  closeLabel?: string;
};

/** A click- and keyboard-operated help note for touch and pointer users. */
export function Help({
  color,
  label,
  title,
  children,
  side = "top",
  closeLabel = "Close help",
}: HelpProps) {
  return (
    <Root color={color}>
      <Trigger render={<IconButton icon="help" aria-label={label} />} />
      <Popup className="cr-help" positionerProps={{ side }}>
        <Title>{title ?? label}</Title>
        <Description>{children}</Description>
        <Close
          render={
            <IconButton
              className="cr-popover-close"
              icon="close"
              size="sm"
              aria-label={closeLabel}
            />
          }
        />
      </Popup>
    </Root>
  );
}
