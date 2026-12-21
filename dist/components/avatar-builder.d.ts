import { type ComponentPropsWithRef } from "react";
import { type AvatarDesign } from "../avatar/design.js";
import { type Painted, type SketchProps } from "../shared.js";
export type { AvatarDesign } from "../avatar/design.js";
export type AvatarBuilderProps = Painted<Omit<ComponentPropsWithRef<"div">, "children" | "defaultValue">> & SketchProps & {
    /** Initial appearance for an uncontrolled editor. */
    defaultValue?: Partial<AvatarDesign>;
    /** Set the current appearance from React state. */
    value?: Partial<AvatarDesign>;
    /** Receives the complete set of choices, including defaults. */
    onValueChange?: (value: AvatarDesign) => void;
    /** Base name for both downloads, without an extension. Defaults to "avatar". */
    fileName?: string;
    /** Reports a browser error while generating or starting a download. */
    onExportError?: (error: unknown, format: "png" | "svg") => void;
    disabled?: boolean;
};
export declare function AvatarBuilder(props: AvatarBuilderProps): import("react").JSX.Element;
