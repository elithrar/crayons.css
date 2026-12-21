"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { CrayonColor } from "./components/palette.js";

export type Tint = { color?: CrayonColor };

const Palette = createContext<CrayonColor | undefined>(undefined);

export function useCrayon(color?: CrayonColor) {
  const inherited = useContext(Palette);
  return color ?? inherited;
}

/** Keep this provider mounted when an override is added or removed. Otherwise
 * React remounts the children and resets focus and uncontrolled field values. */
export function Scope({ color, children }: Tint & { children: ReactNode }) {
  return <Palette value={useCrayon(color)}>{children}</Palette>;
}
