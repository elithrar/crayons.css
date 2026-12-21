"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentPropsWithRef, Ref } from "react";
import { cx, part, type AccessibleName, type Painted } from "../shared.js";
import { Icon, type IconName } from "./icon.js";
import { Scope } from "../scope.js";
import { useCrayon } from "./palette.js";

export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonProps = Painted<ComponentPropsWithRef<"button">> & {
  size?: ButtonSize;
  variant?: ButtonVariant;
  /** Shows a spinner and disables repeated activation. */
  loading?: boolean;
};

export function Button({
  color,
  variant = "solid",
  size = "md",
  className,
  children,
  type = "button",
  loading,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx("cr cr-button", className)}
      data-crayon={useCrayon(color)}
      data-variant={variant}
      data-size={size}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      {...props}
    >
      {loading && <Icon name="loading" className="cr-spin" />}
      {children}
    </button>
  );
}

export type IconButtonProps = Omit<ButtonProps, "children"> &
  AccessibleName & {
    icon: IconName;
  };

export function IconButton({
  icon,
  variant = "ghost",
  className,
  loading,
  ...props
}: IconButtonProps) {
  return (
    <Button
      variant={variant}
      className={cx("cr-icon-button", className)}
      loading={loading}
      {...props}
    >
      {!loading && <Icon name={icon} />}
    </Button>
  );
}

export type PlayButtonProps = Omit<ButtonProps, "children" | "variant"> & {
  playing?: boolean;
};

export function PlayButton({
  playing = false,
  loading,
  color,
  className,
  size = "md",
  disabled,
  type = "button",
  ...props
}: PlayButtonProps) {
  return (
    <button
      type={type}
      className={cx("cr cr-disc cr-play", className)}
      data-crayon={useCrayon(color)}
      data-size={size}
      disabled={loading || disabled}
      aria-busy={loading || undefined}
      aria-label={loading ? "Loading" : playing ? "Pause" : "Play"}
      {...props}
    >
      <Icon
        name={loading ? "loading" : playing ? "pause" : "play"}
        className={loading ? "cr-spin" : undefined}
      />
    </button>
  );
}

export type ButtonGroupProps = Painted<ComponentPropsWithRef<"div">>;
export function ButtonGroup({ color, className, ...props }: ButtonGroupProps) {
  return (
    <Scope color={color}>
      <div
        role="group"
        data-crayon={useCrayon(color)}
        className={cx("cr cr-group", className)}
        {...props}
      />
    </Scope>
  );
}

export type ToggleButtonProps<Value extends string = string> = Painted<Toggle.Props<Value>> & {
  ref?: Ref<HTMLButtonElement>;
  size?: ButtonSize;
  variant?: ButtonVariant;
};

export function ToggleButton<Value extends string = string>({
  color,
  variant = "outline",
  size = "md",
  className,
  ...props
}: ToggleButtonProps<Value>) {
  return (
    <Toggle<Value>
      className={part("cr cr-button", className)}
      data-crayon={useCrayon(color)}
      data-variant={variant}
      data-size={size}
      {...props}
    />
  );
}

export type ToggleGroupProps<Value extends string = string> = Painted<
  BaseToggleGroup.Props<Value>
> & {
  ref?: Ref<HTMLDivElement>;
};

export function ToggleGroup<Value extends string = string>({
  className,
  color,
  ...props
}: ToggleGroupProps<Value>) {
  return (
    <Scope color={color}>
      <BaseToggleGroup<Value>
        className={part("cr cr-group", className)}
        data-crayon={useCrayon(color)}
        {...props}
      />
    </Scope>
  );
}
