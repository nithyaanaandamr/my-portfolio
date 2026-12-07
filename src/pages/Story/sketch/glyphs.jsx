import { Ink, Wash } from "./parts";
import { circle, gear } from "./geometry";

// Small reusable drawings. Each sits in its own box (size noted) and is placed
// with x, y, s (scale) and r (rotation). `d` is the base delay in seconds.
function G({ x = 0, y = 0, s = 1, r = 0, children }) {
  return <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;
}

// 100 x 90
export function Book({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M50 30C62 22 78 22 90 26L90 78C78 74 62 74 50 82Z" tone="coral" d={d + 1} />
      <Ink path="M50 30C38 22 22 22 10 26L10 78C22 74 38 74 50 82" d={d} />
      <Ink path="M50 30C62 22 78 22 90 26L90 78C78 74 62 74 50 82" d={d + 0.2} />
      <Ink path="M50 30L50 82" d={d + 0.4} />
      <Ink path="M18 38C26 36 34 36 42 39M18 48C26 46 34 46 42 49M18 58C26 56 34 56 42 59" tone="soft" d={d + 0.6} />
      <Ink path="M58 39C66 36 74 36 82 38M58 49C66 46 74 46 82 48M58 59C66 56 74 56 78 57" tone="soft" d={d + 0.7} />
    </G>
  );
}

// 100 x 110
export function Dancer({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path={circle(57, 16, 9)} d={d} />
      <Ink path="M56 26C54 40 52 50 50 60" d={d + 0.2} />
      <Ink path="M55 34C64 28 72 20 78 10M54 36C44 38 36 42 28 38" d={d + 0.35} />
      <Ink path="M50 60C58 70 64 76 76 82M50 60C46 74 44 86 40 100L32 102" d={d + 0.5} />
      <Ink path="M84 26C88 30 88 36 85 40M20 28C16 34 16 40 20 44" tone="coral" d={d + 0.8} />
      <Ink path="M84 62L84 48L94 45L94 59" tone="blue" d={d + 1} />
      <Ink path={`${circle(81, 63, 3)}${circle(91, 60, 3)}`} tone="blue" d={d + 1.1} />
    </G>
  );
}

// 120 x 70: a pencil and the line it draws
export function Pencil({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M10 14L90 14L90 30L10 30Z" tone="mustard" d={d + 1} />
      <Ink path="M10 14L90 14L110 22L90 30L10 30Z" d={d} />
      <Ink path="M90 14L90 30M22 14L22 30M104 20L110 22L104 24" d={d + 0.3} />
      <Ink path="M6 58C26 40 38 76 58 56S90 40 116 58" tone="coral" d={d + 0.6} />
    </G>
  );
}

// 100 x 90
export function Palette({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M20 50C20 25 50 15 70 22C90 28 92 50 78 55C68 58 70 68 62 74C48 84 20 76 20 50Z" d={d} />
      <Wash path={circle(40, 36, 6)} tone="coral" d={d + 0.8} />
      <Wash path={circle(58, 32, 6)} tone="mustard" d={d + 0.9} />
      <Wash path={circle(73, 42, 6)} tone="blue" d={d + 1} />
      <Wash path={circle(34, 56, 6)} tone="mint" d={d + 1.1} />
    </G>
  );
}

// 140 x 100: a city skyline (Dubai)
export function Skyline({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path={circle(116, 22, 9)} tone="coral" d={d + 1.2} />
      <Ink path="M5 92L135 92" d={d} />
      <Ink path="M14 92L14 60L30 60L30 92M34 92L34 48L46 48L46 92" d={d + 0.2} />
      <Ink path="M58 92L61 52L63 36L65 22L67 6L69 22L71 36L73 52L76 92" d={d + 0.4} />
      <Ink path="M86 92L86 40C100 48 104 70 100 92M106 92L106 58L122 58L122 92" d={d + 0.6} />
      <Ink path="M19 68L25 68M19 76L25 76M39 58L41 58M39 68L41 68M111 66L117 66M111 74L117 74" tone="soft" d={d + 0.9} />
    </G>
  );
}

// 140 x 100: hills and a sun (Palani)
export function Hills({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path={circle(30, 24, 10)} tone="mustard" d={d + 1.2} />
      <Wash path="M5 92C25 62 40 52 55 64C68 42 82 30 100 50C112 42 125 57 135 92Z" tone="mint" d={d + 1} />
      <Ink path="M5 92C25 62 40 52 55 64C68 42 82 30 100 50C112 42 125 57 135 92" d={d} />
      <Ink path="M30 74C45 60 60 60 70 72" tone="soft" d={d + 0.4} />
      <Ink path="M16 90L21 76L26 90M116 90L120 80L124 90" d={d + 0.6} />
      <Ink path="M92 20q5 -5 10 0q5 -5 10 0M108 30q4 -4 8 0q4 -4 8 0" d={d + 0.8} />
    </G>
  );
}

