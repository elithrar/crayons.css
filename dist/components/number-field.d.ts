import { NumberField as Base } from "@base-ui/react/number-field";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type NumberFieldProps = Omit<Painted<ComponentPropsWithRef<typeof Base.Root>>, "children"> & {
    inputProps?: ComponentPropsWithRef<typeof Base.Input>;
    decrementLabel?: string;
    incrementLabel?: string;
};
export declare function NumberField({ color, className, inputProps, decrementLabel, incrementLabel, "aria-label": label, "aria-labelledby": labelledBy, "aria-describedby": describedBy, ...props }: NumberFieldProps): import("react").JSX.Element;
