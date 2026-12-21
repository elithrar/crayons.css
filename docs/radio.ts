// Three tiny arrangements for the demo. The mallets, bass and drums are all
// synthesized locally, so the player works without fetching an external song.
export const tunes = [
  { title: "Pocket Parade", bpm: 118, root: 57, melody: [0, 3, 7, 10, 9, 7, 3, 5] },
  { title: "Paper Planes", bpm: 104, root: 62, melody: [7, 9, 11, 14, 12, 9, 7, 4] },
  { title: "Rubber Band", bpm: 132, root: 55, melody: [12, 12, 7, 10, 5, 3, 7, 0] },
];

export function recordingURL(index: number) {
  if (!Number.isInteger(index) || index < 0 || index >= tunes.length) {
    throw new RangeError("Unknown demo song");
  }
  return "./radio/" + index + ".wav";
}

export function song(index: number) {
  const tune = tunes[index];
  if (!tune) throw new RangeError("Unknown demo song");
  const rate = 22050;
  const beat = 60 / tune.bpm;
  const length = Math.ceil(32 * beat * rate);
  const samples = new Float32Array(length);
  const tau = 2 * Math.PI;
  let seed = 13;

  function add(start: number, duration: number, synth: (time: number) => number) {
    const first = Math.round(beat * start * rate);
    const last = Math.min(length, first + Math.round(duration * rate));
    for (let i = first; i < last; i++) {
      const t = (i - first) / rate;
      const gate = Math.min(1, t * 550, (last - i) / 224);
      samples[i] = samples[i]! + gate * synth(t);
    }
  }

  function mallet(start: number, note: number) {
    const pitch = tau * 440 * 2 ** ((note - 69) / 12);
    add(
      start,
      0.69,
      (t) =>
        0.18 *
        Math.exp(-6 * t) *
        (Math.sin(pitch * t) +
          0.44 * Math.sin(2 * pitch * t) +
          0.32 * Math.sin(3.02 * pitch * t) * Math.exp(-12 * t)),
    );
  }

  for (let bar = 0; bar < 8; bar++) {
    const root = tune.root + [0, 5, 7, 0][bar % 4]!;
    const bass = tau * 440 * 2 ** ((root - 81) / 12);
    for (const step of [0, 1.5, 2.75, 3.5]) {
      const pitch = step === 2.75 ? bass * 1.5 : bass;
      add(
        bar * 4 + step,
        0.37,
        (t) => 0.24 * Math.exp(-5.5 * t) * (Math.sin(t * pitch) + 0.47 * Math.sin(t * pitch * 2)),
      );
    }
    for (const [i, start] of [0, 0.76, 1.5, 2, 2.56, 3.26].entries()) {
      const note = tune.melody[(i + bar * 3) % tune.melody.length]!;
      mallet(bar * 4 + start, root + note + 12);
      if (i === 1 || i === 4) mallet(bar * 4 + start + 0.02, root + 7);
    }
    for (let step = 0; step < 8; step++) {
      const tick = bar * 4 + step / 2;
      if (step % 4 === 0) {
        add(
          tick,
          0.25,
          (t) =>
            0.44 * Math.exp(-15 * t) * Math.sin(tau * (51 * t + 2.25 * (1 - Math.exp(-47 * t)))),
        );
      }
      const snare = step % 4 === 2;
      add(tick, snare ? 0.2 : 0.064, (t) => {
        seed = (seed * 16807) % 2147483647;
        return (seed / 1073741824 - 1) * (snare ? 0.145 : 0.06) * Math.exp(-(snare ? 22 : 56) * t);
      });
    }
  }

  const bytes = new ArrayBuffer(44 + 2 * length);
  const data = new DataView(bytes);
  const text = (offset: number, string: string) =>
    new Uint8Array(bytes, offset, string.length).set(new TextEncoder().encode(string));
  text(0, "RIFF");
  data.setUint32(4, bytes.byteLength - 8, true);
  text(8, "WAVEfmt ");
  data.setUint32(16, 16, true);
  data.setUint16(20, 1, true);
  data.setUint16(22, 1, true);
  data.setUint32(24, rate, true);
  data.setUint32(28, rate * 2, true);
  data.setUint16(32, 2, true);
  data.setUint16(34, 16, true);
  text(36, "data");
  data.setUint32(40, length * 2, true);
  samples.forEach((v, i) =>
    data.setInt16(44 + 2 * i, Math.round(30900 * Math.tanh(v * 1.45)), true),
  );
  return new Blob([bytes], { type: "audio/wav" });
}
