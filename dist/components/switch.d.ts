import { Switch as Base } from "@base-ui/react/switch";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type SwitchProps = Painted<ComponentPropsWithRef<typeof Base.Root>>;
export declare function Switch({ children, color, className, ...props }: SwitchProps): import("react").JSX.Element;
