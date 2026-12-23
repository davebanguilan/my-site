import { BOARD_FONT, plan, type Drawing } from './drawings';

const LIT = '#ffffff';
const UNLIT = '#1220bd';
/** How far a dot turns per frame, where 1 is a full flip. */
const TURN = 0.13;
/** How long dots stay flipped after the pointer passes, in milliseconds. */
const POKE_MS = 500;

export class DotBoard {
  private pitch = 12;
  private ratio = 1;
  private cols = 0;
  private rows = 0;
  private frame = 0;
  /** Where each dot is now, from 0 (unlit side) to 1 (lit side). */
  private turned = new Float32Array();
  /** The side each dot should end on. */
  private goal = new Float32Array();
  /** When each dot may start turning, so changes sweep across the board. */
  private startAt = new Float64Array();
  /** Until when each dot is held flipped by the pointer. */
  private heldUntil = new Float64Array();
  private reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

  constructor(
    private canvas: HTMLCanvasElement,
    private drawing: Drawing,
  ) {
    this.resize();
    new ResizeObserver(() => this.resize()).observe(canvas);
    canvas.addEventListener('pointermove', (event) => this.poke(event));
    // The words are drawn with the web font, which may arrive after the first paint.
    document.fonts.load(`800 40px ${BOARD_FONT}`).then(
      () => this.show(this.drawing),
      () => {},
    );
  }

  show(drawing: Drawing) {
    this.drawing = drawing;
    if (!this.cols) return;
    this.goal = plan(drawing, this.cols, this.rows);
    if (this.reducedMotion.matches) {
      this.turned = this.goal.slice();
      this.paint();
      return;
    }
    const now = performance.now();
    for (let y = 0; y < this.rows; y++) {
      for (let x = 0; x < this.cols; x++) {
        this.startAt[y * this.cols + x] = now + (x + y * 0.6) * 7;
      }
    }
    this.run();
  }

  private resize() {
    const width = this.canvas.clientWidth;
    const height = this.canvas.clientHeight;
    if (!width || !height) return;
    this.ratio = Math.min(2, window.devicePixelRatio || 1);
    this.pitch = width < 600 ? 7.5 : width < 1000 ? 9 : 12;
    this.cols = Math.ceil(width / this.pitch);
    this.rows = Math.floor(height / this.pitch);
    this.canvas.width = width * this.ratio;
    this.canvas.height = height * this.ratio;
    this.goal = plan(this.drawing, this.cols, this.rows);
    this.turned = this.goal.slice();
    this.startAt = new Float64Array(this.goal.length);
    this.heldUntil = new Float64Array(this.goal.length);
    this.paint();
  }

  private poke(event: PointerEvent) {
    if (!this.cols || this.reducedMotion.matches) return;
    const box = this.canvas.getBoundingClientRect();
    const cx = Math.floor((event.clientX - box.left) / this.pitch);
    const cy = Math.floor((event.clientY - box.top) / this.pitch);
    const until = performance.now() + POKE_MS;
    for (let dy = -2; dy <= 2; dy++) {
      for (let dx = -2; dx <= 2; dx++) {
        const x = cx + dx;
        const y = cy + dy;
        const outside = x < 0 || y < 0 || x >= this.cols || y >= this.rows;
        if (outside || dx * dx + dy * dy > 5) continue;
        this.heldUntil[y * this.cols + x] = until;
      }
    }
    this.run();
  }

  private run() {
    cancelAnimationFrame(this.frame);
    this.frame = requestAnimationFrame(() => this.tick());
  }

  private tick() {
    const now = performance.now();
    let busy = false;
    for (let i = 0; i < this.turned.length; i++) {
      if (this.startAt[i] > now) {
        busy = true;
        continue;
      }
      const held = this.heldUntil[i] > now;
      const target = held ? 1 - this.goal[i] : this.goal[i];
      const left = target - this.turned[i];
      if (held) busy = true;
      if (Math.abs(left) > 0.01) {
        this.turned[i] += Math.sign(left) * Math.min(Math.abs(left), TURN);
        busy = true;
      }
    }
    this.paint();
    if (busy) this.run();
  }

  private paint() {
    const g = this.canvas.getContext('2d')!;
    const radius = this.pitch * 0.43;
    g.setTransform(this.ratio, 0, 0, this.ratio, 0, 0);
    g.clearRect(0, 0, this.canvas.width, this.canvas.height);
    for (const lit of [false, true]) {
      g.fillStyle = lit ? LIT : UNLIT;
      g.beginPath();
      for (let y = 0; y < this.rows; y++) {
        for (let x = 0; x < this.cols; x++) {
          const turned = this.turned[y * this.cols + x];
          if (turned > 0.5 !== lit) continue;
          const cx = (x + 0.5) * this.pitch;
          const cy = (y + 0.5) * this.pitch;
          // Edge-on dots are drawn as thin ellipses, which reads as a flip.
          const squash = Math.max(0.12, Math.abs(turned - 0.5) * 2);
          g.moveTo(cx + radius, cy);
          g.ellipse(cx, cy, radius, radius * squash, 0, 0, Math.PI * 2);
        }
      }
      g.fill();
    }
  }
}