// 140 x 50: sea waves (Chennai is on the coast)
export function Waves({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M5 18C15 8 25 8 35 18S55 28 65 18S85 8 95 18S115 28 125 18" tone="blue" d={d} />
      <Ink path="M15 38C25 28 35 28 45 38S65 48 75 38S95 28 105 38S125 48 135 38" tone="blue" d={d + 0.3} />
    </G>
  );
}

// 40 x 48, tip at (20, 46)
export function Pin({ tone = "coral", d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M20 4C8 4 2 14 4 22C6 30 20 46 20 46C20 46 34 30 36 22C38 14 32 4 20 4Z" tone={tone} d={d + 0.5} />
      <Ink path="M20 4C8 4 2 14 4 22C6 30 20 46 20 46C20 46 34 30 36 22C38 14 32 4 20 4Z" d={d} />
      <Ink path={circle(20, 18, 5)} d={d + 0.3} />
    </G>
  );
}

// 60 x 40, nose to the right
export function Plane({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M2 20L58 4L30 36L24 24Z" tone="paper" d={d + 0.6} />
      <Ink path="M2 20L58 4L30 36L24 24Z" d={d} />
      <Ink path="M24 24L58 4" d={d + 0.3} />
    </G>
  );
}

// 40 x 36
export function Heart({ tone = "coral", d = 0, ...at }) {
  const path = "M20 34C4 22 0 12 6 6C12 0 20 4 20 10C20 4 28 0 34 6C40 12 36 22 20 34Z";
  return (
    <G {...at}>
      <Wash path={path} tone={tone} d={d + 0.5} />
      <Ink path={path} d={d} />
    </G>
  );
}

// 160 x 100: speech bubble, tail bottom-left
export function Bubble({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M20 10L140 12C150 12 155 17 155 27L154 60C154 70 149 75 139 75L60 75L35 95L42 75L20 74C10 74 5 69 5 59L6 25C6 15 11 10 20 10Z" d={d} />
    </G>
  );
}

// 140 x 100
export function Envelope({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M10 20L130 20L130 90L10 90Z" tone="paper" d={d + 1} />
      <Ink path="M10 20L130 20L130 90L10 90Z" d={d} />
      <Ink path="M10 20L70 60L130 20" d={d + 0.4} />
      <Ink path="M10 90L55 52M130 90L85 52" tone="soft" d={d + 0.6} />
    </G>
  );
}

// 100 x 90: three people holding hands
export function People({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path={`${circle(20, 30, 7)}${circle(80, 30, 7)}`} d={d} />
      <Ink path={circle(50, 24, 7)} tone="coral" d={d + 0.1} />
      <Ink path="M20 38L20 60M80 38L80 60M20 60L12 80M20 60L28 80M80 60L72 80M80 60L88 80" d={d + 0.3} />
      <Ink path="M50 32L50 56M50 56L42 76M50 56L58 76" tone="coral" d={d + 0.4} />
      <Ink path="M6 50L20 44L35 48L50 40L65 48L80 44L94 50" d={d + 0.6} />
    </G>
  );
}

// 100 x 90: a ticked box
export function Checkbox({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M14 31C30 29 50 30 64 29C65 45 64 62 65 80C50 81 31 79 14 80C13 63 15 47 14 31Z" d={d} />
      <Ink path="M22 54L38 72L86 12" tone="coral" bold d={d + 0.5} />
    </G>
  );
}

// 100 x 90: stacked layers
export function Blocks({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M36 12L64 12L64 32L36 32Z" tone="blue" d={d + 1} />
      <Ink path="M18 62L82 62L82 84L18 84ZM26 37L74 37L74 57L26 57ZM36 12L64 12L64 32L36 32Z" d={d} />
      <Ink path="M50 32L50 37M50 57L50 62" tone="coral" d={d + 0.6} />
    </G>
  );
}

// 100 x 90: a gear with a sparkle
export function Gear({ d = 0, ...at }) {
  const outline = gear(46, 48, 24, 32, 9);
  return (
    <G {...at}>
      <Wash path={outline} tone="mustard" d={d + 1} />
      <Ink path={outline} d={d} />
      <Ink path={circle(46, 48, 9)} d={d + 0.4} />
      <Ink path="M86 10L86 24M79 17L93 17" tone="coral" d={d + 0.8} />
    </G>
  );
}

