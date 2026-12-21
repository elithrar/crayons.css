import type { AvatarDesign } from "./design.js";
import { type Paint } from "./ink.js";
export declare function styleHair(style: AvatarDesign["hair"], color: Paint, highlightEdge?: boolean): {
    front: string;
    back: string;
};
export declare function facialHair(style: AvatarDesign["beard"], face: AvatarDesign["face"], color: Paint): string;
