export type Drawing = 'dave' | 'elifive' | 'phones' | 'qr' | 'lake' | 'tree';

export const BOARD_FONT = '"Host Grotesk Variable", Arial, sans-serif';

/** Draws one picture at one pixel per dot and returns 1 for every lit dot, 0 for the rest. */
export function plan(drawing: Drawing, cols: number, rows: number): Float32Array<ArrayBuffer> {
  const canvas = document.createElement('canvas');
  canvas.width = cols;
  canvas.height = rows;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.fillStyle = '#fff';

  switch (drawing) {
    case 'dave':
    case 'elifive':
      drawWord(g, drawing, cols, rows);
      break;
    case 'phones':
      drawPhones(g, cols, rows);
      break;
    case 'qr':
      drawQr(g, cols, rows);
      break;
    case 'lake':
      drawLake(g, cols, rows);
      break;
    case 'tree':
      drawTree(g, cols, rows);
      break;
  }

  const pixels = g.getImageData(0, 0, cols, rows).data;
  return Float32Array.from({ length: cols * rows }, (_, i) => (pixels[i * 4 + 3] > 120 ? 1 : 0));
}

type Context = CanvasRenderingContext2D;

const fill = (g: Context, x: number, y: number, w: number, h: number) =>
  g.fillRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));

const clear = (g: Context, x: number, y: number, w: number, h: number) =>
  g.clearRect(Math.round(x), Math.round(y), Math.round(w), Math.round(h));

function drawWord(g: Context, word: string, cols: number, rows: number) {
  let size = rows * 1.18;
  const setFont = () => {
    g.font = `800 ${size}px ${BOARD_FONT}`;
    // Keeps narrow letters such as "fi" from merging into one shape.
    if (word === 'elifive') g.letterSpacing = `${size * 0.06}px`;
  };
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  setFont();
  const width = g.measureText(word).width;
  if (width > cols * 0.9) {
    size *= (cols * 0.9) / width;
    setFont();
  }
  const box = g.measureText(word);
  const baseline = rows / 2 + (box.actualBoundingBoxAscent - box.actualBoundingBoxDescent) / 2;
  g.fillText(word, cols / 2, baseline);
}

function drawPhones(g: Context, cols: number, rows: number) {
  const count = cols > 90 ? 5 : 3;
  const h = rows - 6;
  const w = Math.round(h * 0.5);
  const gap = Math.max(3, Math.round((cols * 0.84 - count * w) / (count - 1)));
  const left = cols / 2 - (count * w + (count - 1) * gap) / 2;

  for (let i = 0; i < count; i++) {
    const x = left + i * (w + gap);
    fill(g, x, 3, w, h);
    clear(g, x + 1, 5, w - 2, h - 5);

    if (i % 3 === 0) {
      // A picture with two lines of text.
      fill(g, x + 3, 8, w - 6, h * 0.3);
      fill(g, x + 3, 10 + h * 0.3, w - 6, 1);
      fill(g, x + 3, 13 + h * 0.3, w - 9, 1);
    } else if (i % 3 === 1) {
      // A list.
      for (let y = 8; y < h - 3; y += 5) {
        fill(g, x + 3, y, 3, 3);
        fill(g, x + 7, y + 1, w - 10, 1);
      }
    } else {
      // A map pin above a button.
      g.beginPath();
      g.arc(Math.round(x + w / 2), h * 0.4 + 3, w * 0.28, 0, 7);
      g.fill();
      fill(g, x + 3, h - 6, w - 6, 4);
    }
  }
}

/** Decorative only: it looks like a QR code but does not scan. */
function drawQr(g: Context, cols: number, rows: number) {
  const modules = 21;
  const scale = Math.max(1, Math.floor((rows - 2) / modules));
  const size = modules * scale;
  const x0 = Math.round((cols - size) / 2);
  const y0 = Math.round((rows - size) / 2);
  const middle = rows / 2;

  for (let j = 0; j < modules; j++) {
    for (let i = 0; i < modules; i++) {
      const inCorner = (i < 8 && j < 8) || (i > 12 && j < 8) || (i < 8 && j > 12);
      if (!inCorner && (i * 7 + j * 13 + i * j * 5) % 11 < 5) {
        fill(g, x0 + i * scale, y0 + j * scale, scale, scale);
      }
    }
  }

  for (const [a, b] of [
    [0, 0],
    [14, 0],
    [0, 14],
  ]) {
    fill(g, x0 + a * scale, y0 + b * scale, 7 * scale, 7 * scale);
    clear(g, x0 + (a + 1) * scale, y0 + (b + 1) * scale, 5 * scale, 5 * scale);
    fill(g, x0 + (a + 2) * scale, y0 + (b + 2) * scale, 3 * scale, 3 * scale);
  }

  // Arrows moving from left to right on both sides.
  const thickness = Math.min(4, scale * 2);
  for (let i = 0; i < 4; i++) {
    const before = x0 - 6 - i * 7;
    const after = x0 + size + 5 + i * 7;
    for (let e = 0; e < 5; e++) {
      fill(g, before - 4 + e, middle - 4 + e, thickness, 1);
      fill(g, before - 4 + e, middle + 4 - e, thickness, 1);
      fill(g, after - 1 + e, middle - 4 + e, thickness, 1);
      fill(g, after - 1 + e, middle + 4 - e, thickness, 1);
    }
  }
}

/** Data raining into a lake. */
function drawLake(g: Context, cols: number, rows: number) {
  for (let i = 0; i < cols; i++) {
    const u = i / cols;
    const surface =
      rows * 0.52 + Math.sin(u * 13) * rows * 0.05 + Math.sin(u * 5 + 1) * rows * 0.06;
    for (let j = Math.round(surface); j < rows; j++) {
      const depth = j - surface;
      if (depth < 2 || (i + j * 2) % 5 < 3 - (depth / rows) * 3) fill(g, i, j, 1, 1);
    }
    if (i % 6 === 2) {
      for (let j = 0; j < surface - 2; j++) {
        if ((j * 3 + i * 7) % 11 < 4) fill(g, i, j, 2, 1);
      }
    }
  }
}

/** A tree of connected parts. */
function drawTree(g: Context, cols: number, rows: number) {
  const width = Math.min(cols * 0.9, rows * 2.6);
  const size = Math.max(5, Math.round(rows * 0.2));
  const levels = [rows * 0.04, rows * 0.4, rows * 0.76];
  const toX = (u: number) => Math.round(cols / 2 + (u - 0.5) * width);

  const node = (u: number, top: number, solid: boolean) => {
    const x = toX(u) - Math.floor(size / 2);
    const y = Math.round(top);
    fill(g, x, y, size, size);
    if (!solid) clear(g, x + 1, y + 1, size - 2, size - 2);
  };
  const link = (from: number, to: number, top: number) => {
    const start = Math.round(top + size);
    const end = Math.round(top + rows * 0.36);
    const bend = Math.round((start + end) / 2);
    fill(g, toX(from), start, 1, bend - start);
    fill(g, Math.min(toX(from), toX(to)), bend, Math.abs(toX(from) - toX(to)) + 1, 1);
    fill(g, toX(to), bend, 1, end - bend);
  };

  for (const u of [0.22, 0.72]) link(0.5, u, levels[0]);
  for (const u of [0.1, 0.34]) link(0.22, u, levels[1]);
  for (const u of [0.52, 0.72, 0.92]) link(0.72, u, levels[1]);
  node(0.5, levels[0], true);
  node(0.22, levels[1], false);
  node(0.72, levels[1], false);
  for (const u of [0.1, 0.34, 0.52, 0.72, 0.92]) node(u, levels[2], true);
}
