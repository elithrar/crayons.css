import { Checkbox as Base } from "@base-ui/react/checkbox";
import { CheckboxGroup as BaseGroup } from "@base-ui/react/checkbox-group";
import type { ComponentPropsWithRef } from "react";
import { type Painted, type SketchProps } from "../shared.js";
export type CheckboxProps = Painted<ComponentPropsWithRef<typeof Base.Root>> & SketchProps;
export declare function Checkbox({ children, color, className, sketchIn, ...props }: CheckboxProps): import("react").JSX.Element;
export type CheckboxGroupProps = Painted<ComponentPropsWithRef<typeof BaseGroup>>;
export declare function CheckboxGroup({ color, className, ...props }: CheckboxGroupProps): import("react").JSX.Element;
