import type { CrayonColor } from "./components/palette.js";

export type Painted<Props> = Omit<Props, "color"> & {
  /** Overrides the enclosing palette for this control. */
  color?: CrayonColor;
};

export type SketchProps = {
  /** Color in a new selection over 300 ms. Off by default. Respects reduced motion. */
  sketchIn?: boolean;
};

export type AccessibleName =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-label"?: string; "aria-labelledby": string };

export function cx(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** Preserve the base artwork when adding a class or a state-dependent class. */
export function part<State>(
  base: string,
  custom?: string | ((state: State) => string | undefined),
) {
  return typeof custom === "function"
    ? (state: State) => cx(base, custom(state))
    : cx(base, custom);
}
