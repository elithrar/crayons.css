"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useCallback, useEffect, useRef, useState } from "react";
import { cx } from "../shared.js";
import { Scope } from "../scope.js";
import { IconButton, PlayButton } from "./button.js";
import { Highlight } from "./content.js";
import { Popover } from "./popover.js";
import { Slider } from "./slider.js";
import { useCrayon } from "./palette.js";
function clock(seconds) {
    const t = Math.max(0, Math.floor(seconds));
    return Math.floor(t / 60) + ":" + String(t % 60).padStart(2, "0");
}
/**
 * Controls a native audio element. A new src resets the timeline, preserving
 * volume and repeat. Playback continues after an explicit skip while playing.
 */
export function AudioPlayer({ src, title, artist, labels = {}, captions, color, sketchIn, className, onPrevious, onNext, onTrackEnd, ...props }) {
    const audio = useRef(null);
    const pendingSkip = useRef(null);
    const [playing, setPlaying] = useState(false);
    const [failed, setFailed] = useState(false);
    const [repeat, setRepeat] = useState(false);
    const [volume, setVolume] = useState(1);
    const [muted, setMuted] = useState(false);
    const [position, setPosition] = useState(0);
    const [duration, setDuration] = useState(0);
    const [caption, setCaption] = useState("");
    const trackRef = useCallback((node) => {
        if (!node)
            return;
        // Audio tracks have no native caption surface. Let the media clock handle
        // synchronization and display the active cues as plain text.
        const track = node.track;
        const unavailable = () => setCaption(null);
        if (!track || typeof VTTCue === "undefined") {
            unavailable();
            return;
        }
        function update() {
            const cues = Array.from(track.activeCues ?? []);
            setCaption(cues.map((cue) => (cue instanceof VTTCue ? cue.getCueAsHTML().textContent : "")).join("\n"));
        }
        node.addEventListener("error", unavailable);
        track.mode = "hidden";
        track.addEventListener("cuechange", update);
        update();
        return () => {
            node.removeEventListener("error", unavailable);
            track.removeEventListener("cuechange", update);
        };
    }, []);
    async function play(element) {
        setFailed(false);
        if (element.error)
            element.load();
        try {
            await element.play();
        }
        catch (reason) {
            if (audio.current !== element ||
                (reason instanceof DOMException && reason.name === "AbortError"))
                return;
            setFailed(true);
            setPlaying(false);
        }
    }
    function toggle() {
        const element = audio.current;
        if (!element)
            return;
        pendingSkip.current = null;
        if (element.paused) {
            void play(element);
        }
        else {
            element.pause();
            // Home or Page Up can arrive before the queued timeupdate from pause().
            setPosition(element.currentTime);
        }
    }
    function skip(callback) {
        // A second skip can arrive before the first track's queued play event.
        // The media element already knows whether playback was requested.
        const element = audio.current;
        pendingSkip.current = element && !element.paused && !element.ended ? src : null;
        callback();
    }
    useEffect(() => {
        const element = audio.current;
        if (!element)
            return;
        const resume = pendingSkip.current !== null && pendingSkip.current !== src;
        pendingSkip.current = null;
        setDuration(Number.isFinite(element.duration) ? element.duration : 0);
        setPosition(0);
        setPlaying(resume);
        setFailed(Boolean(element.error));
        if (resume)
            void play(element);
        return () => {
            // Detached media elements can continue to play after unmount.
            element.pause();
        };
    }, [src]);
    useEffect(() => {
        if (audio.current)
            audio.current.volume = volume;
    }, [volume, src]);
    // The handwritten digits have different widths. Keep the rail still as the clock ticks.
    const durationText = clock(duration);
    const clockStyle = { minInlineSize: `${durationText.length}ch` };
    return (_jsx(Scope, { color: color, children: _jsxs("div", { className: cx("cr cr-player", className), "data-crayon": useCrayon(color), role: "group", "aria-label": title, ...props, children: [_jsx("audio", { ref: audio, src: src, loop: repeat, muted: muted, preload: "metadata", onPlay: () => setPlaying(true), onPause: () => setPlaying(false), onError: (event) => {
                        if (event.target !== event.currentTarget)
                            return;
                        setFailed(true);
                        setPlaying(false);
                    }, onTimeUpdate: (e) => setPosition(e.currentTarget.currentTime), onDurationChange: (e) => setDuration(Number.isFinite(e.currentTarget.duration) ? e.currentTarget.duration : 0), onEnded: onTrackEnd, children: captions && (_jsx("track", { ref: trackRef, kind: "captions", default: true, src: captions.src, srcLang: captions.srcLang, label: captions.label }, captions.src)) }, src), _jsx("div", { className: "cr-track-title", "aria-live": "polite", children: _jsx(Highlight, { children: title }) }), artist && _jsx("div", { className: "cr-artist", children: artist }), _jsxs("div", { className: "cr-timeline", children: [_jsx("span", { style: clockStyle, children: clock(position) }), _jsx(Slider, { sketchIn: sketchIn, "aria-label": labels.seek ?? "Seek", min: 0, max: duration || 1, value: Math.min(position, duration), step: 0.1, largeStep: 5, disabled: !duration || failed, getAriaValueText: (_, value) => labels.seekValue?.(value, duration) ?? clock(value) + " of " + durationText, onValueChange: (value) => {
                                if (!audio.current || !duration)
                                    return;
                                // Seeking to the exact end can request a byte past EOF in WebKit.
                                // Leave half a scrub step for the decoder to play and fire ended.
                                audio.current.currentTime = value >= duration ? Math.max(0, duration - 0.05) : value;
                                setPosition(value);
                            } }), _jsx("span", { style: clockStyle, children: durationText })] }), _jsxs("div", { className: "cr-transport", children: [_jsx(IconButton, { icon: "repeat", "aria-label": labels.repeat ?? "Repeat", "aria-pressed": repeat, onClick: () => setRepeat(!repeat) }), onPrevious && (_jsx(IconButton, { icon: "previous", "aria-label": labels.previous ?? "Previous track", onClick: () => skip(onPrevious) })), _jsx(PlayButton, { playing: playing, "aria-label": playing ? (labels.pause ?? "Pause") : (labels.play ?? "Play"), onClick: toggle }), onNext && (_jsx(IconButton, { icon: "next", "aria-label": labels.next ?? "Next track", onClick: () => skip(onNext) })), _jsxs(Popover.Root, { children: [_jsx(Popover.Trigger, { render: _jsx(IconButton, { icon: muted || volume === 0 ? "mute" : "volume", "aria-label": labels.volume ?? "Volume" }) }), _jsxs(Popover.Popup, { className: "cr-volume", positionerProps: { side: "top" }, "aria-label": labels.volume ?? "Volume", lang: props.lang, dir: props.dir, children: [_jsx(Slider, { sketchIn: sketchIn, label: labels.volume ?? "Volume", showValue: true, value: Math.round(volume * 100), format: { style: "unit", unit: "percent" }, onValueChange: (value) => {
                                                setVolume(value / 100);
                                                setMuted(false);
                                            } }), _jsx(IconButton, { icon: muted || volume === 0 ? "mute" : "volume", "aria-label": labels.mute ?? "Mute", "aria-pressed": muted || volume === 0, onClick: () => {
                                                if (volume === 0) {
                                                    setVolume(1);
                                                    setMuted(false);
                                                }
                                                else
                                                    setMuted(!muted);
                                            } })] })] })] }), captions && (_jsx("div", { className: "cr-caption", lang: captions.srcLang, children: caption ?? labels.captionsError ?? "Captions unavailable." })), failed && (_jsx("div", { className: "cr-error", role: "alert", children: labels.playbackError ?? "Couldn’t play this track. Press play to retry." }))] }) }));
}
