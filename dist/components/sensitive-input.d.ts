import { PasswordFieldPreview as Base } from "@base-ui/react/password-field";
import type { ComponentPropsWithRef } from "react";
import { type Painted } from "../shared.js";
export type SensitiveInputProps = Omit<Painted<ComponentPropsWithRef<typeof Base.Input>>, "children"> & Pick<Base.Root.Props, "disabled" | "revealed" | "defaultRevealed" | "onRevealedChange"> & {
    showLabel?: string;
    hideLabel?: string;
};
/** Keeps the native input mounted when changing visibility. */
export declare function SensitiveInput({ color, id, disabled, className, revealed, defaultRevealed, onRevealedChange, showLabel, hideLabel, ...props }: SensitiveInputProps): import("react").JSX.Element;
