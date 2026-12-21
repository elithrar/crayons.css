"use client";

import { Accordion as Base } from "@base-ui/react/accordion";
import type { ComponentPropsWithRef, Ref } from "react";
import { part, type Painted } from "../shared.js";
import { Scope } from "../scope.js";
import { Icon } from "./icon.js";
import { useCrayon } from "./palette.js";

export type AccordionProps<Value = string> = Painted<Base.Root.Props<Value>> & {
  ref?: Ref<HTMLDivElement>;
};
function Root<Value = string>({ className, color, ...props }: AccordionProps<Value>) {
  return (
    <Scope color={color}>
      <Base.Root<Value>
        className={part("cr cr-accordion", className)}
        data-crayon={useCrayon(color)}
        {...props}
      />
    </Scope>
  );
}
function Item(props: ComponentPropsWithRef<typeof Base.Item>) {
  return <Base.Item {...props} className={part("cr cr-fold", props.className)} />;
}
function Trigger({ children, ...props }: ComponentPropsWithRef<typeof Base.Trigger>) {
  return (
    <Base.Header className="cr-fold-header">
      <Base.Trigger {...props} className={part("cr cr-fold-trigger", props.className)}>
        {children}
        <Icon name="chevron-down" />
      </Base.Trigger>
    </Base.Header>
  );
}
function Panel(props: ComponentPropsWithRef<typeof Base.Panel>) {
  return <Base.Panel {...props} className={part("cr cr-fold-panel", props.className)} />;
}
export const Accordion = { Root, Item, Trigger, Panel };
