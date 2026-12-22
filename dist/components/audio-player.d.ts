import { type ComponentPropsWithRef } from "react";
import { type Painted, type SketchProps } from "../shared.js";
export type AudioPlayerLabels = {
    play?: string;
    pause?: string;
    previous?: string;
    next?: string;
    repeat?: string;
    volume?: string;
    mute?: string;
    seek?: string;
    /** Return the spoken position and duration. Both arguments are in seconds. */
    seekValue?: (position: number, duration: number) => string;
    playbackError?: string;
    captionsError?: string;
};
export type AudioPlayerProps = Omit<Painted<ComponentPropsWithRef<"div">>, "children" | "title"> & SketchProps & {
    src: string;
    title: string;
    artist?: string;
    /** Translate the controls, slider announcement and media error messages. */
    labels?: AudioPlayerLabels;
    /** Display timed WebVTT cues below the transport. */
    captions?: {
        src: string;
        srcLang: string;
        label?: string;
    };
    onPrevious?: () => void;
    onNext?: () => void;
    onTrackEnd?: () => void;
};
/**
 * Controls a native audio element. A new src resets the timeline, preserving
 * volume and repeat. Playback continues after an explicit skip while playing.
 */
export declare function AudioPlayer({ src, title, artist, labels, captions, color, sketchIn, className, onPrevious, onNext, onTrackEnd, ...props }: AudioPlayerProps): import("react").JSX.Element;
