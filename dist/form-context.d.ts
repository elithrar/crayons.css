export declare const FormRevision: import("react").Context<number>;
export declare const FieldsetDisabled: import("react").Context<boolean>;
export declare function useDisabled(disabled?: boolean): boolean | undefined;
export declare function useFormControl(disabled?: boolean): {
    revision: number;
    disabled: boolean | undefined;
};
