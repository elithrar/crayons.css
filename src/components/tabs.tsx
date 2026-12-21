"use client";

import { Tabs as Base } from "@base-ui/react/tabs";
import type { ComponentPropsWithRef } from "react";
import { Scope } from "../scope.js";
import { part, type Painted, type SketchProps } from "../shared.js";
import { useCrayon } from "./palette.js";

export type TabsProps = Painted<ComponentPropsWithRef<typeof Base.Root>> & SketchProps;

function Root({ color, className, sketchIn, ...props }: TabsProps) {
  return (
    <Scope color={color}>
      <Base.Root
        className={part("cr cr-tabs", className)}
        data-crayon={useCrayon(color)}
        data-sketch-in={sketchIn || undefined}
        {...props}
      />
    </Scope>
  );
}
function List(props: ComponentPropsWithRef<typeof Base.List>) {
  return <Base.List {...props} className={part("cr cr-tab-list", props.className)} />;
}
function Tab(props: ComponentPropsWithRef<typeof Base.Tab>) {
  return <Base.Tab {...props} className={part("cr cr-tab", props.className)} />;
}
function Panel(props: ComponentPropsWithRef<typeof Base.Panel>) {
  return <Base.Panel {...props} className={part("cr cr-tab-panel", props.className)} />;
}

export const Tabs = { Root, List, Tab, Panel };
