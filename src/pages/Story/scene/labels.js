import * as THREE from "three";

// Draws text onto a canvas sized to fit; returns { map, aspect } for a sprite.
export function makeLabelTexture(text, { color = "#ffffff", size = 120, font = "Georgia, serif", weight = 700 } = {}) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  ctx.font = `${weight} ${size}px ${font}`;
  canvas.width = Math.ceil(ctx.measureText(text).width) + 40;
  canvas.height = Math.ceil(size * 1.5);
  ctx.font = `${weight} ${size}px ${font}`; // resizing resets the context
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = color;
  ctx.fillText(text, canvas.width / 2, canvas.height / 2);
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return { map, aspect: canvas.width / canvas.height };
}

// Soft round glow used for stars and halos.
export function makeGlowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.25, "rgba(255,255,255,0.35)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  return new THREE.CanvasTexture(canvas);
}
