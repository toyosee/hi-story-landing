let ctx: AudioContext | undefined;

/** Three pitch-bent taps, like a talking drum. Made in the browser, so there is no sound file to load. */
export function playDrum() {
  if (typeof AudioContext === 'undefined') return;
  ctx ??= new AudioContext();
  void ctx.resume();
  const notes = [
    { at: 0, from: 210, to: 165 },
    { at: 0.17, from: 165, to: 255 },
    { at: 0.38, from: 250, to: 130 },
  ];
  for (const n of notes) {
    const t = ctx.currentTime + n.at;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(n.from, t);
    osc.frequency.exponentialRampToValueAtTime(n.to, t + 0.16);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.35, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.3);
    osc.connect(gain).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + 0.32);
  }
}
