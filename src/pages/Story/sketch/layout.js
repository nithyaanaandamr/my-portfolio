// World layout of the sketchbook, in px. See PITFALLS.md: sketchbook world.
// Each stop is the centre of a slide's drawing. The camera centres it on screen.
// Row 1 (y ~ 0): about me. Row 2 (y = 1300): work, x grows with the year.
export const WORK_ROW_Y = 1300;
export const SET_W = 640;
export const SET_H = 480;

export const STOPS = {
  hello: { x: 0, y: 0, tilt: -1 },
  travels: { x: 1500, y: -120, tilt: 1 },
  interests: { x: 3000, y: 60, tilt: -0.8 },
  values: { x: 4500, y: -60, tilt: 0.6 },
  jack: { x: 6000, y: 0, tilt: 0.5 },
  now: { x: 5400, y: WORK_ROW_Y, tilt: 0 },
  zoho: { x: 3900, y: WORK_ROW_Y, tilt: -0.6 },
  intern: { x: 2500, y: WORK_ROW_Y, tilt: 0.8 },
  college: { x: 1000, y: WORK_ROW_Y, tilt: -1 },
  future: { x: 6900, y: WORK_ROW_Y, tilt: 1 },
  contact: { x: 8400, y: 450, tilt: -0.5 },
};

// Where the pencil trail passes each stop: just below the drawing.
export const TRAIL_DROP = 285;
export const anchorOf = (id) => ({ x: STOPS[id].x, y: STOPS[id].y + TRAIL_DROP });

// Year -> x on the work row, by straight lines between the stops that have a year.
const YEAR_X = [[2019, STOPS.college.x], [2022, STOPS.intern.x], [2023, STOPS.zoho.x], [2026, STOPS.now.x], [2028, STOPS.future.x]];
export const RULER_YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027, 2028];
export const STOP_YEARS = YEAR_X.map(([year]) => year);

export function yearToX(year) {
  for (let i = 1; i < YEAR_X.length; i++) {
    const [y0, x0] = YEAR_X[i - 1];
    const [y1, x1] = YEAR_X[i];
    if (year <= y1) return x0 + ((year - y0) / (y1 - y0)) * (x1 - x0);
  }
  return YEAR_X[YEAR_X.length - 1][1];
}

// Camera move: same duration for every cut so all layers stay in step.
export const PAN_MS = 1900;
