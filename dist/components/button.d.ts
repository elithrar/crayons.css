import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentPropsWithRef, Ref } from "react";
import { type AccessibleName, type Painted } from "../shared.js";
import { type IconName } from "./icon.js";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonVariant = "solid" | "outline" | "ghost";
export type ButtonProps = Painted<ComponentPropsWithRef<"button">> & {
    size?: ButtonSize;
    variant?: ButtonVariant;
    /** Shows a spinner and disables repeated activation. */
    loading?: boolean;
};
export declare function Button({ color, variant, size, className, children, type, loading, disabled, ...props }: ButtonProps): import("react").JSX.Element;
export type IconButtonProps = Omit<ButtonProps, "children"> & AccessibleName & {
    icon: IconName;
};
export declare function IconButton({ icon, variant, className, loading, ...props }: IconButtonProps): import("react").JSX.Element;
export type PlayButtonProps = Omit<ButtonProps, "children" | "variant"> & {
    playing?: boolean;
};
export declare function PlayButton({ playing, loading, color, className, size, disabled, type, ...props }: PlayButtonProps): import("react").JSX.Element;
export type ButtonGroupProps = Painted<ComponentPropsWithRef<"div">>;
export declare function ButtonGroup({ color, className, ...props }: ButtonGroupProps): import("react").JSX.Element;
export type ToggleButtonProps<Value extends string = string> = Painted<Toggle.Props<Value>> & {
    ref?: Ref<HTMLButtonElement>;
    size?: ButtonSize;
    variant?: ButtonVariant;
};
export declare function ToggleButton<Value extends string = string>({ color, variant, size, className, ...props }: ToggleButtonProps<Value>): import("react").JSX.Element;
export type ToggleGroupProps<Value extends string = string> = Painted<BaseToggleGroup.Props<Value>> & {
    ref?: Ref<HTMLDivElement>;
};
export declare function ToggleGroup<Value extends string = string>({ className, color, ...props }: ToggleGroupProps<Value>): import("react").JSX.Element;