// 120 x 90: graduation cap
export function Cap({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M60 10L114 32L60 54L6 32Z" tone="blue" d={d + 1} />
      <Ink path="M60 10L114 32L60 54L6 32Z" d={d} />
      <Ink path="M28 42L28 62C44 74 76 74 92 62L92 42" d={d + 0.3} />
      <Ink path="M114 32L114 60M110 60L118 60L116 70L112 70Z" tone="coral" d={d + 0.6} />
    </G>
  );
}

// 50 x 120: traffic light
export function TrafficLight({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path={circle(25, 24, 8)} tone="coral" d={d + 0.8} />
      <Wash path={circle(25, 48, 8)} tone="mustard" d={d + 0.9} />
      <Wash path={circle(25, 72, 8)} tone="mint" d={d + 1} />
      <Ink path="M10 6L40 6L40 90L10 90Z" d={d} />
      <Ink path={`${circle(25, 24, 8)}${circle(25, 48, 8)}${circle(25, 72, 8)}`} d={d + 0.3} />
      <Ink path="M25 90L25 116" d={d + 0.5} />
    </G>
  );
}

// 90 x 56: a car
export function Car({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M10 36L18 22C20 18 24 16 30 16L60 16C66 16 70 18 72 22L80 36L84 36L84 46L6 46L6 36Z" d={d} />
      <Ink path={`${circle(24, 46, 7)}${circle(66, 46, 7)}`} d={d + 0.3} />
      <Ink path="M30 20L30 34M58 20L58 34" tone="soft" d={d + 0.5} />
    </G>
  );
}

// 160 x 110: a browser or app window
export function Window({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M6 8L154 8L154 104L6 104Z" tone="paper" d={d + 0.6} />
      <Ink path="M6 8L154 8L154 104L6 104Z" d={d} />
      <Ink path="M6 24L154 24" d={d + 0.3} />
      <Ink path={`${circle(16, 16, 3)}${circle(26, 16, 3)}${circle(36, 16, 3)}`} tone="coral" d={d + 0.4} />
    </G>
  );
}

// 120 x 50: curved arrow, pointing right
export function Arrow({ tone = "ink", d = 0, ...at }) {
  return (
    <G {...at}>
      <Ink path="M6 40C36 8 76 6 110 28" tone={tone} d={d} />
      <Ink path="M96 16L110 28L94 34" tone={tone} d={d + 0.4} />
    </G>
  );
}

// 20 x 20: one card suit. kind: "spade" | "heart" | "diamond" | "club"
const SUITS = {
  spade: { ink: "M10 2C4 8 2 11 4 14C6 16 9 14.5 9.5 12.5C9.5 15 9 17 7 18L13 18C11 17 10.5 15 10.5 12.5C11 14.5 14 16 16 14C18 11 16 8 10 2Z", tone: "ink", fill: "blue" },
  heart: { ink: "M10 17C2 11 1 6 4 4C7 2 9.5 4 10 6C10.5 4 13 2 16 4C19 6 18 11 10 17Z", tone: "coral", fill: "coral" },
  diamond: { ink: "M10 2L17 10L10 18L3 10Z", tone: "coral", fill: "mustard" },
  club: { ink: `${circle(10, 6.5, 3.6)}${circle(5.6, 12, 3.6)}${circle(14.4, 12, 3.6)}M10 11L10 18M7 18L13 18`, tone: "ink", fill: "mint" },
};
export function Suit({ kind, d = 0, ...at }) {
  const { ink, tone, fill } = SUITS[kind];
  return (
    <G {...at}>
      <Wash path={ink} tone={fill} d={d + 0.8} />
      <Ink path={ink} tone={tone} d={d} />
    </G>
  );
}

