// Procedural ambient music (no audio files). Mood shifts with the era.
const MOODS = {
  past: { chord: [110, 164.8, 196, 246.9], scale: [220, 246.9, 293.7, 329.6, 392] }, // Am7: warm, wistful
  present: { chord: [130.8, 196, 261.6, 329.6], scale: [261.6, 293.7, 329.6, 392, 440] }, // C: steady
  future: { chord: [146.8, 220, 293.7, 370], scale: [293.7, 370, 440, 493.9, 587.3] }, // D: open, bright
};

export function createAmbient() {
  const ctx = new AudioContext();
  const master = ctx.createGain();
  master.gain.value = 0;
  master.gain.linearRampToValueAtTime(0.16, ctx.currentTime + 2.5);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 900;
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.07;
  lfoGain.gain.value = 350;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  const echo = ctx.createDelay(1);
  const feedback = ctx.createGain();
  echo.delayTime.value = 0.55;
  feedback.gain.value = 0.4;
  echo.connect(feedback).connect(echo);
  filter.connect(master);
  echo.connect(master);
  master.connect(ctx.destination);

  // Pad: four voices, each two slightly detuned oscillators.
  const voices = MOODS.present.chord.map((f) =>
    [-4, 4].map((detune) => {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.detune.value = detune;
      g.gain.value = 0.07;
      o.connect(g).connect(filter);
      o.start();
      return o;
    }),
  );

  let mood = MOODS.present;
  const pluck = () => {
    const f = mood.scale[Math.floor(Math.random() * mood.scale.length)];
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const now = ctx.currentTime;
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.22, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 2.2);
    o.connect(g);
    g.connect(filter);
    g.connect(echo);
    o.start(now);
    o.stop(now + 2.4);
  };
  const timer = setInterval(pluck, 2600);

  return {
    setMood(name) {
      mood = MOODS[name] ?? MOODS.present;
      const t = ctx.currentTime;
      voices.forEach((pair, i) => pair.forEach((o) => o.frequency.linearRampToValueAtTime(mood.chord[i], t + 3)));
    },
    stop() {
      clearInterval(timer);
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => ctx.close(), 1000);
    },
    resume: () => ctx.resume(),
  };
}
