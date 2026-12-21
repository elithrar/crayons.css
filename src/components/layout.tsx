"use client";

import type { ComponentPropsWithRef, CSSProperties } from "react";
import { Scope, useCrayon } from "../scope.js";
import { cx, type Painted } from "../shared.js";
import { Icon, type IconName } from "./icon.js";
import { Highlight } from "./content.js";

export type GridProps = Painted<ComponentPropsWithRef<"div">> & {
  /** Upper limit. Tracks collapse automatically when they no longer fit. */
  columns?: 1 | 2 | 3 | 4 | 5 | 6 | "auto";
  /** Minimum track width, expressed as a CSS length. Defaults to 12rem. */
  minColumnWidth?: string;
  gap?: "none" | "sm" | "md" | "lg";
  align?: CSSProperties["alignItems"];
};

const gaps = { none: "0px", sm: "0.5rem", md: "1rem", lg: "1.5rem" };

export function Grid({
  columns = "auto",
  minColumnWidth = "12rem",
  gap = "md",
  align,
  color,
  className,
  style,
  ...props
}: GridProps) {
  // Include each gap in the minimum so a row of n equal columns fits exactly.
  const space = gaps[gap];
  const track =
    columns === "auto"
      ? minColumnWidth
      : "max(" + minColumnWidth + ", (100% + " + space + ") / " + columns + " - " + space + ")";
  return (
    <Scope color={color}>
      <div
        className={cx("cr cr-grid", className)}
        data-crayon={useCrayon(color)}
        style={{
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, " + track + "), 1fr))",
          gap: space,
          alignItems: align,
          ...style,
        }}
        {...props}
      />
    </Scope>
  );
}

export type FlowProps = Painted<ComponentPropsWithRef<"ol">>;
export type FlowNodeProps = Painted<Omit<ComponentPropsWithRef<"li">, "value">> & {
  icon?: IconName;
};
export type FlowParallelProps = Painted<Omit<ComponentPropsWithRef<"li">, "value">> & {
  label: string;
};

function Root({ className, color, ...props }: FlowProps) {
  const classes = cx("cr cr-flow", className);
  const crayon = useCrayon(color);
  return (
    <Scope color={color}>
      {/* oxlint-disable-next-line jsx-a11y/no-redundant-roles -- Safari drops list semantics when list-style removes markers. */}
      <ol role="list" className={classes} data-crayon={crayon} {...props} />
    </Scope>
  );
}

function Node({ children, className, color, icon, ...props }: FlowNodeProps) {
  return (
    <Scope color={color}>
      <li className={cx("cr cr-flow-step", className)} data-crayon={useCrayon(color)} {...props}>
        <Icon className="cr-flow-arrow" name="arrow-right" />
        <div className="cr-flow-node">
          {icon && <Icon name={icon} />}
          <div>{children}</div>
        </div>
      </li>
    </Scope>
  );
}

/** Put a Flow.Root inside for each independent branch. */
function Parallel({ label, children, className, color, ...props }: FlowParallelProps) {
  return (
    <Scope color={color}>
      <li className={cx("cr cr-flow-step", className)} data-crayon={useCrayon(color)} {...props}>
        <Icon className="cr-flow-arrow" name="arrow-right" />
        <div className="cr-flow-parallel" role="group" aria-label={label}>
          <div className="cr-label">
            <Highlight>{label}</Highlight>
          </div>
          <Grid minColumnWidth="9rem">{children}</Grid>
        </div>
      </li>
    </Scope>
  );
}

export const Flow = { Root, Node, Parallel };
