// Procedural music (no audio files): a soft pad and music-box notes.
// Light and airy to match the paper look. Mood shifts with the era.
const MOODS = {
  personal: { chord: [174.6, 220, 261.6, 329.6], scale: [523.3, 587.3, 698.5, 784, 880] }, // Fmaj7: warm
  past: { chord: [220, 261.6, 329.6, 392], scale: [440, 523.3, 587.3, 659.3, 784] }, // Am7: wistful
  present: { chord: [261.6, 329.6, 392, 493.9], scale: [523.3, 587.3, 659.3, 784, 880] }, // Cmaj7: steady
  future: { chord: [293.7, 370, 440, 554.4], scale: [587.3, 659.3, 740, 880, 987.8] }, // Dmaj7: bright
};

function createBus(ctx) {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.gain.linearRampToValueAtTime(0.14, ctx.currentTime + 2.5);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.value = 1800;
  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.08;
  lfoGain.gain.value = 500;
  lfo.connect(lfoGain).connect(filter.frequency);
  lfo.start();

  const echo = ctx.createDelay(1);
  const feedback = ctx.createGain();
  echo.delayTime.value = 0.38;
  feedback.gain.value = 0.32;
  echo.connect(feedback).connect(echo);
  filter.connect(master);
  echo.connect(master);
  master.connect(ctx.destination);
  return { master, filter, echo };
}

// Pad: one soft triangle voice per chord note.
function createPad(ctx, out, chord) {
  return chord.map((f) => {
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = "triangle";
    o.frequency.value = f;
    g.gain.value = 0.035;
    o.connect(g).connect(out);
    o.start();
    return o;
  });
}

// Music-box note: a sine plus a quiet octave, quick attack, gentle fade.
function pluck(ctx, bus, f) {
  const now = ctx.currentTime;
  const g = ctx.createGain();
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + 1.6);
  g.connect(bus.filter);
  g.connect(bus.echo);
  [[f, 1], [f * 2, 0.25]].forEach(([freq, level]) => {
    const o = ctx.createOscillator();
    const lg = ctx.createGain();
    o.type = "sine";
    o.frequency.value = freq;
    lg.gain.value = level;
    o.connect(lg).connect(g);
    o.start(now);
    o.stop(now + 1.7);
  });
}

export function createAmbient() {
  const ctx = new AudioContext();
  const bus = createBus(ctx);
  let mood = MOODS.personal;
  const pad = createPad(ctx, bus.filter, mood.chord);

  // Skip some beats so the melody feels loose, not mechanical.
  const timer = setInterval(() => {
    if (Math.random() < 0.3) return;
    pluck(ctx, bus, mood.scale[Math.floor(Math.random() * mood.scale.length)]);
  }, 950);

  return {
    setMood(name) {
      mood = MOODS[name] ?? MOODS.present;
      const t = ctx.currentTime;
      pad.forEach((o, i) => o.frequency.linearRampToValueAtTime(mood.chord[i], t + 3));
    },
    stop() {
      clearInterval(timer);
      bus.master.gain.cancelScheduledValues(ctx.currentTime);
      bus.master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.8);
      setTimeout(() => ctx.close(), 1000);
    },
    resume: () => ctx.resume(),
  };
}
