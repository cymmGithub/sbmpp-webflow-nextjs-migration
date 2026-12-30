/*
 * Paint that spreads over a drawing, as in the film: a sepia wash first, then the colors.
 * The state stands in `data-paint` on the frame: "waiting", "painting" or "done".
 * `data-sepia` keeps an earlier house of the strip in sepia until its colors are back.
 * React never writes this attribute, so a new render cannot overwrite it.
 */

const NOISE_SIZE = 64;
let noiseTable: Float32Array | undefined;

/* Fixed seed: the same noise on every visit */
function noiseValues(): Float32Array {
  if (!noiseTable) {
    noiseTable = new Float32Array(NOISE_SIZE * NOISE_SIZE);
    let seed = 20251925;
    for (let i = 0; i < noiseTable.length; i++) {
      seed = (seed * 16807) % 2147483647;
      noiseTable[i] = seed / 2147483647;
    }
  }
  return noiseTable;
}

function smoothNoise(x: number, y: number): number {
  const table = noiseValues();
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const a = x - xi;
  const b = y - yi;
  const u = a * a * (3 - 2 * a);
  const v = b * b * (3 - 2 * b);
  const at = (i: number, j: number) =>
    table[((yi + j) & (NOISE_SIZE - 1)) * NOISE_SIZE + ((xi + i) & (NOISE_SIZE - 1))];
  return (at(0, 0) * (1 - u) + at(1, 0) * u) * (1 - v) + (at(0, 1) * (1 - u) + at(1, 1) * u) * v;
}

const noise = (x: number, y: number) =>
  0.52 * smoothNoise(x, y) +
  0.27 * smoothNoise(x * 2.1 + 9, y * 2.1) +
  0.14 * smoothNoise(x * 4.3, y * 4.3 + 5) +
  0.07 * smoothNoise(x * 9.1 + 3, y * 9.1);

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

function makeCanvas(width: number, height: number) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  return { canvas, context: canvas.getContext("2d")! };
}

/** The same conditions as in the CSS that hides a photo. Without them the photo is visible at once. */
export function canPaint(): boolean {
  return (
    matchMedia("(scripting: enabled) and (prefers-reduced-motion: no-preference)").matches &&
    CSS.supports("mask-mode", "luminance")
  );
}

export interface PaintOptions {
  /** Source of the colors */
  image?: HTMLImageElement;
  /** One color instead of an image */
  color?: string;
  /** Sepia wash before the colors */
  sepia?: boolean;
  /** Point where the paint starts, from 0 to 1 */
  x?: number;
  y?: number;
  ms: number;
}

/**
 * Paints the frame and returns a function that stops the painting and removes its canvas,
 * at once or after a short fade.
 */
