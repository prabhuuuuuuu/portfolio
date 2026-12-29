/**
 * Procedural risograph grain & stipple pattern generators.
 * Mirrors the exact cobalt-ink & paper film grain look without external PNG tiles.
 */

export function applyProceduralGrain() {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (root.style.getPropertyValue("--grain-sky")) return;

  // 1. Sky grain tile (240x240)
  const skyCanvas = document.createElement("canvas");
  skyCanvas.width = 240;
  skyCanvas.height = 240;
  const skyCtx = skyCanvas.getContext("2d");
  if (skyCtx) {
    const img = skyCtx.createImageData(240, 240);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = Math.random();
      if (r < 0.17) {
        d[i] = 59;
        d[i + 1] = 53;
        d[i + 2] = 220;
        d[i + 3] = Math.floor((0.5 + Math.random() * 0.5) * 255);
      } else if (r < 0.24) {
        d[i] = 27;
        d[i + 1] = 21;
        d[i + 2] = 168;
        d[i + 3] = Math.floor((0.35 + Math.random() * 0.45) * 255);
      } else if (r < 0.252) {
        d[i] = 186;
        d[i + 1] = 186;
        d[i + 2] = 252;
        d[i + 3] = Math.floor((0.45 + Math.random() * 0.5) * 255);
      }
    }
    skyCtx.putImageData(img, 0, 0);
    root.style.setProperty("--grain-sky", `url(${skyCanvas.toDataURL("image/png")})`);
  }

  // 2. Overlay grain tile (200x200)
  const overCanvas = document.createElement("canvas");
  overCanvas.width = 200;
  overCanvas.height = 200;
  const overCtx = overCanvas.getContext("2d");
  if (overCtx) {
    const img = overCtx.createImageData(200, 200);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) {
      const r = Math.random();
      if (r < 0.06) {
        d[i] = 35;
        d[i + 1] = 28;
        d[i + 2] = 203;
        d[i + 3] = Math.floor((0.45 + Math.random() * 0.45) * 255);
      } else if (r < 0.09) {
        d[i] = 59;
        d[i + 1] = 53;
        d[i + 2] = 220;
        d[i + 3] = Math.floor((0.3 + Math.random() * 0.4) * 255);
      }
    }
    overCtx.putImageData(img, 0, 0);
    root.style.setProperty("--grain-over", `url(${overCanvas.toDataURL("image/png")})`);
  }
}

export function createStippleTile(size = 256): HTMLCanvasElement {
  const c = document.createElement("canvas");
  c.width = size;
  c.height = size;
  const ctx = c.getContext("2d");
  if (!ctx) return c;
  const img = ctx.createImageData(size, size);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const r = Math.random();
    if (r < 0.42) {
      d[i + 3] = 120 + Math.floor(Math.random() * 135);
    } else if (r < 0.7) {
      d[i + 3] = Math.floor(Math.random() * 90);
    } else {
      d[i + 3] = 0;
    }
  }
  ctx.putImageData(img, 0, 0);
  return c;
}
