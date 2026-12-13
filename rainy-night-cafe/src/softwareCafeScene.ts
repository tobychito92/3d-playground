import { DishHandoff } from './dishHandoff';
import { frameCafe } from './view';
import { foodParts } from './foodArt';
import * as THREE from 'three';
import {
  CAMERA_CONFIG,
  COUNTER_BLUEPRINTS,
  ENTRANCE_POS,
  GROUP_TABLE_BLUEPRINT,
  LAMP_SPOTS,
  ROOM,
  STATION_BLUEPRINTS,
  STATION_IDS,
} from './layout';
import { drawMenuSignCanvas, drawNeonSignCanvas } from './i18n';
import { GameSimulation } from './simulation';
import { CafeRenderer, HeldItem, KitchenStationId, RendererMode } from './types';

interface ProjectedPt {
  sx: number;
  sy: number;
  depth: number;
}

interface Face3D {
  pts: Array<{ sx: number; sy: number }>;
  depth: number;
  fill: string;
  stroke?: string;
  alpha?: number;
  tag?: 'menu_sign' | 'neon_sign' | 'clock_face';
}

type RGB = [number, number, number];

interface RainStreak {
  x: number;
  y: number;
  z: number;
}

interface WindowDrop {
  u: number;
  v: number;
  len: number;
  speed: number;
}

const KEY_DIR = new THREE.Vector3(10.0, 20.0, 12.0).normalize();

function hexToRgb(hex: number): RGB {
  return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
}

function clampByte(v: number): number {
  return v < 0 ? 0 : v > 255 ? 255 : Math.round(v);
}

export class SoftwareCafeScene implements CafeRenderer {
  public readonly mode: RendererMode = 'software2d';
  public readonly camera: THREE.PerspectiveCamera;

  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private sim: GameSimulation;

  private viewW = 1280;
  private viewH = 720;
  private dpr = 1;
  private readonly handoff = new DishHandoff();
  private readonly trayPoint = new THREE.Vector3();
  private elapsed = 0;

  private projViewMatrix = new THREE.Matrix4();
  private tmpNorm = new THREE.Vector3();
  private tmpCent = new THREE.Vector3();
  private tmpE1 = new THREE.Vector3();
  private tmpE2 = new THREE.Vector3();
  private tmpToCam = new THREE.Vector3();

  private faces: Face3D[] = [];
  private exteriorRain: RainStreak[] = [];
  private windowDrops: WindowDrop[] = [];

  private menuSignCanvas: HTMLCanvasElement;
  private neonSignCanvas: HTMLCanvasElement;

  constructor(canvas: HTMLCanvasElement, sim: GameSimulation) {
    this.canvas = canvas;
    this.sim = sim;

    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas 2D context unavailable');
    }
    this.ctx = ctx;

    this.camera = new THREE.PerspectiveCamera(CAMERA_CONFIG.fov, 16 / 9, CAMERA_CONFIG.near, CAMERA_CONFIG.far);
    this.camera.position.set(CAMERA_CONFIG.pos.x, CAMERA_CONFIG.pos.y, CAMERA_CONFIG.pos.z);
    this.camera.lookAt(CAMERA_CONFIG.lookAt.x, CAMERA_CONFIG.lookAt.y, CAMERA_CONFIG.lookAt.z);
    this.camera.updateMatrixWorld(true);

    this.menuSignCanvas = this.createMenuSignCanvas();
    this.neonSignCanvas = this.createNeonSignCanvas();

    for (let i = 0; i < 160; i++) {
      this.exteriorRain.push({
        x: ROOM.minX - 0.35 - Math.random() * 4.5,
        y: Math.random() * 5.4,
        z: ROOM.minZ - 1.0 + Math.random() * (ROOM.depth + 2.0),
      });
    }

    for (let i = 0; i < 54; i++) {
      this.windowDrops.push({
        u: Math.random(),
        v: Math.random(),
        len: 0.05 + Math.random() * 0.11,
        speed: 0.55 + Math.random() * 0.55,
      });
    }

