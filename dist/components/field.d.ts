import { Field as BaseField } from "@base-ui/react/field";
import { Form as BaseForm } from "@base-ui/react/form";
import { type ComponentPropsWithRef, type ReactNode, type Ref } from "react";
import { type Painted } from "../shared.js";
import { type CrayonColor } from "./palette.js";
export type FormProps<Values extends object = Record<string, unknown>> = BaseForm.Props<Values> & {
    color?: CrayonColor;
    ref?: Ref<HTMLFormElement>;
};
export declare function Form<Values extends object = Record<string, unknown>>({ color, children, onReset, onSubmitCapture, onFormSubmit, ...props }: FormProps<Values>): import("react").JSX.Element;
export type FieldProps = Painted<ComponentPropsWithRef<typeof BaseField.Root>> & {
    label: ReactNode;
    description?: ReactNode;
    /** A server or form-library error, in addition to built-in validation. */
    error?: ReactNode;
};
export declare function Field({ className, label, description, error, children, color, invalid, ...props }: FieldProps): import("react").JSX.Element;
export type FieldsetProps = Painted<ComponentPropsWithRef<"fieldset">> & {
    legend: ReactNode;
};
export declare function Fieldset({ legend, children, className, color, ...props }: FieldsetProps): import("react").JSX.Element;
export type LabelProps = Painted<ComponentPropsWithRef<"label">>;
/** Use htmlFor for a native control, or place the control inside the label. */
export declare function Label({ color, className, htmlFor, ...props }: LabelProps): import("react").JSX.Element;