// 130 x 190: a Jack with all four suits, one in each corner
export function JackCard({ d = 0, ...at }) {
  const corner = (
    <>
      <Ink path="M19 11H9M14 11V22C14 28 8 28 7 23" d={d + 1.3} />
      <Suit kind="heart" x={8} y={30} s={0.55} d={d + 1.4} />
    </>
  );
  return (
    <G {...at}>
      <Wash path="M14 4H116Q126 4 126 14V176Q126 186 116 186H14Q4 186 4 176V14Q4 4 14 4Z" tone="paper" d={d} />
      <Ink path="M14 4H116Q126 4 126 14V176Q126 186 116 186H14Q4 186 4 176V14Q4 4 14 4Z" bold d={d} />
      <Ink path="M26 30H104V160H26Z" tone="soft" d={d + 0.3} />
      {corner}
      <g transform="rotate(180 65 95)">{corner}</g>
      <Suit kind="spade" x={28} y={32} s={0.9} d={d + 0.6} />
      <Suit kind="heart" x={82} y={32} s={0.9} d={d + 0.8} />
      <Suit kind="diamond" x={28} y={140} s={0.9} d={d + 1} />
      <Suit kind="club" x={82} y={140} s={0.9} d={d + 1.2} />
      <Wash path="M50 66C52 52 78 52 80 66Z" tone="coral" d={d + 1.6} />
      <Wash path="M42 138L42 116C48 106 58 102 65 102C72 102 82 106 88 116L88 138Z" tone="blue" d={d + 1.7} />
      <Ink path="M50 66C52 52 78 52 80 66ZM46 66L84 66" d={d + 1.1} />
      <Ink path={circle(65, 80, 13)} d={d + 1.2} />
      <Ink path="M60 78L60 80M70 78L70 80M60 86C63 89 67 89 70 86" d={d + 1.5} />
      <Ink path="M42 138L42 116C48 106 58 102 65 102C72 102 82 106 88 116L88 138" d={d + 1.4} />
      <Ink path="M65 102L65 138M57 108L65 116L73 108" tone="coral" d={d + 1.8} />
      <Ink path="M42 138H88" d={d + 1.9} />
    </G>
  );
}

// 320 x 100: open sea. Rows of waves over a blue wash.
const waveRow = (y, up) => `M0 ${y}q10 ${up ? -8 : 8} 20 0${"t20 0".repeat(15)}`;
export function Ocean({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M0 20L320 20L320 100L0 100Z" tone="blue" d={d + 1} />
      <Ink path={waveRow(20, true)} tone="blue" d={d} />
      <Ink path={waveRow(46, false)} tone="soft" d={d + 0.3} />
      <Ink path={waveRow(72, true)} tone="blue" d={d + 0.6} />
      <Ink path={waveRow(96, false)} tone="soft" d={d + 0.9} />
    </G>
  );
}

// 40 x 22: a straw hat with a red band
export function StrawHat({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M10 12C10 -1 30 -1 30 12Z" tone="mustard" d={d + 0.8} />
      <Ink path="M10 12C10 -1 30 -1 30 12" d={d} />
      <Ink path="M2 13a18 6 0 1 0 36 0a18 6 0 1 0 -36 0" d={d + 0.3} />
      <Ink path="M10.5 9C16 11 24 11 29.5 9" tone="coral" bold d={d + 0.6} />
    </G>
  );
}

// 130 x 120: a little ship with a straw-hat sail
export function Ship({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M65 16C102 24 108 52 104 72L65 72Z" tone="paper" d={d + 1} />
      <Wash path="M20 80L112 80Q106 100 90 104L42 104Q26 100 20 80Z" tone="coral" d={d + 1.1} />
      <Ink path="M65 12L65 86" d={d} />
      <Ink path="M65 12L84 8L65 20" tone="coral" d={d + 0.3} />
      <Ink path="M65 16C102 24 108 52 104 72L65 72" d={d + 0.2} />
      <Ink path="M60 26C40 36 34 54 36 68L60 68" d={d + 0.4} />
      <Ink path="M20 80L112 80Q106 100 90 104L42 104Q26 100 20 80Z" d={d + 0.5} />
      <Ink path="M34 90L100 90" tone="soft" d={d + 0.8} />
      <StrawHat x={66} y={42} s={0.95} d={d + 1} />
    </G>
  );
}

// 130 x 100: a small island with a palm. Label it with a Scribble.
export function Island({ d = 0, ...at }) {
  return (
    <G {...at}>
      <Wash path="M10 80C20 60 40 52 65 52C90 52 110 62 120 80Z" tone="mustard" d={d + 1} />
      <Wash path="M64 22C54 14 46 16 38 26C48 24 56 24 64 22ZM64 22C60 10 68 6 80 8C74 12 70 16 64 22ZM64 22C74 16 86 20 90 30C80 26 72 24 64 22Z" tone="mint" d={d + 1.1} />
      <Ink path="M10 80C20 60 40 52 65 52C90 52 110 62 120 80" d={d} />
      <Ink path="M70 54C72 40 70 30 64 22" d={d + 0.3} />
      <Ink path="M64 22C54 14 46 16 38 26M64 22C60 10 68 6 80 8M64 22C74 16 86 20 90 30" d={d + 0.5} />
    </G>
  );
}
