import type { AvatarDesign } from "./design.js";
import { type Paint } from "./ink.js";
export declare const faces: Record<AvatarDesign["face"], string>;
export declare function head(face: AvatarDesign["face"], tone: Paint): string;
export declare function eyes(style: AvatarDesign["eyes"], dark: boolean, hairColor?: string): string;
export declare function cheeks(style: AvatarDesign["cheeks"], dark: boolean): string;
export declare function nose(style: AvatarDesign["nose"], tone: Paint): string;
export declare function mouth(style: AvatarDesign["mouth"], dark: boolean): string;
export declare function glasses(style: AvatarDesign["glasses"]): string;