    this.resize();
  }

  public async loadAssets(): Promise<void> {
    return Promise.resolve();
  }

  public getCameraBasisXZ(): { right: THREE.Vector2; forward: THREE.Vector2 } {
    const fwd = new THREE.Vector3();
    this.camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, new THREE.Vector3(0, 1, 0)).normalize();
    return {
      right: new THREE.Vector2(right.x, right.z),
      forward: new THREE.Vector2(fwd.x, fwd.z),
    };
  }

  public resize(): void {
    const parent = this.canvas.parentElement;
    const w = parent ? parent.clientWidth : window.innerWidth;
    const h = parent ? parent.clientHeight : window.innerHeight;
    if (w <= 0 || h <= 0) return;

    this.viewW = w;
    this.viewH = h;
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.canvas.width = Math.max(1, Math.round(w * this.dpr));
    this.canvas.height = Math.max(1, Math.round(h * this.dpr));

    this.camera.aspect = w / h;
    if (this.camera.aspect < 1.15) {
      this.camera.fov = Math.min(60, CAMERA_CONFIG.fov + (1.15 - this.camera.aspect) * 34);
    } else {
      this.camera.fov = CAMERA_CONFIG.fov;
    }
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld(true);
  }

  public render(dt: number): void {
    frameCafe(this.camera,this.sim.player,Number(document.body.dataset.yaw)||0,Number(document.body.dataset.zoom)||1);
    this.elapsed += dt;
    this.updateWeather(dt);

    const ctx = this.ctx;
    ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);

    ctx.fillStyle = '#0b161c';
    ctx.fillRect(0, 0, this.viewW, this.viewH);

    this.camera.updateMatrixWorld(true);
    this.projViewMatrix.multiplyMatrices(this.camera.projectionMatrix, this.camera.matrixWorldInverse);

    this.drawExteriorScene(ctx);
    this.drawFloorAndHighlight(ctx, dt);

    this.faces.length = 0;
    this.emitArchitectureFaces();
    this.emitWindowGlassAndFrames();
    this.emitBoothsAndGroupTable();
    this.emitStationsAndCounters();
    this.emitCharacters();
    this.emitPendantLamps();

    this.faces.sort((a, b) => b.depth - a.depth);

    for (let i = 0; i < this.faces.length; i++) {
      const f = this.faces[i];
      if (f.tag === 'menu_sign') {
        this.drawTexturedQuad(ctx, f.pts, this.menuSignCanvas);
        continue;
      }
      if (f.tag === 'neon_sign') {
        this.drawTexturedQuad(ctx, f.pts, this.neonSignCanvas);
        continue;
      }

      if (f.alpha !== undefined && f.alpha < 1) {
        ctx.save();
        ctx.globalAlpha = f.alpha;
      }

      ctx.beginPath();
      ctx.moveTo(f.pts[0].sx, f.pts[0].sy);
      for (let j = 1; j < f.pts.length; j++) {
        ctx.lineTo(f.pts[j].sx, f.pts[j].sy);
      }
      ctx.closePath();
      ctx.fillStyle = f.fill;
      ctx.fill();

      if (f.stroke) {
        ctx.strokeStyle = f.stroke;
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      if (f.tag === 'clock_face') {
        this.drawClockHands(ctx, f.pts);
      }

      if (f.alpha !== undefined && f.alpha < 1) {
        ctx.restore();
      }
    }

    this.drawLampGlows(ctx);
    this.drawCookingSteam(ctx);
  }

  private updateWeather(dt: number): void {
    for (const r of this.exteriorRain) {
      r.x -= 0.7 * dt;
      r.y -= 8.4 * dt;
      r.z += 1.0 * dt;
      if (r.y < 0) {
        r.x = ROOM.minX - 0.35 - Math.random() * 4.5;
        r.y = 5.0 + Math.random() * 0.8;
        r.z = ROOM.minZ - 1.0 + Math.random() * (ROOM.depth + 2.0);
      }
    }

    for (const d of this.windowDrops) {
      d.v += d.speed * dt;
      d.u += 0.025 * dt;
      if (d.v > 1.05) {
        d.v = -0.08;
        d.u = Math.random();
      }
    }
  }

  private project(x: number, y: number, z: number): ProjectedPt | null {
    const e = this.projViewMatrix.elements;
    const cx = e[0] * x + e[4] * y + e[8] * z + e[12];
    const cy = e[1] * x + e[5] * y + e[9] * z + e[13];
    const cw = e[3] * x + e[7] * y + e[11] * z + e[15];
    if (cw <= 0.05) return null;
    const ndcX = cx / cw;
    const ndcY = cy / cw;
    return {
      sx: (ndcX * 0.5 + 0.5) * this.viewW,
      sy: (-ndcY * 0.5 + 0.5) * this.viewH,
      depth: cw,
    };
  }

  private shadeColor(rgb: RGB, nx: number, ny: number, nz: number, cx: number, cy: number, cz: number, unlit = false): string {
    if (unlit) {
      return `rgb(${clampByte(rgb[0])},${clampByte(rgb[1])},${clampByte(rgb[2])})`;
    }
    const ndotl = Math.max(0, nx * KEY_DIR.x + ny * KEY_DIR.y + nz * KEY_DIR.z);
    const hemi = 0.5 + 0.5 * ny;
    const hemiR = 0.36 + (0.76 - 0.36) * hemi;
    const hemiG = 0.27 + (0.88 - 0.27) * hemi;
    const hemiB = 0.22 + (0.85 - 0.22) * hemi;

    let warm = 0;
    for (let i = 0; i < LAMP_SPOTS.length; i++) {
      const lp = LAMP_SPOTS[i];
      const dx = cx - lp.x;
      const dy = cy - (lp.y - 0.7);
      const dz = cz - lp.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < 32) {
        warm += (1 - d2 / 32) * 0.24;
      }
    }
    warm = Math.min(0.45, warm);

    let neonR = 0;
    let neonG = 0;
    let neonB = 0;
    if (cx < -4.5) {
      const proximity = Math.max(0, 1 - (cx - ROOM.minX) / 5.1);
      if (cz > -0.2) {
        neonG += proximity * 0.14;
        neonB += proximity * 0.16;
      } else {
        neonR += proximity * 0.16;
        neonB += proximity * 0.11;
      }
    }

    const lightR = hemiR * 0.74 + ndotl * 0.62 + warm * 1.05 + neonR;
    const lightG = hemiG * 0.74 + ndotl * 0.56 + warm * 0.80 + neonG;
    const lightB = hemiB * 0.74 + ndotl * 0.46 + warm * 0.45 + neonB;

    return `rgb(${clampByte(rgb[0] * lightR)},${clampByte(rgb[1] * lightG)},${clampByte(rgb[2] * lightB)})`;
  }

  private emitPoly(
    verts: THREE.Vector3[],
    rgb: RGB,
    opts?: {
      doubleSided?: boolean;
      unlit?: boolean;
      alpha?: number;
      depthBias?: number;
      stroke?: boolean;
      tag?: Face3D['tag'];
    }
  ): void {
    if (verts.length < 3) return;

    this.tmpE1.subVectors(verts[1], verts[0]);
    this.tmpE2.subVectors(verts[2], verts[0]);
    this.tmpNorm.crossVectors(this.tmpE1, this.tmpE2);
    const len = this.tmpNorm.length();
    if (len < 1e-6) return;
    this.tmpNorm.divideScalar(len);

    this.tmpCent.set(0, 0, 0);
    for (let i = 0; i < verts.length; i++) {
      this.tmpCent.add(verts[i]);
    }
    this.tmpCent.divideScalar(verts.length);

    if (!opts?.doubleSided) {
      this.tmpToCam.subVectors(this.camera.position, this.tmpCent);
      if (this.tmpNorm.dot(this.tmpToCam) <= 0) return;
    }

    const pts: Array<{ sx: number; sy: number }> = [];
    let depthSum = 0;
    for (let i = 0; i < verts.length; i++) {
      const p = this.project(verts[i].x, verts[i].y, verts[i].z);
      if (!p) return;
      pts.push({ sx: p.sx, sy: p.sy });
      depthSum += p.depth;
    }

    const fill = this.shadeColor(
      rgb,
      this.tmpNorm.x,
      this.tmpNorm.y,
      this.tmpNorm.z,
      this.tmpCent.x,
      this.tmpCent.y,
      this.tmpCent.z,
      opts?.unlit
    );

    this.faces.push({
      pts,
      depth: depthSum / verts.length + (opts?.depthBias ?? 0),
      fill,
      stroke: opts?.stroke === false ? undefined : fill,
      alpha: opts?.alpha,
      tag: opts?.tag,
    });
  }

  private emitBox(
    cx: number,
    cy: number,
    cz: number,
    sx: number,
    sy: number,
    sz: number,
    rgb: RGB,
    m?: THREE.Matrix4,
    opts?: { unlit?: boolean; depthBias?: number; alpha?: number }
  ): void {
    const hx = sx * 0.5;
    const hy = sy * 0.5;
    const hz = sz * 0.5;
    const x0 = cx - hx;
    const x1 = cx + hx;
    const y0 = cy - hy;
    const y1 = cy + hy;
    const z0 = cz - hz;
    const z1 = cz + hz;

    const mk = (x: number, y: number, z: number) => {
      const v = new THREE.Vector3(x, y, z);
      if (m) v.applyMatrix4(m);
      return v;
    };

    const p000 = mk(x0, y0, z0);
    const p100 = mk(x1, y0, z0);
    const p110 = mk(x1, y1, z0);
    const p010 = mk(x0, y1, z0);
    const p001 = mk(x0, y0, z1);
    const p101 = mk(x1, y0, z1);
    const p111 = mk(x1, y1, z1);
    const p011 = mk(x0, y1, z1);

    this.emitPoly([p001, p101, p111, p011], rgb, opts);
    this.emitPoly([p100, p000, p010, p110], rgb, opts);
    this.emitPoly([p101, p100, p110, p111], rgb, opts);
    this.emitPoly([p000, p001, p011, p010], rgb, opts);
    this.emitPoly([p011, p111, p110, p010], rgb, opts);
    this.emitPoly([p000, p100, p101, p001], rgb, opts);
  }

  private emitCylinder(
    cx: number,
    cy: number,
    cz: number,
    rBot: number,
    rTop: number,
    height: number,
    segs: number,
    rgb: RGB,
    m?: THREE.Matrix4,
    opts?: { unlit?: boolean; depthBias?: number }
  ): void {
    const y0 = cy - height * 0.5;
    const y1 = cy + height * 0.5;

    const bot: THREE.Vector3[] = [];
    const top: THREE.Vector3[] = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      const vb = new THREE.Vector3(cx + rBot * ca, y0, cz - rBot * sa);
      const vt = new THREE.Vector3(cx + rTop * ca, y1, cz - rTop * sa);
      if (m) {
        vb.applyMatrix4(m);
        vt.applyMatrix4(m);
      }
      bot.push(vb);
      top.push(vt);
    }

    for (let i = 0; i < segs; i++) {
      const ni = (i + 1) % segs;
      this.emitPoly([bot[i], bot[ni], top[ni], top[i]], rgb, opts);
    }
    this.emitPoly(top, rgb, opts);
    this.emitPoly([...bot].reverse(), rgb, opts);
  }

  private emitEllipsoid(
    cx: number,
    cy: number,
    cz: number,
    rx: number,
    ry: number,
    rz: number,
    rgb: RGB,
    m?: THREE.Matrix4,
    uSegs = 8,
    vSegs = 5,
    opts?: { unlit?: boolean; depthBias?: number }
  ): void {
    const rings: THREE.Vector3[][] = [];
    for (let v = 0; v <= vSegs; v++) {
      const phi = (v / vSegs) * Math.PI;
      const sinP = Math.sin(phi);
      const cosP = Math.cos(phi);
      const ring: THREE.Vector3[] = [];
      for (let u = 0; u < uSegs; u++) {
        const theta = (u / uSegs) * Math.PI * 2;
        const p = new THREE.Vector3(
          cx + rx * sinP * Math.cos(theta),
          cy + ry * cosP,
          cz - rz * sinP * Math.sin(theta)
        );
        if (m) p.applyMatrix4(m);
        ring.push(p);
      }
      rings.push(ring);
    }

    for (let v = 0; v < vSegs; v++) {
      for (let u = 0; u < uSegs; u++) {
        const nu = (u + 1) % uSegs;
        if (v === 0) {
          this.emitPoly([rings[0][u], rings[1][u], rings[1][nu]], rgb, opts);
        } else if (v === vSegs - 1) {
          this.emitPoly([rings[v][u], rings[v + 1][u], rings[v][nu]], rgb, opts);
        } else {
          this.emitPoly([rings[v][u], rings[v + 1][u], rings[v + 1][nu], rings[v][nu]], rgb, opts);
        }
      }
    }
  }

  private drawExteriorScene(ctx: CanvasRenderingContext2D): void {
    const sx0 = ROOM.minX - 5.5;
    const sx1 = ROOM.minX;
    const sz0 = ROOM.minZ - 2.0;
    const sz1 = ROOM.maxZ + 2.0;
    const s0 = this.project(sx0, -0.02, sz0);
    const s1 = this.project(sx1, -0.02, sz0);
    const s2 = this.project(sx1, -0.02, sz1);
    const s3 = this.project(sx0, -0.02, sz1);
    if (s0 && s1 && s2 && s3) {
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(s0.sx, s0.sy);
      ctx.lineTo(s1.sx, s1.sy);
      ctx.lineTo(s2.sx, s2.sy);
      ctx.lineTo(s3.sx, s3.sy);
      ctx.closePath();
      ctx.fillStyle = '#0e161f';
      ctx.fill();
      ctx.clip();

      const cyanPulse = 0.22 + Math.sin(this.elapsed * 3.1) * 0.05;
      const pinkPulse = 0.22 + Math.sin(this.elapsed * 4.7 + 1.2) * 0.05;
      const cSpot = this.project(ROOM.minX - 2.1, -0.01, 2.8);
      if (cSpot) {
        const g = ctx.createRadialGradient(cSpot.sx, cSpot.sy, 6, cSpot.sx, cSpot.sy, 110);
        g.addColorStop(0, `rgba(50, 237, 224, ${cyanPulse})`);
        g.addColorStop(1, 'rgba(50, 237, 224, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(cSpot.sx - 120, cSpot.sy - 90, 240, 180);
      }
      const pSpot = this.project(ROOM.minX - 2.2, -0.01, -3.5);
      if (pSpot) {
        const g = ctx.createRadialGradient(pSpot.sx, pSpot.sy, 6, pSpot.sx, pSpot.sy, 110);
        g.addColorStop(0, `rgba(255, 66, 146, ${pinkPulse})`);
        g.addColorStop(1, 'rgba(255, 66, 146, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(pSpot.sx - 120, pSpot.sy - 90, 240, 180);
      }
      ctx.restore();
    }

    const nb0 = this.project(ROOM.minX - 2.8, 3.28, 0.9);
    const nb1 = this.project(ROOM.minX - 2.8, 3.28, -2.5);
    const nb2 = this.project(ROOM.minX - 2.8, 1.42, -2.5);
    const nb3 = this.project(ROOM.minX - 2.8, 1.42, 0.9);
    if (nb0 && nb1 && nb2 && nb3) {
      this.drawTexturedQuad(ctx, [nb0, nb1, nb2, nb3], this.neonSignCanvas);
    }

    this.drawGlowingSegment(ctx, ROOM.minX - 2.1, 3.1, 0.9, ROOM.minX - 2.1, 3.1, 5.1, '#4df5e8', 5);
    this.drawGlowingSegment(ctx, ROOM.minX - 2.2, 1.45, -6.0, ROOM.minX - 2.2, 1.45, -2.4, '#ff62a8', 5);

    ctx.save();
    ctx.strokeStyle = 'rgba(170, 216, 230, 0.45)';
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    for (let i = 0; i < this.exteriorRain.length; i++) {
      const r = this.exteriorRain[i];
      const a = this.project(r.x, r.y, r.z);
      const b = this.project(r.x - 0.05, r.y - 0.38, r.z + 0.07);
      if (a && b) {
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
      }
    }
    ctx.stroke();
    ctx.restore();
  }

  private drawGlowingSegment(
    ctx: CanvasRenderingContext2D,
    x1: number, y1: number, z1: number,
    x2: number, y2: number, z2: number,
    color: string,
    width: number
  ): void {
    const a = this.project(x1, y1, z1);
    const b = this.project(x2, y2, z2);
    if (!a || !b) return;
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 14;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(a.sx, a.sy);
    ctx.lineTo(b.sx, b.sy);
    ctx.stroke();
    ctx.strokeStyle = '#ffffff';
    ctx.shadowBlur = 0;
    ctx.lineWidth = Math.max(1.5, width * 0.4);
    ctx.stroke();
    ctx.restore();
  }

  private drawProjectedQuad(
    ctx: CanvasRenderingContext2D,
    x0: number, z0: number, x1: number, z1: number, y: number,
    fill: string, stroke?: string
  ): void {
    const p0 = this.project(x0, y, z0);
    const p1 = this.project(x1, y, z0);
    const p2 = this.project(x1, y, z1);
    const p3 = this.project(x0, y, z1);
    if (!p0 || !p1 || !p2 || !p3) return;
    ctx.beginPath();
    ctx.moveTo(p0.sx, p0.sy);
    ctx.lineTo(p1.sx, p1.sy);
    ctx.lineTo(p2.sx, p2.sy);
    ctx.lineTo(p3.sx, p3.sy);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
  }

  private drawFloorAndHighlight(ctx: CanvasRenderingContext2D, dt:number): void {
    const f0 = this.project(ROOM.minX, 0, ROOM.minZ);
    const f1 = this.project(ROOM.maxX, 0, ROOM.minZ);
    const f2 = this.project(ROOM.maxX, 0, ROOM.maxZ);
    const f3 = this.project(ROOM.minX, 0, ROOM.maxZ);
    if (!f0 || !f1 || !f2 || !f3) return;

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(f0.sx, f0.sy);
    ctx.lineTo(f1.sx, f1.sy);
    ctx.lineTo(f2.sx, f2.sy);
    ctx.lineTo(f3.sx, f3.sy);
    ctx.closePath();
    ctx.fillStyle = '#c9bca2';
    ctx.fill();
    ctx.clip();

    // Kitchen zone floor tint
    this.drawProjectedQuad(ctx, 0.7, ROOM.minZ + 0.25, 9.3, 3.8, 0.005, 'rgba(155, 206, 186, 0.42)');
    // Takeaway front-right lane
    this.drawProjectedQuad(ctx, 1.1, 4.25, 6.7, 7.25, 0.008, 'rgba(218, 178, 126, 0.36)');
    // Exit Cash Register & Checkout queue lane (bottom-left)
    this.drawProjectedQuad(ctx, -7.4, 4.9, -3.0, 7.1, 0.009, 'rgba(142, 224, 190, 0.42)', '#3da87e');

    // Checkout queue slot dots
    for (const slot of COUNTER_BLUEPRINTS.exit_register.queueSlots) {
      const sp = this.project(slot.x, 0.02, slot.z);
      if (sp) {
        ctx.fillStyle = '#ffd24c';
        ctx.strokeStyle = '#1e1b18';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(sp.sx, sp.sy, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }
    }

    // Terrazzo tile grid lines
    ctx.strokeStyle = 'rgba(130, 114, 92, 0.32)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let gx = ROOM.minX; gx <= ROOM.maxX + 0.05; gx += 1.6) {
      const a = this.project(gx, 0, ROOM.minZ);
      const b = this.project(gx, 0, ROOM.maxZ);
      if (a && b) {
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
      }
    }
    for (let gz = ROOM.minZ; gz <= ROOM.maxZ + 0.05; gz += 1.6) {
      const a = this.project(ROOM.minX, 0, gz);
      const b = this.project(ROOM.maxX, 0, gz);
      if (a && b) {
        ctx.moveTo(a.sx, a.sy);
        ctx.lineTo(b.sx, b.sy);
      }
    }
    ctx.stroke();

    // Warm pendant lamp pools
    for (const lp of LAMP_SPOTS) {
      const p = this.project(lp.x, 0, lp.z);
      if (p) {
        const g = ctx.createRadialGradient(p.sx, p.sy, 6, p.sx, p.sy, 110);
        g.addColorStop(0, 'rgba(255, 214, 145, 0.25)');
        g.addColorStop(1, 'rgba(255, 214, 145, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(p.sx - 120, p.sy - 100, 240, 200);
      }
    }

    // Entrance doormat
    this.drawProjectedQuad(
      ctx,
      ENTRANCE_POS.x - 0.75,
      ENTRANCE_POS.z,
      ENTRANCE_POS.x + 0.75,
      ENTRANCE_POS.z + 0.9,
      0.02,
      '#8a2822',
      '#5e1a16'
    );

    // Nearest interactable highlight ring
    const nearest = this.sim.getNearestInteractable();
    const player = this.sim.player;
    const tray = player.heldItem ? this.trayPoint.set(
      player.x + Math.sin(player.yaw)*.38, .98, player.z + Math.cos(player.yaw)*.38
    ) : undefined;
    this.handoff.frame(this.sim, nearest, dt, tray);
    if (nearest) {
      const pulse = 1 + Math.sin(this.elapsed * 6.0) * 0.06;
      const rOuter = nearest.ringRadius * 0.92 * pulse;
      const rInner = nearest.ringRadius * 0.75 * pulse;
      const segs = 28;
      ctx.beginPath();
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        const p = this.project(
          nearest.worldX + Math.cos(a) * rOuter,
          0.04,
          nearest.worldZ + Math.sin(a) * rOuter
        );
        if (p) {
          if (i === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
      }
      for (let i = segs; i >= 0; i--) {
        const a = (i / segs) * Math.PI * 2;
        const p = this.project(
          nearest.worldX + Math.cos(a) * rInner,
          0.04,
          nearest.worldZ + Math.sin(a) * rInner
        );
        if (p) ctx.lineTo(p.sx, p.sy);
      }
      ctx.closePath();
      ctx.fillStyle = 'rgba(255, 210, 90, 0.9)';
      ctx.fill();
    }

    ctx.restore();
  }

  private emitArchitectureFaces(): void {
    const backSegs = 8;
    const segW = ROOM.width / backSegs;
    for (let i = 0; i < backSegs; i++) {
      const x = ROOM.minX + (i + 0.5) * segW;
      const w = segW + 0.02;
      this.emitBox(x, 0.6, ROOM.minZ, w, 1.2, 0.24, [30, 76, 65]);
      this.emitBox(x, 1.22, ROOM.minZ + 0.02, w, 0.1, 0.28, [92, 54, 34]);
      this.emitBox(x, 2.58, ROOM.minZ - 0.02, w, 2.7, 0.18, [155, 210, 190]);
      for (let r = 1; r <= 7; r++) {
        const ty = 1.26 + r * 0.34;
        this.emitBox(x, ty, ROOM.minZ + 0.08, segW, 0.016, 0.01, [118, 168, 150], undefined, { depthBias: -0.015 });
      }
    }

    const rightSegs = 6;
    const segD = ROOM.depth / rightSegs;
    for (let i = 0; i < rightSegs; i++) {
      const z = ROOM.minZ + (i + 0.5) * segD;
      const d = segD + 0.02;
      this.emitBox(ROOM.maxX, 1.5, z, 0.22, 3.0, d, [155, 210, 190]);
      for (let r = 1; r <= 7; r++) {
        const ty = 0.25 + r * 0.36;
        this.emitBox(ROOM.maxX - 0.12, ty, z, 0.01, 0.016, segD, [118, 168, 150], undefined, { depthBias: -0.015 });
      }
    }

    this.emitBox(ROOM.centerX, 0.08, ROOM.maxZ, ROOM.width + 0.2, 0.16, 0.2, [32, 71, 61]);

    // Retro Cantonese Menu Signboard
    this.emitBox(-2.2, 2.7, ROOM.minZ + 0.08, 5.36, 1.66, 0.08, [77, 45, 26], undefined, { depthBias: -0.65 });
    this.emitPoly(
      [
        new THREE.Vector3(-4.8, 3.45, ROOM.minZ + 0.14),
        new THREE.Vector3(0.4, 3.45, ROOM.minZ + 0.14),
        new THREE.Vector3(0.4, 1.95, ROOM.minZ + 0.14),
        new THREE.Vector3(-4.8, 1.95, ROOM.minZ + 0.14),
      ],
      [255, 255, 255],
      { doubleSided: true, unlit: true, depthBias: -0.75, tag: 'menu_sign', stroke: false }
    );

    const clockMat = new THREE.Matrix4()
      .makeTranslation(3.8, 2.8, ROOM.minZ + 0.12)
      .multiply(new THREE.Matrix4().makeRotationX(Math.PI / 2));
    this.emitCylinder(0, 0, 0, 0.45, 0.45, 0.07, 14, [194, 149, 72], clockMat, { depthBias: -0.65 });
    this.emitPoly(
      this.makeClockCircleVerts(3.8, 2.8, ROOM.minZ + 0.17, 0.39, 16),
      [251, 244, 228],
      { unlit: true, depthBias: -0.75, tag: 'clock_face' }
    );
  }

  private makeClockCircleVerts(cx: number, cy: number, cz: number, r: number, segs: number): THREE.Vector3[] {
    const verts: THREE.Vector3[] = [];
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      verts.push(new THREE.Vector3(cx + Math.cos(a) * r, cy + Math.sin(a) * r, cz));
    }
    return verts;
  }

  private drawClockHands(ctx: CanvasRenderingContext2D, pts: Array<{ sx: number; sy: number }>): void {
    let cx = 0;
    let cy = 0;
    for (const p of pts) {
      cx += p.sx;
      cy += p.sy;
    }
    cx /= pts.length;
    cy /= pts.length;
    const rx = Math.hypot(pts[0].sx - cx, pts[0].sy - cy);
    const angle = -this.elapsed * 0.12 - Math.PI / 2;
    ctx.save();
    ctx.strokeStyle = '#1d1a18';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle) * rx * 0.72, cy + Math.sin(angle) * rx * 0.72);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + Math.cos(angle * 0.15) * rx * 0.48, cy + Math.sin(angle * 0.15) * rx * 0.48);
    ctx.stroke();
    ctx.restore();
  }

  private emitWindowGlassAndFrames(): void {
    this.emitPoly(
      [
        new THREE.Vector3(ROOM.minX + 0.02, 1.0, ROOM.minZ + 0.15),
        new THREE.Vector3(ROOM.minX + 0.02, 1.0, ROOM.maxZ - 0.15),
        new THREE.Vector3(ROOM.minX + 0.02, 3.42, ROOM.maxZ - 0.15),
        new THREE.Vector3(ROOM.minX + 0.02, 3.42, ROOM.minZ + 0.15),
      ],
      [42, 86, 102],
      { doubleSided: true, unlit: true, alpha: 0.34, stroke: false }
    );

    for (const d of this.windowDrops) {
      const z0 = ROOM.minZ + 0.25 + d.u * (ROOM.depth - 0.5);
      const y0 = 3.38 - d.v * 2.3;
      const y1 = Math.max(1.02, y0 - d.len * 2.2);
      const z1 = Math.min(ROOM.maxZ - 0.2, z0 + 0.05);
      const a = this.project(ROOM.minX + 0.04, y0, z0);
      const b = this.project(ROOM.minX + 0.04, y1, z1);
      if (a && b) {
        this.faces.push({
          pts: [
            { sx: a.sx, sy: a.sy },
            { sx: b.sx, sy: b.sy },
            { sx: b.sx + 1.4, sy: b.sy },
            { sx: a.sx + 1.4, sy: a.sy },
          ],
          depth: (a.depth + b.depth) * 0.5 - 0.02,
          fill: 'rgba(210, 245, 255, 0.55)',
          stroke: undefined,
        });
      }
    }

    const frameRgb: RGB = [23, 60, 51];
    const segs = 6;
    for (let i = 0; i < segs; i++) {
      const z = ROOM.minZ + (i + 0.5) * (ROOM.depth / segs);
      const d = ROOM.depth / segs + 0.02;
      this.emitBox(ROOM.minX, 0.5, z, 0.28, 1.0, d, frameRgb);
      this.emitBox(ROOM.minX, 3.65, z, 0.28, 0.48, d, frameRgb);
    }
    for (const pz of [-7.5, -4.5, -1.5, 1.5, 4.5, 7.5]) {
      this.emitBox(ROOM.minX, 2.22, pz, 0.26, 2.55, 0.18, frameRgb);
    }
  }

  private emitBoothsAndGroupTable(): void {
    const redVinyl: RGB = [194, 33, 36];
    const redTrim: RGB = [235, 217, 184];
    const darkWood: RGB = [66, 38, 25];
    const marble: RGB = [240, 232, 214];
    const chrome: RGB = [212, 218, 226];
    const brass: RGB = [212, 164, 66];

    for (const table of this.sim.tables) {
      if (!table.unlocked) continue;
      const m = new THREE.Matrix4().makeTranslation(table.pos.x, 0, table.pos.z);

      this.emitBox(0, 0.02, 0, 0.48, 0.04, 0.36, chrome, m);
      this.emitCylinder(0, 0.36, 0, 0.06, 0.06, 0.66, 8, chrome, m);
      this.emitBox(0, 0.715, 0, 1.20, 0.055, 0.68, chrome, m);
      this.emitBox(0, 0.725, 0, 1.16, 0.05, 0.64, marble, m, { depthBias: -0.005 });

      for (const zSign of [-1, 1]) {
        const bz = zSign * 0.64;
        this.emitBox(0, 0.09, bz, 1.28, 0.18, 0.46, darkWood, m);
        this.emitBox(0, 0.29, bz - zSign * 0.03, 1.26, 0.22, 0.48, redVinyl, m);
        this.emitBox(0, 0.56, bz + zSign * 0.20, 1.30, 0.76, 0.12, darkWood, m);
        this.emitBox(0, 0.64, bz + zSign * 0.14, 1.22, 0.58, 0.12, redVinyl, m);
        this.emitBox(0, 0.95, bz + zSign * 0.16, 1.28, 0.05, 0.14, redTrim, m);
      }

      if (table.customer && table.customer.status === 'eating') {
        const plate = this.handoff.position(table.customer, 0, {x:table.pos.x + 0.08,y:0.76,z:table.pos.z - 0.1});
        const dm = new THREE.Matrix4().makeTranslation(plate.x,plate.y,plate.z);
        this.emitItemVisual(table.customer.recipe, dm, -0.03);
      } else if (table.dirty) {
        this.emitCylinder(0.06, 0.77, -0.04, 0.18, 0.18, 0.03, 8, [227, 220, 200], m, { depthBias: -0.03 });
        this.emitCylinder(0.08, 0.80, -0.02, 0.15, 0.15, 0.025, 8, [125, 76, 42], m, { depthBias: -0.04 });
        this.emitBox(-0.18, 0.79, 0.08, 0.12, 0.08, 0.09, [215, 208, 192], m, { depthBias: -0.03 });
      }
    }

    // Group Table (多人枱)
    {
      const gt = GROUP_TABLE_BLUEPRINT;
      const m = new THREE.Matrix4().makeTranslation(gt.pos.x, 0, gt.pos.z);

      this.emitBox(0, 0.72, 0, 2.16, 0.05, 0.84, brass, m);
      this.emitBox(0, 0.745, 0, 2.10, 0.06, 0.78, marble, m, { depthBias: -0.005 });
      for (const lx of [-0.65, 0.65]) {
        this.emitCylinder(lx, 0.35, 0, 0.06, 0.06, 0.7, 6, chrome, m);
      }
      for (const zSign of [-1, 1]) {
        const bz = zSign * 0.66;
        this.emitBox(0, 0.11, bz, 2.15, 0.22, 0.48, darkWood, m);
        this.emitBox(0, 0.32, bz - zSign * 0.02, 2.12, 0.22, 0.5, redVinyl, m);
        this.emitBox(0, 0.62, bz + zSign * 0.18, 2.15, 0.76, 0.14, redVinyl, m);
        this.emitBox(0, 1.0, bz + zSign * 0.18, 2.16, 0.06, 0.16, redTrim, m);
      }

      const grp = this.sim.groupTable.group;
      if (grp && (grp.status === 'ordered' || grp.status === 'eating')) {
        for (let i=0;i<2;i++) {
          if (!grp.delivered[i]) continue;
          const plate = this.handoff.position(grp,i,{x:gt.pos.x + (i===0 ? -0.35 : 0.35), y:0.78,z:gt.pos.z - 0.05});
          const dm = new THREE.Matrix4().makeTranslation(plate.x,plate.y,plate.z);
          this.emitItemVisual(grp.items[i], dm, -0.03);
        }
      }
    }
  }

  private heldKey(held: HeldItem | null): string {
    if (!held) return '';
    if (held.kind === 'bag') return 'bag';
    if (held.kind === 'dish') return held.recipe;
    return held.item;
  }

  private emitStationsAndCounters(): void {
    const cabinet: RGB = [194, 227, 212];
    const jadeCabinet: RGB = [30, 92, 76];
    const darkWood: RGB = [66, 38, 25];
    const redVinyl: RGB = [194, 33, 36];
    const marble: RGB = [242, 234, 216];
    const steel: RGB = [204, 212, 220];
    const darkMetal: RGB = [60, 66, 76];
    const wood: RGB = [178, 126, 74];
    const warmGlow: RGB = [255, 209, 115];
    const bunCrust: RGB = [219, 138, 46];
    const brass: RGB = [212, 164, 66];
    const copper: RGB = [204, 122, 61];
    const curryCol: RGB = [230, 138, 0];
    const iceCol: RGB = [155, 226, 255];
    const kraft: RGB = [201, 150, 91];

    // 9 Kitchen Stations
    for (const sid of STATION_IDS) {
      const bp = STATION_BLUEPRINTS[sid];
      const st = this.sim.stations[sid];
      const m = new THREE.Matrix4().makeTranslation(bp.pos.x, 0, bp.pos.z);
      const w = bp.halfSize.x * 1.92;
      const d = bp.halfSize.z * 1.92;
      this.emitBox(0, 0.43, 0, w, 0.86, d, cabinet, m);
      this.emitBox(0, 0.89, 0, w + 0.06, 0.06, d + 0.06, sid === 'prep' ? wood : steel, m);

      if (sid === 'bakery') {
        this.emitBox(0, 1.32, 0, w * 0.85, 0.06, d * 0.78, brass, m);
        this.emitBox(0, 1.28, 0, w * 0.7, 0.04, 0.10, warmGlow, m, { unlit: true });
        for (const bz of [-0.24, 0, 0.24]) {
          this.emitEllipsoid(0, 1.0, bz, 0.11, 0.07, 0.11, bunCrust, m, 6, 4);
        }
      } else if (sid === 'kettle') {
        this.emitCylinder(0, 1.15, -0.2, 0.12, 0.09, 0.30, 8, copper, m, { depthBias: -0.01 });
        this.emitCylinder(0, 1.15, 0.2, 0.12, 0.09, 0.30, 8, copper, m, { depthBias: -0.01 });
      } else if (sid === 'espresso') {
        this.emitBox(0.08, 1.14, 0, 0.50, 0.44, 0.70, darkMetal, m);
        this.emitBox(0.08, 1.36, 0, 0.52, 0.07, 0.72, brass, m);
      } else if (sid === 'cup') {
        this.emitBox(0.24, 1.1, 0, 0.22, 0.34, 0.82, brass, m);
        for (const cz of [-0.24, 0, 0.24]) {
          this.emitCylinder(-0.04, 1.0, cz, 0.07, 0.08, 0.14, 6, marble, m);
        }
      } else if (sid === 'ice') {
        this.emitBox(0, 0.99, 0, 0.64, 0.16, 0.72, iceCol, m, { unlit: true, depthBias: -0.01 });
      } else if (sid === 'stove') {
        this.emitCylinder(-0.16, 1.06, 0, 0.22, 0.24, 0.26, 8, steel, m);
        this.emitCylinder(-0.16, 1.20, 0, 0.20, 0.20, 0.02, 8, [255, 228, 158], m, { unlit: true });
      } else if (sid === 'griddle') {
        this.emitBox(0, 0.95, 0, 0.92, 0.06, 0.60, darkMetal, m, { depthBias: -0.01 });
        this.emitBox(0.36, 1.06, -0.16, 0.24, 0.20, 0.20, steel, m);
      } else if (sid === 'curry') {
        this.emitCylinder(0, 1.04, 0, 0.24, 0.26, 0.24, 8, darkMetal, m);
        this.emitCylinder(0, 1.16, 0, 0.22, 0.22, 0.02, 8, curryCol, m, { unlit: true });
      } else if (sid === 'prep') {
        this.emitBox(-0.1, 0.94, 0, 0.72, 0.04, 0.50, [230, 190, 138], m, { depthBias: -0.01 });
        this.emitBox(0.42, 0.95, -0.22, 0.18, 0.06, 0.14, [255, 228, 77], m, { depthBias: -0.02 });
      }

      if (st.status === 'ready' && st.outputItem) {
        const dm = new THREE.Matrix4().makeTranslation(st.pos.x, 0.97, st.pos.z);
        this.emitItemVisual(this.heldKey(st.outputItem), dm, -0.03);
      }
    }

    // Exit Cash Register (出口收銀處)
    {
      const reg = COUNTER_BLUEPRINTS.exit_register;
      const m = new THREE.Matrix4().makeTranslation(reg.pos.x, 0, reg.pos.z);
      this.emitBox(0, 0.46, 0, 1.42, 0.92, 0.78, darkWood, m);
      this.emitBox(0, 0.48, 0.39, 1.36, 0.56, 0.04, jadeCabinet, m);
      this.emitBox(0, 0.80, 0.39, 1.44, 0.08, 0.05, brass, m);
      this.emitBox(0, 0.95, 0, 1.50, 0.07, 0.86, marble, m);
      this.emitBox(0, 1.15, 0, 0.46, 0.34, 0.36, brass, m, { depthBias: -0.02 });
      this.emitBox(0, 1.36, 0.04, 0.32, 0.14, 0.04, [77, 245, 168], m, { unlit: true, depthBias: -0.03 });
    }

    // Packing Bench (打包枱)
    {
      const p = COUNTER_BLUEPRINTS.packing;
      const m = new THREE.Matrix4().makeTranslation(p.pos.x, 0, p.pos.z);
      this.emitBox(0, 0.44, 0, 1.26, 0.88, 1.06, jadeCabinet, m);
      this.emitBox(0, 0.91, 0, 1.34, 0.07, 1.14, wood, m);
      this.emitBox(-0.28, 0.99, -0.15, 0.28, 0.12, 0.34, kraft, m, { depthBias: -0.02 });
      this.emitTakeawayBag(
        new THREE.Matrix4().makeTranslation(p.pos.x + 0.28, 0.95, p.pos.z + 0.1),
        -0.02
      );
    }

    // Takeaway Cashier (外賣落單)
    {
      const c = COUNTER_BLUEPRINTS.cashier;
      const m = new THREE.Matrix4().makeTranslation(c.pos.x, 0, c.pos.z);
      this.emitBox(0, 0.46, 0, 1.78, 0.92, 0.86, jadeCabinet, m);
      this.emitBox(0, 0.95, 0, 1.86, 0.07, 0.94, marble, m);
      this.emitBox(0, 0.74, 0.44, 1.80, 0.14, 0.04, brass, m);
      this.emitBox(0.38, 1.12, 0.1, 0.34, 0.28, 0.08, redVinyl, m, { depthBias: -0.02 });
    }

    // Takeaway Pickup Counter (外賣取餐)
    {
      const pk = COUNTER_BLUEPRINTS.pickup;
      const m = new THREE.Matrix4().makeTranslation(pk.pos.x, 0, pk.pos.z);
      this.emitBox(0, 0.46, 0, 1.78, 0.92, 0.86, redVinyl, m);
      this.emitBox(0, 0.95, 0, 1.86, 0.07, 0.94, marble, m);
      this.emitBox(0, 0.74, 0.44, 1.80, 0.14, 0.04, [235, 217, 184], m);
      this.emitBox(0, 1.0, 0.04, 0.95, 0.03, 0.48, brass, m, { depthBias: -0.02 });
    }

    // Discard Bin
    {
      const d = COUNTER_BLUEPRINTS.discard;
      const m = new THREE.Matrix4().makeTranslation(d.pos.x, 0, d.pos.z);
      this.emitBox(0, 0.37, 0, 0.68, 0.74, 0.68, steel, m);
      this.emitBox(0, 0.66, 0, 0.70, 0.10, 0.70, [209, 56, 46], m);
      this.emitBox(0, 0.79, 0, 0.72, 0.12, 0.72, steel, m);
      this.emitBox(0, 0.85, 0, 0.46, 0.06, 0.46, [31, 33, 38], m, { depthBias: -0.01 });
    }
  }

  private emitTakeawayBag(m: THREE.Matrix4, depthBias = -0.03): void {
    const kraft: RGB = [201, 150, 91];
    const stripe: RGB = [198, 50, 43];
    this.emitBox(0, 0.15, 0, 0.26, 0.30, 0.18, kraft, m, { depthBias });
    this.emitBox(0, 0.16, 0, 0.27, 0.07, 0.19, stripe, m, { depthBias: depthBias - 0.01 });
  }

  private emitItemVisual(itemKey: string, m: THREE.Matrix4, depthBias = -0.02): void {
    if (itemKey === 'bag') {
      this.emitTakeawayBag(m, depthBias);
      return;
    }
    const plate: RGB = [245, 242, 235];
    this.emitCylinder(0, 0.015, 0, 0.20, 0.20, 0.024, 8, plate, m, { depthBias });
    const extra = foodParts(itemKey);
    if (extra) {
      for (const [shape,color,x,y,z,w,h,d] of extra) {
        const rgb = hexToRgb(color);
        const opts = {depthBias: depthBias - .008 - y*.02};
        if (shape==='box') this.emitBox(x,y,z,w,h,d,rgb,m,opts);
        else if (shape==='dot') this.emitEllipsoid(x,y,z,w/2,h/2,d/2,rgb,m,8,5,opts);
        else this.emitCylinder(x,y,z,w*.44,w/2,h,11,rgb,m,opts);
      }
      return;
    }


    if (itemKey === 'pineapple_bun' || itemKey === 'pineapple_butter') {
      this.emitEllipsoid(0, 0.06, 0, 0.14, 0.06, 0.135, [235, 189, 107], m, 6, 4, { depthBias: depthBias - 0.01 });
      if (itemKey === 'pineapple_butter') {
        this.emitBox(0, 0.105, 0.03, 0.17, 0.045, 0.13, [252, 219, 51], m, { depthBias: depthBias - 0.015 });
      }
      this.emitEllipsoid(0, 0.14, -0.01, 0.145, 0.07, 0.135, [214, 122, 36], m, 6, 4, { depthBias: depthBias - 0.02 });
    } else if (itemKey.includes('iced') || itemKey === 'cold_milk_tea_base' || itemKey === 'lemon_tea_base') {
      const col: RGB = itemKey.includes('lemon') ? [184, 75, 24] : [212, 140, 70];
      this.emitCylinder(0, 0.13, 0, 0.075, 0.095, 0.22, 8, col, m, { depthBias: depthBias - 0.01 });
      if (itemKey.includes('iced')) {
        this.emitBox(0, 0.25, 0, 0.07, 0.05, 0.07, [214, 244, 255], m, { depthBias: depthBias - 0.02 });
      }
    } else if (itemKey === 'hot_milk_tea' || itemKey === 'yuenyeung' || itemKey === 'brewed_tea' || itemKey === 'tea_with_coffee') {
      const liquid: RGB = itemKey === 'hot_milk_tea' ? [184, 107, 46] : [96, 52, 28];
      this.emitCylinder(0, 0.10, 0, 0.08, 0.11, 0.15, 8, plate, m, { depthBias: depthBias - 0.01 });
      this.emitCylinder(0, 0.17, 0, 0.10, 0.10, 0.015, 8, liquid, m, { depthBias: depthBias - 0.02 });
    } else if (itemKey === 'luncheon_noodles' || itemKey === 'noodle_bowl' || itemKey === 'boiled_noodles') {
      const bowlCol: RGB = itemKey === 'luncheon_noodles' ? [217, 56, 46] : plate;
      this.emitCylinder(0, 0.07, 0, 0.11, 0.17, 0.11, 8, bowlCol, m, { depthBias: depthBias - 0.01 });
      this.emitCylinder(0, 0.13, 0, 0.15, 0.15, 0.025, 8, [245, 200, 76], m, { depthBias: depthBias - 0.015 });
      if (itemKey === 'luncheon_noodles') {
        this.emitBox(-0.05, 0.155, 0, 0.09, 0.025, 0.07, [232, 107, 107], m, { depthBias: depthBias - 0.02 });
      }
    } else if (itemKey === 'french_toast' || itemKey === 'fried_toast' || itemKey === 'egg_bread' || itemKey === 'toasted_bread') {
      const col: RGB = itemKey === 'egg_bread' ? [255, 228, 107] : [217, 132, 34];
      this.emitBox(0, 0.07, 0, 0.20, 0.07, 0.18, col, m, { depthBias: depthBias - 0.01 });
      if (itemKey === 'french_toast') {
        this.emitBox(0, 0.115, 0, 0.07, 0.025, 0.07, [255, 228, 77], m, { depthBias: depthBias - 0.02 });
      }
    } else if (itemKey === 'club_sandwich' || itemKey === 'assembled_sandwich') {
      this.emitBox(0, 0.06, 0, 0.20, 0.04, 0.16, [235, 192, 120], m, { depthBias: depthBias - 0.01 });
      this.emitBox(0, 0.09, 0, 0.19, 0.025, 0.15, [76, 175, 80], m, { depthBias: depthBias - 0.015 });
      this.emitBox(0, 0.12, 0, 0.20, 0.04, 0.16, [235, 192, 120], m, { depthBias: depthBias - 0.02 });
    } else {
      for (const bx of [-0.06, 0, 0.06]) {
        this.emitEllipsoid(bx, 0.07, 0, 0.045, 0.045, 0.045, [242, 169, 0], m, 6, 4, { depthBias: depthBias - 0.01 });
      }
    }
  }

  private emitCharacters(): void {
    this.emitShadowDisc(this.sim.player.x, this.sim.player.z, 0.36);
    this.emitWaiterCharacter();

    for (const table of this.sim.tables) {
      const c = table.customer;
      if (!c) continue;
      const isSeated = c.status === 'waiting_order' || c.status === 'ordered' || c.status === 'eating';
      if (!isSeated) this.emitShadowDisc(c.pos.x, c.pos.z, 0.34);
      this.emitCustomerCharacter(
        c.pos.x,
        isSeated ? -0.18 : 0,
        c.pos.z,
        c.yaw,
        isSeated,
        c.status === 'waiting_order',
        c.walkPhase,
        hexToRgb(c.shirtColor),
        hexToRgb(c.hairColor)
      );
    }

    const grp = this.sim.groupTable.group;
    if (grp) {
      const isSeated = grp.status === 'waiting_order' || grp.status === 'ordered' || grp.status === 'eating';
      grp.members.forEach((m, idx) => {
        const mx = grp.pos.x + m.offsetX;
        const mz = grp.pos.z + (isSeated ? 0 : idx * 0.35);
        if (!isSeated) this.emitShadowDisc(mx, mz, 0.32);
        this.emitCustomerCharacter(
          mx,
          isSeated ? -0.18 : 0,
          mz,
          grp.yaw,
          isSeated,
          grp.status === 'waiting_order' && idx === 0,
          grp.walkPhase + idx * 1.2,
          hexToRgb(m.shirtColor),
          hexToRgb(m.hairColor)
        );
      });
    }

    // Checkout queue customers at Exit Cash Register
    for (const bill of this.sim.checkoutQueue) {
      const standing = bill.status === 'waiting_checkout';
      bill.members.forEach((m, idx) => {
        const mx = bill.pos.x + m.offsetX;
        const mz = bill.pos.z + (idx === 1 ? 0.25 : 0);
        this.emitShadowDisc(mx, mz, 0.33);
        this.emitCustomerCharacter(
          mx,
          0,
          mz,
          bill.yaw,
          false,
          bill.status === 'waiting_checkout' && bill.queueSlot === 0 && idx === 0,
          standing ? 0 : bill.walkPhase + idx * 1.1,
          hexToRgb(m.shirtColor),
          hexToRgb(m.hairColor)
        );
      });
    }

    for (const tw of this.sim.takeawayCustomers) {
      this.emitShadowDisc(tw.pos.x, tw.pos.z, 0.34);
      const standing = tw.status === 'waiting_order' || tw.status === 'waiting_pickup';
      this.emitCustomerCharacter(
        tw.pos.x,
        0,
        tw.pos.z,
        tw.yaw,
        false,
        tw.status === 'waiting_order',
        standing ? 0 : tw.walkPhase,
        hexToRgb(tw.shirtColor),
        hexToRgb(tw.hairColor)
      );
    }
  }

  private emitShadowDisc(wx: number, wz: number, radius: number): void {
    const verts: THREE.Vector3[] = [];
    const segs = 10;
    for (let i = 0; i < segs; i++) {
      const a = (i / segs) * Math.PI * 2;
      verts.push(new THREE.Vector3(wx + Math.cos(a) * radius, 0.015, wz - Math.sin(a) * radius));
    }
    this.emitPoly(verts, [20, 16, 14], { unlit: true, alpha: 0.28, depthBias: 0.25, stroke: false });
  }

  private emitWaiterCharacter(): void {
    const p = this.sim.player;
    const rootM = new THREE.Matrix4()
      .makeTranslation(p.x, 0, p.z)
      .multiply(new THREE.Matrix4().makeRotationY(p.yaw));

    const skin: RGB = [240, 194, 158];
    const shirt: RGB = [245, 242, 232];
    const apron: RGB = [194, 41, 41];
    const pants: RGB = [36, 46, 66];
    const shoe: RGB = [23, 20, 20];
    const hair: RGB = [23, 20, 26];
    const eye: RGB = [15, 15, 20];
    const bowtie: RGB = [217, 56, 46];
    const chrome: RGB = [214, 219, 227];

    const swing = p.isMoving ? Math.sin(p.walkPhase) * 0.55 : 0;
    const holding = p.heldItem !== null;

    this.emitBox(0, 0.92, 0, 0.46, 0.48, 0.28, shirt, rootM);
    this.emitBox(0, 0.68, 0, 0.44, 0.14, 0.26, pants, rootM);
    this.emitBox(0, 0.78, 0.145, 0.40, 0.44, 0.04, apron, rootM);
    this.emitBox(0, 1.14, 0.155, 0.14, 0.06, 0.04, bowtie, rootM);

    this.emitEllipsoid(0, 1.40, 0, 0.22, 0.22, 0.21, skin, rootM, 7, 4);
    this.emitEllipsoid(0, 1.45, -0.03, 0.23, 0.19, 0.22, hair, rootM, 7, 4);
    this.emitBox(0.075, 1.41, 0.19, 0.04, 0.04, 0.03, eye, rootM, { unlit: true });
    this.emitBox(-0.075, 1.41, 0.19, 0.04, 0.04, 0.03, eye, rootM, { unlit: true });

    const legLM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(0.11, 0.62, 0))
      .multiply(new THREE.Matrix4().makeRotationX(swing));
    this.emitBox(0, -0.26, 0, 0.15, 0.50, 0.16, pants, legLM);
    this.emitBox(0, -0.56, 0.04, 0.15, 0.10, 0.24, shoe, legLM);

    const legRM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(-0.11, 0.62, 0))
      .multiply(new THREE.Matrix4().makeRotationX(-swing));
    this.emitBox(0, -0.26, 0, 0.15, 0.50, 0.16, pants, legRM);
    this.emitBox(0, -0.56, 0.04, 0.15, 0.10, 0.24, shoe, legRM);

    const armLRot = holding ? -0.82 : -swing * 0.6;
    const armRRot = holding ? -0.82 : swing * 0.6;
    const armLM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(0.28, 1.12, 0))
      .multiply(new THREE.Matrix4().makeRotationX(armLRot));
    this.emitBox(0.02, -0.18, 0, 0.12, 0.38, 0.12, shirt, armLM);

    const armRM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(-0.28, 1.12, 0))
      .multiply(new THREE.Matrix4().makeRotationX(armRRot));
    this.emitBox(-0.02, -0.18, 0, 0.12, 0.38, 0.12, shirt, armRM);

    if (p.heldItem) {
      const trayM = rootM.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.96, 0.38));
      this.emitCylinder(0, 0, 0, 0.24, 0.24, 0.025, 8, chrome, trayM, { depthBias: -0.02 });
      const itemM = trayM.clone().multiply(new THREE.Matrix4().makeTranslation(0, 0.02, 0));
      this.emitItemVisual(this.heldKey(p.heldItem), itemM, -0.03);
    }
  }

  private emitCustomerCharacter(
    x: number, y: number, z: number, yaw: number,
    isSeated: boolean, waving: boolean, walkPhase: number,
    shirt: RGB, hair: RGB
  ): void {
    const rootM = new THREE.Matrix4()
      .makeTranslation(x, y, z)
      .multiply(new THREE.Matrix4().makeRotationY(yaw));

    const skin: RGB = [237, 196, 163];
    const pants: RGB = [51, 56, 71];
    const shoe: RGB = [41, 31, 26];
    const eye: RGB = [15, 15, 20];

    this.emitBox(0, 0.90, 0, 0.44, 0.48, 0.27, shirt, rootM);
    this.emitBox(0, 0.66, 0, 0.42, 0.14, 0.26, pants, rootM);

    this.emitEllipsoid(0, 1.37, 0, 0.205, 0.21, 0.195, skin, rootM, 7, 4);
    this.emitEllipsoid(0, 1.42, -0.03, 0.218, 0.18, 0.215, hair, rootM, 7, 4);
    this.emitBox(0.07, 1.38, 0.185, 0.036, 0.036, 0.025, eye, rootM, { unlit: true });
    this.emitBox(-0.07, 1.38, 0.185, 0.036, 0.036, 0.025, eye, rootM, { unlit: true });

    const cSwing = isSeated ? 0 : Math.sin(walkPhase) * 0.55;
    const legRot = isSeated ? -Math.PI / 2 : cSwing;
    const legRRot = isSeated ? -Math.PI / 2 : -cSwing;

    const legLM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(0.11, 0.60, 0))
      .multiply(new THREE.Matrix4().makeRotationX(legRot));
    this.emitBox(0, -0.25, 0, 0.15, 0.48, 0.15, pants, legLM);
    this.emitBox(0, -0.54, 0.04, 0.15, 0.09, 0.23, shoe, legLM);

    const legRM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(-0.11, 0.60, 0))
      .multiply(new THREE.Matrix4().makeRotationX(legRRot));
    this.emitBox(0, -0.25, 0, 0.15, 0.48, 0.15, pants, legRM);
    this.emitBox(0, -0.54, 0.04, 0.15, 0.09, 0.23, shoe, legRM);

    const armLRot = waving ? -2.2 + Math.sin(this.elapsed * 5) * 0.15 : isSeated ? -0.4 : -cSwing * 0.6;
    const armRRot = isSeated ? -0.4 : cSwing * 0.6;

    const armLM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(0.27, 1.10, 0))
      .multiply(new THREE.Matrix4().makeRotationX(armLRot));
    this.emitBox(0.02, -0.19, 0, 0.11, 0.42, 0.12, shirt, armLM);

    const armRM = rootM.clone()
      .multiply(new THREE.Matrix4().makeTranslation(-0.27, 1.10, 0))
      .multiply(new THREE.Matrix4().makeRotationX(armRRot));
    this.emitBox(-0.02, -0.19, 0, 0.11, 0.42, 0.12, shirt, armRM);
  }

  private emitPendantLamps(): void {
    const jade: RGB = [31, 107, 71];
    const brass: RGB = [199, 158, 66];
    const bulb: RGB = [255, 232, 162];
    for (const lp of LAMP_SPOTS) {
      const m = new THREE.Matrix4().makeTranslation(lp.x, lp.y, lp.z);
      this.emitCylinder(0, 0.45, 0, 0.015, 0.015, 0.9, 6, brass, m);
      this.emitCylinder(0, -0.07, 0, 0.28, 0.07, 0.16, 8, jade, m);
      this.emitEllipsoid(0, -0.13, 0, 0.065, 0.065, 0.065, bulb, m, 6, 4, { unlit: true });
    }
  }

  private drawLampGlows(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    for (const lp of LAMP_SPOTS) {
      const p = this.project(lp.x, lp.y - 0.15, lp.z);
      if (!p) continue;
      const g = ctx.createRadialGradient(p.sx, p.sy, 2, p.sx, p.sy, 28);
      g.addColorStop(0, 'rgba(255, 224, 140, 0.42)');
      g.addColorStop(1, 'rgba(255, 224, 140, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(p.sx, p.sy, 28, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  private drawCookingSteam(ctx: CanvasRenderingContext2D): void {
    ctx.save();
    for (const sid of STATION_IDS) {
      const st = this.sim.stations[sid];
      if (st.status !== 'cooking') continue;
      for (let i = 0; i < 3; i++) {
        const phase = (this.elapsed * 1.4 + i * 0.33) % 1;
        const wx = st.pos.x + Math.sin(this.elapsed * 3 + i) * 0.12;
        const wy = 1.15 + phase * 0.72;
        const wz = st.pos.z + (i - 1) * 0.14;
        const p = this.project(wx, wy, wz);
        if (!p) continue;
        ctx.fillStyle = `rgba(255, 245, 220, ${(1 - phase) * 0.42})`;
        ctx.beginPath();
        ctx.arc(p.sx, p.sy, 4.5 + phase * 7, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  private drawTexturedQuad(
    ctx: CanvasRenderingContext2D,
    pts: Array<{ sx: number; sy: number }>,
    img: HTMLCanvasElement
  ): void {
    if (pts.length < 4) return;
    const [p0, p1, p2, p3] = pts;
    const w = img.width;
    const h = img.height;

    const drawTri = (
      x0: number, y0: number, u0: number, v0: number,
      x1: number, y1: number, u1: number, v1: number,
      x2: number, y2: number, u2: number, v2: number
    ) => {
      const denom = u0 * (v1 - v2) + u1 * (v2 - v0) + u2 * (v0 - v1);
      if (Math.abs(denom) < 1e-4) return;
      const a = (x0 * (v1 - v2) + x1 * (v2 - v0) + x2 * (v0 - v1)) / denom;
      const b = (y0 * (v1 - v2) + y1 * (v2 - v0) + y2 * (v0 - v1)) / denom;
      const c = (x0 * (u2 - u1) + x1 * (u0 - u2) + x2 * (u1 - u0)) / denom;
      const d = (y0 * (u2 - u1) + y1 * (u0 - u2) + y2 * (u1 - u0)) / denom;
      const e = (x0 * (u1 * v2 - u2 * v1) + x1 * (u2 * v0 - u0 * v2) + x2 * (u0 * v1 - u1 * v0)) / denom;
      const f = (y0 * (u1 * v2 - u2 * v1) + y1 * (u2 * v0 - u0 * v2) + y2 * (u0 * v1 - u1 * v0)) / denom;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.clip();
      ctx.transform(a, b, c, d, e, f);
      ctx.drawImage(img, 0, 0);
      ctx.restore();
    };

    drawTri(p0.sx, p0.sy, 0, 0, p1.sx, p1.sy, w, 0, p2.sx, p2.sy, w, h);
    drawTri(p0.sx, p0.sy, 0, 0, p2.sx, p2.sy, w, h, p3.sx, p3.sy, 0, h);
  }

  public refreshLocalizedSigns(): void {
    drawMenuSignCanvas(this.menuSignCanvas);
    drawNeonSignCanvas(this.neonSignCanvas);
  }

  private createMenuSignCanvas(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 192;
    drawMenuSignCanvas(c);
    return c;
  }

  private createNeonSignCanvas(): HTMLCanvasElement {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 256;
    drawNeonSignCanvas(c);
    return c;
  }
}
