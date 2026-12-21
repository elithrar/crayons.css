import { Toast as Base } from "@base-ui/react/toast";
import { type Tint } from "../scope.js";
export type ToastProviderProps = Base.Provider.Props & Tint & {
    closeLabel?: string;
};
declare function Provider({ color, closeLabel, limit, children, ...props }: ToastProviderProps): import("react").JSX.Element;
export declare const Toast: {
    Provider: typeof Provider;
    useToastManager: typeof Base.useToastManager;
    createToastManager: typeof Base.createToastManager;
};
export {};
