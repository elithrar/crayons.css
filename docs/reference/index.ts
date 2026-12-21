import type { ComponentType } from "react";
import type { ComponentName } from "../directory.js";
import { props, type PropHints } from "./props.js";

type Example = {
  Demo: ComponentType;
  source: string;
  props: PropHints;
};

// Load the same file as a component and as copyable source.
const demos = import.meta.glob<ComponentType>("./*.tsx", { eager: true, import: "default" });
const sources = import.meta.glob<string>("./*.tsx", {
  eager: true,
  import: "default",
  query: "?raw",
});

// props is checked against every ComponentName. Keep its keys through fromEntries.
export const examples = Object.fromEntries<Example>(
  Object.entries(props).map(([name, hints]) => {
    const path = "./" + name + ".tsx";
    const Demo = demos[path];
    const source = sources[path]?.trim();
    if (!Demo || !source) throw new Error("Missing Crayons example for " + name);
    return [name, { Demo, source, props: hints }];
  }),
) as Record<ComponentName, Example>;
