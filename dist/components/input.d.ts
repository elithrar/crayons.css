import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type InputProps = Painted<ComponentPropsWithRef<typeof BaseInput>>;
export declare function Input({ color, className, ...props }: InputProps): import("react").JSX.Element;
export type InputGroupProps = Painted<ComponentPropsWithRef<"div">>;
/** Place one Input alongside an icon, a unit or an independently labelled action. */
export declare function InputGroup({ color, className, ...props }: InputGroupProps): import("react").JSX.Element;
export type TextareaProps = Painted<ComponentPropsWithRef<"textarea">>;
export declare function Textarea({ color, className, value, defaultValue, disabled, required, name, id, ...props }: TextareaProps): import("react").JSX.Element;
