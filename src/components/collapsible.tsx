"use client";

import { Collapsible as Base } from "@base-ui/react/collapsible";
import type { ComponentPropsWithRef } from "react";
import { Scope, useCrayon } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { Icon } from "./icon.js";

export type CollapsibleProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;

function Root({ className, color, ...props }: CollapsibleProps) {
  return (
    <Scope color={color}>
      <Base.Root
        data-crayon={useCrayon(color)}
        className={part("cr cr-fold", className)}
        {...props}
      />
    </Scope>
  );
}

function Trigger({ children, className, ...props }: ComponentPropsWithRef<typeof Base.Trigger>) {
  return (
    <Base.Trigger className={part("cr cr-fold-trigger", className)} {...props}>
      {children}
      <Icon name="chevron-down" />
    </Base.Trigger>
  );
}

function Panel({ className, ...props }: ComponentPropsWithRef<typeof Base.Panel>) {
  return <Base.Panel className={part("cr cr-fold-panel", className)} {...props} />;
}

export const Collapsible = { Root, Trigger, Panel };