export function paint(frame: HTMLElement, options: PaintOptions): (fade?: boolean) => void {
  const { image, color, sepia, x = 0.5, y = 0.7, ms } = options;
  let canvas: HTMLCanvasElement | undefined;
  let request = 0;
  let stopped = false;

  const finish = () => {
    frame.dataset.paint = "done";
    delete frame.dataset.sepia;
    // One frame later, so that the photo is visible before the canvas goes away
    request = requestAnimationFrame(() => canvas?.remove());
  };

  const run = async () => {
    frame.dataset.paint = "painting";
    if (image) {
      image.loading = "eager";
      // A photo that fails to load ends the painting, the browser then shows its name.
      await image.decode().catch(() => {});
    }
    if (stopped) return;
    const width = frame.clientWidth;
    const height = frame.clientHeight;
    if (!width || (image && !image.naturalWidth)) return finish();

    const scale = Math.min(devicePixelRatio || 1, 2, 1200 / width);
    const W = Math.round(width * scale);
    const H = Math.round(height * scale);
    const target = makeCanvas(W, H);
    const layer = makeCanvas(W, H);
    canvas = target.canvas;

    const colors = makeCanvas(W, H);
    if (image) {
      const [focusX, focusY] = getComputedStyle(image)
        .objectPosition.split(" ")
        .map((part) => parseFloat(part) / 100);
      const cover = Math.max(W / image.naturalWidth, H / image.naturalHeight);
      const w = image.naturalWidth * cover;
      const h = image.naturalHeight * cover;
      colors.context.drawImage(image, (W - w) * focusX, (H - h) * focusY, w, h);
    } else if (color) {
      colors.context.fillStyle = color;
      colors.context.fillRect(0, 0, W, H);
    }

    let wash: HTMLCanvasElement | undefined;
    if (sepia) {
      const { canvas: washCanvas, context } = makeCanvas(W, H);
      context.drawImage(colors.canvas, 0, 0);
      context.globalCompositeOperation = "saturation";
      context.fillStyle = "#808080";
      context.fillRect(0, 0, W, H);
      context.globalCompositeOperation = "multiply";
      context.fillStyle = "#b8945f";
      context.fillRect(0, 0, W, H);
      wash = washCanvas;
    }

    // Time map: when the paint reaches each point
    const cols = 128;
    const rows = Math.max(8, Math.round((cols * height) / width));
    const field = new Float32Array(cols * rows);
    const offset = Math.random() * 40;
    let min = 9;
    let max = -9;
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const dx = i / cols - x;
        const dy = ((j / rows - y) * height) / width;
        const value =
          Math.hypot(dx, dy) * 0.85 +
          (noise((i / cols) * 5 + offset, (j / cols) * 5) - 0.5) * 0.62;
        field[j * cols + i] = value;
        min = Math.min(min, value);
        max = Math.max(max, value);
      }
    }

    const mask = makeCanvas(cols, rows);
    const pixels = mask.context.createImageData(cols, rows);
    const edge = 0.09;
    const cover = (time: number, source: HTMLCanvasElement) => {
      const t = time * (1 + edge);
      for (let i = 0; i < field.length; i++) {
        pixels.data[i * 4 + 3] = 255 * clamp((t - (field[i] - min) / (max - min)) / edge, 0, 1);
      }
      mask.context.putImageData(pixels, 0, 0);
      layer.context.globalCompositeOperation = "source-over";
      layer.context.clearRect(0, 0, W, H);
      layer.context.imageSmoothingQuality = "high";
      layer.context.drawImage(mask.canvas, 0, 0, W, H);
      layer.context.globalCompositeOperation = "source-in";
      layer.context.drawImage(source, 0, 0);
      target.context.drawImage(layer.canvas, 0, 0);
    };

    // Paint of one color lies below the text of the frame, a photo lies above its drawing.
    if (image) frame.append(canvas);
    else frame.prepend(canvas);

    const start = performance.now();
    const step = (now: number) => {
      const progress = clamp((now - start) / ms, 0, 1);
      const eased = 1 - (1 - progress) ** 1.7;
      target.context.clearRect(0, 0, W, H);
      if (wash) cover(Math.min(1, eased * 1.12 + 0.1 * Math.min(1, progress * 6)), wash);
      cover(eased, colors.canvas);
      if (progress < 1) request = requestAnimationFrame(step);
      else finish();
    };
    request = requestAnimationFrame(step);
  };
  run();

  return (fade) => {
    if (!fade) canvas?.remove();
    else if (!stopped) {
      const fading = canvas?.animate({ opacity: 0 }, { duration: 400, fill: "forwards" });
      fading?.addEventListener("finish", () => canvas?.remove());
    }
    stopped = true;
    cancelAnimationFrame(request);
  };
}

/** Calls `action` once, when the element is on the screen or as near to it as `rootMargin` says. */
export function whenVisible(
  element: Element,
  action: () => void,
  options: IntersectionObserverInit,
): () => void {
  const observer = new IntersectionObserver((entries) => {
    if (!entries.some((entry) => entry.isIntersecting)) return;
    observer.disconnect();
    action();
  }, options);
  observer.observe(element);
  return () => observer.disconnect();
}

export interface HousePainter {
  loadDrawing: () => void;
  paint: (options?: { x?: number; y?: number; ms?: number }) => void;
  showDrawing: () => void;
  showSepia: () => void;
  destroy: () => void;
}

/** Controls one HouseImage. Returns `null` if the browser or the visitor gets plain photos. */
export function createHousePainter(frame: HTMLElement, id: string): HousePainter | null {
  if (!canPaint()) return null;
  const image = frame.querySelector("img")!;
  let stop: ReturnType<typeof paint> = () => {};
  const show = (state: "waiting" | "done", sepia: boolean) => {
    stop(true);
    frame.dataset.paint = state;
    frame.toggleAttribute("data-sepia", sepia);
  };
  show("waiting", false);

  return {
    loadDrawing() {
      if (frame.dataset.drawing !== undefined) return;
      const file = `/images/domy/${id}-rys${innerWidth < 1000 ? "-m" : ""}.avif`;
      frame.style.setProperty("--drawing", `url("${file}")`);
      frame.dataset.drawing = "";
    },
    paint(options) {
      stop();
      stop = paint(frame, { image, sepia: true, ms: 1600, ...options });
    },
    showDrawing: () => show("waiting", false),
    showSepia: () => show("done", true),
    destroy() {
      stop();
      delete frame.dataset.paint;
      delete frame.dataset.sepia;
      delete frame.dataset.drawing;
    },
  };
}
