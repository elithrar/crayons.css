"use client";

import { Toolbar as Base } from "@base-ui/react/toolbar";
import type { ComponentPropsWithRef } from "react";
import { Button as Control } from "./button.js";
import { Scope } from "../scope.js";
import { part, type Painted } from "../shared.js";
import { useCrayon } from "./palette.js";

export type ToolbarProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;

function Root({ color, className, ...props }: ToolbarProps) {
  return (
    <Scope color={color}>
      <Base.Root
        className={part("cr cr-toolbar", className)}
        data-crayon={useCrayon(color)}
        {...props}
      />
    </Scope>
  );
}
function Button({
  render = <Control variant="ghost" size="sm" />,
  ...props
}: ComponentPropsWithRef<typeof Base.Button>) {
  return <Base.Button render={render} {...props} />;
}
function Separator(props: ComponentPropsWithRef<typeof Base.Separator>) {
  return <Base.Separator {...props} className={part("cr cr-separator", props.className)} />;
}
function Group(props: ComponentPropsWithRef<typeof Base.Group>) {
  return <Base.Group {...props} className={part("cr-toolbar-group", props.className)} />;
}
function Link(props: ComponentPropsWithRef<typeof Base.Link>) {
  return <Base.Link {...props} className={part("cr cr-link", props.className)} />;
}
function Input(props: ComponentPropsWithRef<typeof Base.Input>) {
  return <Base.Input {...props} className={part("cr cr-input", props.className)} />;
}
export const Toolbar = { Root, Button, Separator, Group, Link, Input };
