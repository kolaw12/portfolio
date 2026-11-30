"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { SITE_PROFILE } from "@/data/siteData";

interface LanyardCardProps {
  anchor?: number;
  className?: string;
  caption?: string;
  intro?: boolean;
}

const SEGMENTS = 4;
const NODE_INV_MASS = 20;
const SUBSTEP_DT = 1 / 480;
const SOLVER_ITERS = 2;
const STRAP_SAMPLES = 56;
const FOV = 24;
const STRAP_WIDTH = 0.24;
const RING_RADIUS = 0.095;
const RING_TUBE = 0.0135;
const CLASP_RING_R = 0.036;
const STRAP_PROFILE_U = [0, 0.08, 0.92, 1];
const STRAP_PROFILE_ANG = [-0.95, -0.28, 0.28, 0.95];

function drawRoundedRectPath(
  shape: THREE.Shape | THREE.Path,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  const rad = Math.max(0, Math.min(r, w / 2, h / 2));
  const c = rad * 0.4477;
  shape.moveTo(x + rad, y);
  shape.lineTo(x + w - rad, y);
  shape.bezierCurveTo(x + w - c, y, x + w, y + c, x + w, y + rad);
  shape.lineTo(x + w, y + h - rad);
  shape.bezierCurveTo(x + w, y + h - c, x + w - c, y + h, x + w - rad, y + h);
  shape.lineTo(x + rad, y + h);
  shape.bezierCurveTo(x + c, y + h, x, y + h - c, x, y + h - rad);
  shape.lineTo(x, y + rad);
  shape.bezierCurveTo(x, y + c, x + c, y, x + rad, y);
}

function paintCardFront(canvas: HTMLCanvasElement, portrait: HTMLImageElement | null) {
  const w = 800;
  const h = 1125;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Deep obsidian base with warm ember corner glow
  ctx.fillStyle = "#111011";
  ctx.fillRect(0, 0, w, h);

  const emberGrad = ctx.createRadialGradient(w * 0.5, h * 0.52, 40, w * 0.5, h * 0.52, 520);
  emberGrad.addColorStop(0, "rgba(255, 90, 31, 0.42)");
  emberGrad.addColorStop(0.55, "rgba(58, 13, 6, 0.35)");
  emberGrad.addColorStop(1, "rgba(11, 11, 12, 0)");
  ctx.fillStyle = emberGrad;
  ctx.fillRect(0, 0, w, h);

  // Subtle top header bar
  ctx.fillStyle = "rgba(242, 239, 234, 0.52)";
  ctx.font = '600 22px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("ENGINEER PASS · 2026", 54, 152);

  // Status dot
  ctx.fillStyle = "#ff5a1f";
  ctx.beginPath();
  ctx.arc(w - 66, 144, 8, 0, Math.PI * 2);
  ctx.fill();

  // Portrait frame
  const px = 54;
  const py = 190;
  const pw = w - 108;
  const ph = 590;
  ctx.save();
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 28);
  ctx.clip();

  const photoBg = ctx.createLinearGradient(px, py, px, py + ph);
  photoBg.addColorStop(0, "#3a0d06");
  photoBg.addColorStop(0.65, "#ff5a1f");
  photoBg.addColorStop(1, "#ffb38a");
  ctx.fillStyle = photoBg;
  ctx.fillRect(px, py, pw, ph);

  if (portrait && portrait.naturalWidth > 0) {
    const scale = Math.max(pw / portrait.naturalWidth, ph / portrait.naturalHeight);
    const dw = portrait.naturalWidth * scale;
    const dh = portrait.naturalHeight * scale;
    ctx.drawImage(portrait, px + (pw - dw) / 2, py + (ph - dh) * 0.25, dw, dh);
  }

  // Subtle bottom vignette over portrait
  const vig = ctx.createLinearGradient(0, py + ph * 0.55, 0, py + ph);
  vig.addColorStop(0, "rgba(11,11,12,0)");
  vig.addColorStop(1, "rgba(11,11,12,0.58)");
  ctx.fillStyle = vig;
  ctx.fillRect(px, py, pw, ph);
  ctx.restore();

  // Hairline frame stroke
  ctx.strokeStyle = "rgba(255, 179, 138, 0.28)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(px, py, pw, ph, 28);
  ctx.stroke();

  // Name & role
  ctx.fillStyle = "#f2efea";
  ctx.font = '500 66px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("Moses", 54, 868);
  ctx.fillStyle = "rgba(242, 239, 234, 0.62)";
  ctx.font = '500 66px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("Kolawole", 54, 932);

  // Hairline rule
  ctx.fillStyle = "rgba(242, 239, 234, 0.16)";
  ctx.fillRect(54, 964, w - 108, 2);

  // Footer metadata
  ctx.fillStyle = "#ffb38a";
  ctx.font = '500 24px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("ML & FULL-STACK ENGINEER", 54, 1018);

  ctx.fillStyle = "rgba(242, 239, 234, 0.56)";
  ctx.font = '400 22px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("LAGOS, NIGERIA", 54, 1054);

  // Minimal barcode accent bottom-right
  const bx = w - 196;
  const by = 995;
  const bars = [4, 2, 6, 3, 2, 5, 2, 4, 7, 2, 3, 5, 2, 4, 2, 6, 3];
  let cx = bx;
  ctx.fillStyle = "rgba(242, 239, 234, 0.55)";
  for (let i = 0; i < bars.length; i++) {
    ctx.fillRect(cx, by, bars[i], 58);
    cx += bars[i] + 4;
  }
}

function paintCardBack(canvas: HTMLCanvasElement) {
  const w = 800;
  const h = 1125;
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#efede8";
  ctx.fillRect(0, 0, w, h);

  // Soft warm accent arc
  const grad = ctx.createRadialGradient(w * 0.85, h * 0.88, 20, w * 0.85, h * 0.88, 520);
  grad.addColorStop(0, "rgba(255, 90, 31, 0.22)");
  grad.addColorStop(1, "rgba(255, 90, 31, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#57524c";
  ctx.font = '600 22px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("CREDENTIALS · STACK", 58, 162);

  ctx.fillStyle = "#111111";
  ctx.font = '500 54px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("Research to", 58, 250);
  ctx.fillText("production AI.", 58, 312);

  const items = [
    ["FOCUS", "Agentic AI · RAG · Computer Vision"],
    ["STACK", "PyTorch · Next.js 15 · FastAPI · Docker"],
    ["CURRENT", "Nupat Technology · Independent Studio"],
    ["EDUCATION", "B.Sc. Computer Science (2:1) · OOU"],
    ["EMAIL", SITE_PROFILE.email],
    ["GITHUB", "github.com/kolaw12"],
  ];

  let y = 408;
  for (const [label, val] of items) {
    ctx.fillStyle = "rgba(17, 17, 17, 0.14)";
    ctx.fillRect(58, y - 34, w - 116, 2);

    ctx.fillStyle = "#ff5a1f";
    ctx.font = '600 18px "Helvetica Neue", Helvetica, Arial, sans-serif';
    ctx.fillText(label, 58, y);

    ctx.fillStyle = "#111111";
    ctx.font = '500 26px "Helvetica Neue", Helvetica, Arial, sans-serif';
    ctx.fillText(val, 58, y + 36);
    y += 96;
  }

  // Stylized signature mark at bottom
  ctx.fillStyle = "#111111";
  ctx.font = '600 32px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("MOSES©", 58, h - 68);

  ctx.fillStyle = "#57524c";
  ctx.font = '500 20px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.fillText("LAGOS · WAT", w - 196, h - 68);
}

function paintStrapTexture(canvas: HTMLCanvasElement) {
  canvas.width = 192;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  ctx.fillStyle = "#151415";
  ctx.fillRect(0, 0, 192, 512);

  // Subtle woven ribs
  ctx.fillStyle = "rgba(255, 255, 255, 0.045)";
  for (let y = 0; y < 512; y += 4) {
    ctx.fillRect(0, y, 192, 1);
  }
  // Edge stitching
  ctx.fillStyle = "rgba(255, 179, 138, 0.25)";
  for (let y = 0; y < 512; y += 14) {
    ctx.fillRect(14, y, 2, 8);
    ctx.fillRect(176, y, 2, 8);
  }

  // Subtle repeated woven brand text along strap
  ctx.save();
  ctx.translate(96, 256);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = "rgba(242, 239, 234, 0.24)";
  ctx.font = '600 24px "Helvetica Neue", Helvetica, Arial, sans-serif';
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("MOSES KOLAWOLE  ·  AI & ML  ·", 0, 0);
  ctx.restore();
}

export function LanyardCard({
  anchor = 0.74,
  className = "",
  caption = "drag / click to flip",
  intro = true,
}: LanyardCardProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const captionRef = useRef<HTMLParagraphElement | null>(null);
  const anchorRef = useRef(anchor);
  anchorRef.current = anchor;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;

    const dom = renderer.domElement;
    dom.className = "lanyard-canvas";
    dom.setAttribute("aria-hidden", "true");
    container.appendChild(dom);

    const scene = new THREE.Scene();

    // Studio environment reflection map
    const envScene = new THREE.Scene();
    envScene.background = new THREE.Color(0x09090a);
    const panelGeo = new THREE.PlaneGeometry(1, 1);
    const envMats: THREE.MeshBasicMaterial[] = [];
    const addLightPanel = (
      intensity: number,
      pos: [number, number, number],
      scale: [number, number],
      rotZ = 0
    ) => {
      const m = new THREE.MeshBasicMaterial({
        color: new THREE.Color(intensity, intensity, intensity),
        side: THREE.DoubleSide,
      });
      envMats.push(m);
      const mesh = new THREE.Mesh(panelGeo, m);
      mesh.position.set(...pos);
      mesh.scale.set(scale[0], scale[1], 1);
      mesh.lookAt(0, 0, 0);
      mesh.rotateZ(rotZ);
      envScene.add(mesh);
    };
    addLightPanel(2.6, [0, 4.5, 8], [9, 4]);
    addLightPanel(5.2, [-5.5, 0.5, 7], [0.9, 14]);
    addLightPanel(3.8, [5, -0.5, 8], [0.6, 14]);
    addLightPanel(2.8, [0, -1, 9], [24, 0.35], Math.PI / 3);
    addLightPanel(1.2, [0, 6, -6], [12, 4]);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envRT = pmrem.fromScene(envScene, 0.035);
    scene.environment = envRT.texture;
    pmrem.dispose();
    panelGeo.dispose();
    envMats.forEach((m) => m.dispose());

    const camera = new THREE.PerspectiveCamera(FOV, 1, 0.1, 200);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.5);
    keyLight.position.set(-2.5, 4, 6);
    const fillLight = new THREE.DirectionalLight(0xffd2b8, 0.5);
    fillLight.position.set(3, -1, 4);
    scene.add(keyLight, fillLight);

    // Card dimensions
    const cardW = 1.6;
    const cardH = 2.25;
    const cardR = 0.14;
    const slotW = 0.34;
    const slotH = 0.07;
    const slotY = cardH / 2 - 0.13;
    const ringY = cardH / 2 - 0.055;
    const hangY = ringY + RING_RADIUS;
    const depth = 0.018;
    const bevel = 0.007;

    // Extruded card body with punched lanyard slot
    const cardShape = new THREE.Shape();
    drawRoundedRectPath(
      cardShape,
      -cardW / 2 + bevel,
      -cardH / 2 + bevel,
      cardW - bevel * 2,
      cardH - bevel * 2,
      Math.max(cardR - bevel, 0.01)
    );
    const hole = new THREE.Path();
    drawRoundedRectPath(
      hole,
      -slotW / 2 - bevel,
      slotY - slotH / 2 - bevel,
      slotW + bevel * 2,
      slotH + bevel * 2,
      slotH / 2 + bevel
    );
    cardShape.holes.push(hole);

    const bodyGeo = new THREE.ExtrudeGeometry(cardShape, {
      depth,
      bevelEnabled: true,
      bevelThickness: bevel,
      bevelSize: bevel,
      bevelSegments: 5,
      curveSegments: 24,
    });
    bodyGeo.translate(0, 0, -depth / 2);

    const faceGeo = new THREE.ShapeGeometry(cardShape, 24);
    const posAttr = faceGeo.getAttribute("position");
    const uvAttr = faceGeo.getAttribute("uv");
    for (let i = 0; i < posAttr.count; i++) {
      uvAttr.setXY(
        i,
        (posAttr.getX(i) + cardW / 2) / cardW,
        (posAttr.getY(i) + cardH / 2) / cardH
      );
    }
    uvAttr.needsUpdate = true;

    const frontCanvas = document.createElement("canvas");
    const backCanvas = document.createElement("canvas");
    const strapCanvas = document.createElement("canvas");
    paintCardFront(frontCanvas, null);
    paintCardBack(backCanvas);
    paintStrapTexture(strapCanvas);

    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    const frontTex = new THREE.CanvasTexture(frontCanvas);
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = maxAniso;

    const backTex = new THREE.CanvasTexture(backCanvas);
    backTex.colorSpace = THREE.SRGBColorSpace;
    backTex.anisotropy = maxAniso;

    const strapTex = new THREE.CanvasTexture(strapCanvas);
    strapTex.colorSpace = THREE.SRGBColorSpace;
    strapTex.wrapS = THREE.ClampToEdgeWrapping;
    strapTex.wrapT = THREE.RepeatWrapping;
    strapTex.anisotropy = maxAniso;

    // Load portrait onto front canvas
    let alive = true;
    const portraitImg = new Image();
    portraitImg.crossOrigin = "anonymous";
    portraitImg.onload = () => {
      if (!alive) return;
      paintCardFront(frontCanvas, portraitImg);
      frontTex.needsUpdate = true;
      wake();
    };
    portraitImg.src = SITE_PROFILE.portrait;

    const frontMat = new THREE.MeshPhysicalMaterial({
      map: frontTex,
      roughness: 0.36,
      metalness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });
    const backMat = new THREE.MeshPhysicalMaterial({
      map: backTex,
      roughness: 0.42,
      metalness: 0.02,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const bodyMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1c1a19"),
      roughness: 0.3,
      metalness: 0.1,
      clearcoat: 1,
      clearcoatRoughness: 0.08,
    });
    const metalMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#d9dce2"),
      metalness: 1,
      roughness: 0.16,
    });
    const strapMat = new THREE.MeshPhysicalMaterial({
      map: strapTex,
      roughness: 0.72,
      sheen: 1,
      sheenRoughness: 0.45,
      sheenColor: new THREE.Color(0.32, 0.3, 0.3),
      side: THREE.DoubleSide,
    });

    const cardGroup = new THREE.Group();
    const bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    const frontMesh = new THREE.Mesh(faceGeo, frontMat);
    frontMesh.position.z = 0.0166;
    const backGeo = faceGeo.clone();
    const backMesh = new THREE.Mesh(backGeo, backMat);
    backMesh.rotation.y = Math.PI;
    backMesh.position.z = -0.0166;

    const ringGeo = new THREE.TorusGeometry(RING_RADIUS, RING_TUBE, 16, 60);
    const ringMesh = new THREE.Mesh(ringGeo, metalMat);
    ringMesh.rotation.y = Math.PI / 2 - 0.7;
    ringMesh.position.set(0, ringY, 0);

    cardGroup.add(bodyMesh, frontMesh, backMesh, ringMesh);
    scene.add(cardGroup);

    // Strap ribbon mesh
    const strapGeo = new THREE.BufferGeometry();
    const cols = STRAP_PROFILE_U.length;
    strapGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(STRAP_SAMPLES * cols * 3), 3)
    );
    strapGeo.setAttribute(
      "normal",
      new THREE.BufferAttribute(new Float32Array(STRAP_SAMPLES * cols * 3), 3)
    );
    strapGeo.setAttribute(
      "uv",
      new THREE.BufferAttribute(new Float32Array(STRAP_SAMPLES * cols * 2), 2)
    );
    const indices: number[] = [];
    for (let r = 0; r < STRAP_SAMPLES - 1; r++) {
      for (let c = 0; c < cols - 1; c++) {
        const idx = r * cols + c;
        indices.push(idx, idx + cols, idx + 1, idx + 1, idx + cols, idx + cols + 1);
      }
    }
    strapGeo.setIndex(indices);
    const strapMesh = new THREE.Mesh(strapGeo, strapMat);
    strapMesh.frustumCulled = false;
    scene.add(strapMesh);

    // Clasp hardware
    const claspGroup = new THREE.Group();
    const clipShape = new THREE.Shape();
    const clipW = STRAP_WIDTH * 1.18;
    drawRoundedRectPath(clipShape, -clipW / 2 + 0.014, -0.061, clipW - 0.028, 0.122, 0.024);
    const clipGeo = new THREE.ExtrudeGeometry(clipShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 5,
      curveSegments: 10,
    });
    clipGeo.translate(0, 0, -0.01);
    const clipMesh = new THREE.Mesh(clipGeo, metalMat);
    clipMesh.position.y = 0.107;
    const claspRingGeo = new THREE.TorusGeometry(CLASP_RING_R, 0.0105, 14, 36);
    const claspRingMesh = new THREE.Mesh(claspRingGeo, metalMat);
    claspGroup.add(clipMesh, claspRingMesh);
    scene.add(claspGroup);

    // Physics state
    const nodes = Array.from({ length: SEGMENTS + 1 }, () => new THREE.Vector3());
    const prevNodes = Array.from({ length: SEGMENTS + 1 }, () => new THREE.Vector3());
    const velocities = Array.from({ length: SEGMENTS + 1 }, () => new THREE.Vector3());
    const segLengths = new Float64Array(SEGMENTS);
    const impulses = new Float64Array(SEGMENTS);

    const body = {
      position: new THREE.Vector3(),
      previous: new THREE.Vector3(),
      velocity: new THREE.Vector3(),
      quaternion: new THREE.Quaternion(),
      previousQuaternion: new THREE.Quaternion(),
      angular: new THREE.Vector3(),
      mass: 1,
      inverseInertia: new THREE.Vector3(
        12 / (cardH * cardH + 0.032 * 0.032),
        12 / (cardW * cardW + 0.032 * 0.032),
        12 / (cardW * cardW + cardH * cardH)
      ),
      hang: new THREE.Vector3(0, hangY, 0),
    };

    const anchorPos = new THREE.Vector3();
    let restLen = 1;
    let turnTarget = 0;
    let twist = 0;
    let twistRaw = 0;
    let calm = 0;
    let grab: {
      local: THREE.Vector3;
      rotation: THREE.Quaternion;
      reach: number;
      from: THREE.Vector3;
      target: THREE.Vector3;
    } | null = null;
    let tapInfo: { x: number; y: number; time: number; point: THREE.Vector3 } | null = null;

    const tmp = {
      a: new THREE.Vector3(),
      b: new THREE.Vector3(),
      c: new THREE.Vector3(),
      d: new THREE.Vector3(),
      e: new THREE.Vector3(),
      f: new THREE.Vector3(),
      g: new THREE.Vector3(),
      pin: new THREE.Vector3(),
      q: new THREE.Quaternion(),
      r: new THREE.Quaternion(),
    };

    const applyInvInertia = (v: THREE.Vector3, out: THREE.Vector3) => {
      tmp.r.copy(body.quaternion).invert();
      out.copy(v).applyQuaternion(tmp.r);
      out.set(
        out.x * body.inverseInertia.x,
        out.y * body.inverseInertia.y,
        out.z * body.inverseInertia.z
      );
      return out.applyQuaternion(body.quaternion);
    };

    const integrateQuat = (q: THREE.Quaternion, w: THREE.Vector3) => {
      const { x, y, z, w: qw } = q;
      q.x += 0.5 * (w.x * qw + w.y * z - w.z * y);
      q.y += 0.5 * (w.y * qw + w.z * x - w.x * z);
      q.z += 0.5 * (w.z * qw + w.x * y - w.y * x);
      q.w += 0.5 * (-w.x * x - w.y * y - w.z * z);
      q.normalize();
    };

    const effInvMass = (r: THREE.Vector3, n: THREE.Vector3) => {
      const rxn = tmp.c.crossVectors(r, n);
      return 1 / body.mass + rxn.dot(applyInvInertia(rxn, tmp.d));
    };

    const applyImpulse = (r: THREE.Vector3, imp: THREE.Vector3) => {
      body.position.addScaledVector(imp, 1 / body.mass);
      integrateQuat(body.quaternion, applyInvInertia(tmp.e.crossVectors(r, imp), tmp.f));
    };

    const resetPose = (swingIn: boolean) => {
      nodes[0].copy(anchorPos);
      for (let i = 1; i <= SEGMENTS; i++) {
        nodes[i].copy(nodes[i - 1]);
        nodes[i].y -= restLen * (swingIn ? 0.96 : 1);
        if (swingIn) nodes[i].x += restLen * 0.24;
      }
      body.quaternion.identity();
      if (swingIn) {
        body.quaternion.setFromAxisAngle(new THREE.Vector3(0, 0, 1), 0.22);
      }
      const hWorld = tmp.a.copy(body.hang).applyQuaternion(body.quaternion);
      body.position.copy(nodes[SEGMENTS]).sub(hWorld);
      body.previous.copy(body.position);
      body.previousQuaternion.copy(body.quaternion);
      body.velocity.set(swingIn ? -1.4 : 0, 0, 0);
      body.angular.set(0, swingIn ? 1.2 : 0, 0);
      for (let i = 0; i <= SEGMENTS; i++) {
        prevNodes[i].copy(nodes[i]);
        velocities[i].set(0, 0, 0);
      }
      segLengths.fill(restLen);
      turnTarget = 0;
      twist = 0;
      twistRaw = 0;
      calm = 0;
    };

    const sizeState = { width: 1, height: 1 };
    let initialized = false;
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

    const frameCamera = () => {
      const aspect = sizeState.width / Math.max(1, sizeState.height);
      const cardScale = 0.5;
      let visH = cardH / cardScale;
      const minW = cardW / 0.72;
      if (visH * aspect < minW) visH = minW / aspect;
      const visW = visH * aspect;

      camera.aspect = aspect;
      camera.position.set(0, 0, visH / 2 / Math.tan((FOV * Math.PI) / 360));
      camera.lookAt(0, 0, 0);
      camera.updateProjectionMatrix();
      camera.updateMatrixWorld();

      const anchorX = (anchorRef.current - 0.5) * visW;
      const topY = visH / 2 + 0.22;
      const cardHangTargetY = visH / 2 - visH * 0.27 + (hangY - cardH / 2);
      anchorPos.set(anchorX, topY, 0);
      restLen = (topY - cardHangTargetY) / SEGMENTS;
      nodes[0].copy(anchorPos);
      prevNodes[0].copy(anchorPos);
    };

    const stepPhysics = (dt: number, elapsed: number) => {
      const substeps = Math.max(1, Math.ceil(dt / SUBSTEP_DT - 1e-6));
      const h = dt / substeps;
      const gravity = 40;
      const breeze = reduced ? 0 : 0.45;
      const bx = breeze * (Math.sin(elapsed * 0.53) * 0.7 + Math.sin(elapsed * 1.31 + 1.7) * 0.3) * 2.8;
      const bz = breeze * Math.sin(elapsed * 0.37 + 0.6) * 1.8;

      const nodeDrag = Math.exp(-2 * h);
      const linDrag = Math.exp(-1.0 * h);
      const angDrag = Math.exp(-1.73 * h);

      for (let s = 0; s < substeps; s++) {
        for (let i = 1; i < SEGMENTS; i++) {
          velocities[i].y -= gravity * h;
          velocities[i].x += bx * h;
          velocities[i].z += bz * h;
          prevNodes[i].copy(nodes[i]);
          nodes[i].addScaledVector(velocities[i], h);
        }

        body.previous.copy(body.position);
        body.previousQuaternion.copy(body.quaternion);

        if (grab) {
          const dq = tmp.q.copy(grab.rotation).multiply(tmp.r.copy(body.quaternion).invert());
          if (dq.w < 0) dq.set(-dq.x, -dq.y, -dq.z, -dq.w);
          const torque = tmp.a.set(dq.x, dq.y, dq.z).multiplyScalar(80);
          torque.addScaledVector(body.angular, -6);
          body.angular.addScaledVector(applyInvInertia(torque, tmp.b), h);
        }

        const upAxis = tmp.a.set(0, 1, 0).applyQuaternion(body.quaternion);
        const refFwd = tmp.b.set(-upAxis.x * upAxis.z, -upAxis.y * upAxis.z, 1 - upAxis.z * upAxis.z);
        if (refFwd.lengthSq() > 0.001) {
          const curFwd = tmp.d.set(0, 0, 1).applyQuaternion(body.quaternion);
          const angle = Math.atan2(tmp.e.crossVectors(refFwd, curFwd).dot(upAxis), refFwd.dot(curFwd));
          let delta = angle - twistRaw;
          if (delta > Math.PI) delta -= Math.PI * 2;
          else if (delta < -Math.PI) delta += Math.PI * 2;
          twist += delta;
          twistRaw = angle;
        }
        if (!grab) {
          const spin = body.angular.dot(upAxis);
          body.angular.addScaledVector(upAxis, (30 * (turnTarget - twist) - 3 * spin) * h);
        }

        body.velocity.y -= gravity * h;
        body.velocity.x += bx * 0.35 * h;
        body.velocity.z += bz * 0.35 * h;
        body.position.addScaledVector(body.velocity, h);
        integrateQuat(body.quaternion, tmp.f.copy(body.angular).multiplyScalar(h));

        impulses.fill(0);
        if (grab) tmp.pin.lerpVectors(grab.from, grab.target, (s + 1) / substeps);

        for (let iter = 0; iter < SOLVER_ITERS; iter++) {
          for (let idx = 0; idx < SEGMENTS; idx++) {
            const p0 = nodes[idx];
            const w0 = idx === 0 ? 0 : NODE_INV_MASS;
            const isBody = idx === SEGMENTS - 1;
            const arm = tmp.g;
            let p1 = nodes[idx + 1];
            if (isBody) {
              arm.copy(body.hang).applyQuaternion(body.quaternion);
              p1 = tmp.b.copy(body.position).add(arm);
            }
            const diff = tmp.a.subVectors(p1, p0);
            const dist = diff.length();
            const stretch = dist - restLen;
            if (stretch <= 0 || dist < 1e-9) continue;
            const dir = diff.divideScalar(dist);
            const w1 = isBody ? effInvMass(arm, dir) : NODE_INV_MASS;
            const vel = (dist - segLengths[idx]) / h;
            const maxImp =
              (154 * Math.tanh((1600 * stretch) / 154) + 40 * stretch + 30 * Math.max(0, vel)) *
                h *
                h -
              impulses[idx];
            if (maxImp <= 0) continue;
            const imp = Math.min(stretch / (w0 + w1), maxImp);
            impulses[idx] += imp;
            if (w0) p0.addScaledVector(dir, imp * w0);
            if (isBody) applyImpulse(arm, dir.multiplyScalar(-imp));
            else p1.addScaledVector(dir, -imp * w1);
          }

          if (grab) {
            const arm = tmp.g.copy(grab.local).applyQuaternion(body.quaternion);
            const err = tmp.a.copy(tmp.pin).sub(body.position).sub(arm);
            const len = err.length();
            if (len > 1e-9) {
              const dir = err.divideScalar(len);
              applyImpulse(arm, dir.multiplyScalar(len / effInvMass(arm, dir)));
            }
          }
        }

        for (let i = 1; i < SEGMENTS; i++) {
          velocities[i].subVectors(nodes[i], prevNodes[i]).divideScalar(h).multiplyScalar(nodeDrag);
        }
        body.velocity.subVectors(body.position, body.previous).divideScalar(h);
        const dq = tmp.q.copy(body.previousQuaternion).invert().premultiply(body.quaternion);
        body.angular.set(dq.x, dq.y, dq.z).multiplyScalar((2 / h) * (dq.w < 0 ? -1 : 1));

        const normal = tmp.a.set(0, 0, 1).applyQuaternion(body.quaternion);
        const vNorm = body.velocity.dot(normal);
        const vTan = tmp.b.copy(body.velocity).addScaledVector(normal, -vNorm);
        vTan.multiplyScalar(1 / (1 + 0.15 * vTan.length() * h));
        body.velocity
          .copy(vTan)
          .addScaledVector(normal, vNorm / (1 + 0.5 * Math.abs(vNorm) * h))
          .multiplyScalar(linDrag);
        body.angular.multiplyScalar(angDrag / (1 + 0.03 * body.angular.length() * h));
        if (body.velocity.lengthSq() > 3600) body.velocity.setLength(60);
        if (body.angular.lengthSq() > 1600) body.angular.setLength(40);
        nodes[SEGMENTS].copy(body.hang).applyQuaternion(body.quaternion).add(body.position);

        for (let i = 0; i < SEGMENTS; i++) {
          segLengths[i] = nodes[i].distanceTo(nodes[i + 1]);
        }
      }

      if (grab) grab.from.copy(grab.target);

      let energy = body.velocity.lengthSq() + body.angular.lengthSq() * 0.3;
      for (let i = 1; i < SEGMENTS; i++) energy += velocities[i].lengthSq() * 0.05;
      calm = energy < 2e-4 ? calm + dt : 0;
    };

    // Strap spline & ribbon builder
    const splinePts: THREE.Vector3[] = [];
    const curve = new THREE.CatmullRomCurve3(splinePts, false, "centripetal");
    const sampledPts = Array.from({ length: STRAP_SAMPLES }, () => new THREE.Vector3());
    const prevSide = Array.from({ length: STRAP_SAMPLES }, () => new THREE.Vector3());
    const profCosSin = STRAP_PROFILE_ANG.map((a) => [Math.cos(a), Math.sin(a)] as const);
    const clipTop = new THREE.Vector3();
    const clipBot = new THREE.Vector3();
    const rib = {
      tan: new THREE.Vector3(),
      toCam: new THREE.Vector3(),
      up: new THREE.Vector3(),
      across: new THREE.Vector3(),
      facing: new THREE.Vector3(),
      end: new THREE.Vector3(),
      basis: new THREE.Matrix4(),
    };

    const updateStrap = () => {
      const endNode = nodes[SEGMENTS];
      let k = SEGMENTS - 1;
      while (k > 0 && nodes[k].distanceTo(endNode) < 0.26) k--;
      const dirUp = rib.up.subVectors(nodes[k], endNode);
      if (dirUp.lengthSq() < 1e-8) dirUp.set(0, 1, 0).applyQuaternion(body.quaternion);
      dirUp.normalize();

      clipTop.copy(endNode).addScaledVector(dirUp, 0.236);
      clipBot.copy(endNode).addScaledVector(dirUp, 0.0885);

      splinePts.length = 0;
      for (let i = 0; i <= k; i++) splinePts.push(nodes[i]);
      splinePts.push(clipTop, clipBot);
      curve.updateArcLengths();

      for (let i = 0; i < STRAP_SAMPLES; i++) {
        curve.getPointAt(i / (STRAP_SAMPLES - 1), sampledPts[i]);
      }

      const len = curve.getLength();
      const twistRatio = 1 - clipTop.distanceTo(clipBot) / Math.max(len, 0.001);
      const pAttr = strapGeo.getAttribute("position");
      const nAttr = strapGeo.getAttribute("normal");
      const uAttr = strapGeo.getAttribute("uv");
      const totalRest = restLen * SEGMENTS;
      const uvScale = totalRest / (STRAP_WIDTH * 2.5);
      const width = STRAP_WIDTH / Math.max(1, len / Math.max(totalRest, 0.001)) ** 0.35;

      for (let i = 0; i < STRAP_SAMPLES; i++) {
        rib.tan.subVectors(
          sampledPts[Math.min(STRAP_SAMPLES - 1, i + 1)],
          sampledPts[Math.max(0, i - 1)]
        );
        if (rib.tan.lengthSq() < 1e-12) rib.tan.set(0, -1, 0);
        rib.tan.normalize();
        rib.toCam.subVectors(camera.position, sampledPts[i]).normalize();

        const side = prevSide[i].crossVectors(rib.toCam, rib.tan);
        if (side.lengthSq() < 1e-10) {
          side.copy(i > 0 ? prevSide[i - 1] : tmp.a.set(1, 0, 0));
        }
        side.normalize();
        if (i > 0 && side.dot(prevSide[i - 1]) < 0) side.negate();

        const tw = -twist * Math.min(1, i / (STRAP_SAMPLES - 1) / Math.max(0.01, twistRatio)) ** 1.3;
        rib.facing.crossVectors(rib.tan, side);
        rib.across
          .copy(side)
          .multiplyScalar(Math.cos(tw))
          .addScaledVector(rib.facing, Math.sin(tw));
        rib.facing.crossVectors(rib.tan, rib.across);

        const pt = sampledPts[i];
        const vCoord = (1 - i / (STRAP_SAMPLES - 1)) * uvScale;
        for (let c = 0; c < cols; c++) {
          const idx = i * cols + c;
          const off = (STRAP_PROFILE_U[c] - 0.5) * width;
          const [cs, sn] = profCosSin[c];
          pAttr.setXYZ(idx, pt.x + rib.across.x * off, pt.y + rib.across.y * off, pt.z + rib.across.z * off);
          nAttr.setXYZ(
            idx,
            rib.facing.x * cs + rib.across.x * sn,
            rib.facing.y * cs + rib.across.y * sn,
            rib.facing.z * cs + rib.across.z * sn
          );
          uAttr.setXY(idx, STRAP_PROFILE_U[c], vCoord);
        }
      }

      rib.end.copy(rib.across);
      pAttr.needsUpdate = true;
      nAttr.needsUpdate = true;
      uAttr.needsUpdate = true;

      rib.across.copy(rib.end).addScaledVector(dirUp, -rib.end.dot(dirUp)).normalize();
      rib.facing.crossVectors(rib.across, dirUp).normalize();
      rib.basis.makeBasis(rib.across, dirUp, rib.facing);
      claspGroup.quaternion.setFromRotationMatrix(rib.basis);
      claspGroup.position.copy(endNode);
    };

    const projVec = new THREE.Vector3();
    const updateCaptionPos = () => {
      const el = captionRef.current;
      if (!el) return;
      cardGroup.updateMatrixWorld();
      let cx = 0;
      let maxY = -Infinity;
      for (const [sx, sy] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ]) {
        projVec.set((sx * cardW) / 2, (sy * cardH) / 2, 0).applyMatrix4(cardGroup.matrixWorld).project(camera);
        cx += ((projVec.x + 1) / 2) * sizeState.width * 0.25;
        maxY = Math.max(maxY, ((1 - projVec.y) / 2) * sizeState.height);
      }
      el.style.transform = `translate(${cx.toFixed(1)}px, ${maxY.toFixed(1)}px) translate(-50%, 16px)`;
      el.style.visibility = "visible";
    };

    const renderScene = () => {
      cardGroup.position.copy(body.position);
      cardGroup.quaternion.copy(body.quaternion);
      updateStrap();
      renderer.render(scene, camera);
      updateCaptionPos();
    };

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let inView = true;

    const tick = (now: number) => {
      rafId = 0;
      if (!alive) return;
      const dt = Math.min(1 / 30, Math.max(1 / 240, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;
      stepPhysics(dt, elapsed);
      if (!Number.isFinite(body.position.x + body.position.y + body.quaternion.w)) {
        grab = null;
        resetPose(false);
      }
      renderScene();
      const sleeping = calm > 1.5 && !grab && reduced;
      if (inView && !sleeping) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId && inView && alive) {
        calm = 0;
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    // Raycast interaction (drag + click to flip)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const updateRay = (e: PointerEvent | Touch) => {
      const rect = dom.getBoundingClientRect();
      pointer.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1
      );
      raycaster.setFromCamera(pointer, camera);
    };
    const hitCard = () => {
      cardGroup.updateMatrixWorld();
      return raycaster.intersectObjects([bodyMesh, frontMesh, backMesh], false)[0] || null;
    };

    const flipCard = (hitPoint: THREE.Vector3) => {
      const up = tmp.a.set(0, 1, 0).applyQuaternion(body.quaternion);
      let dir = turnTarget > 0 ? -1 : 1;
      if (turnTarget === 0) {
        const toCam = tmp.c.subVectors(hitPoint, camera.position).normalize();
        dir = tmp.b.subVectors(hitPoint, body.position).cross(toCam).dot(up) < 0 ? -1 : 1;
      }
      turnTarget = turnTarget === 0 ? Math.PI * dir : 0;
      body.angular.addScaledVector(up, 9 * dir);
    };

    const onDown = (e: PointerEvent) => {
      if (e.button > 0) return;
      updateRay(e);
      const hit = hitCard();
      if (!hit) return;
      grab = {
        local: hit.point
          .clone()
          .sub(body.position)
          .applyQuaternion(body.quaternion.clone().invert()),
        rotation: body.quaternion.clone(),
        reach: hit.distance,
        from: hit.point.clone(),
        target: hit.point.clone(),
      };
      tapInfo = { x: e.clientX, y: e.clientY, time: performance.now(), point: hit.point.clone() };
      dom.setPointerCapture?.(e.pointerId);
      dom.style.cursor = "grabbing";
      e.preventDefault();
      wake();
    };

    const onMove = (e: PointerEvent) => {
      updateRay(e);
      if (grab) {
        if (tapInfo && Math.hypot(e.clientX - tapInfo.x, e.clientY - tapInfo.y) > 6) {
          tapInfo = null;
        }
        raycaster.ray.at(grab.reach, grab.target);
        wake();
      } else if (e.pointerType !== "touch") {
        dom.style.cursor = hitCard() ? "grab" : "";
      }
    };

    const onUp = (e: PointerEvent) => {
      if (!grab) return;
      grab = null;
      if (tapInfo && e.type === "pointerup" && performance.now() - tapInfo.time < 450) {
        flipCard(tapInfo.point);
      }
      tapInfo = null;
      try {
        dom.releasePointerCapture?.(e.pointerId);
      } catch {
        // ignore
      }
      dom.style.cursor = "";
      wake();
    };

    dom.addEventListener("pointerdown", onDown);
    dom.addEventListener("pointermove", onMove);
    dom.addEventListener("pointerup", onUp);
    dom.addEventListener("pointercancel", onUp);
    dom.addEventListener("lostpointercapture", onUp);

    const handleResize = () => {
      sizeState.width = Math.max(1, container.clientWidth);
      sizeState.height = Math.max(1, container.clientHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(sizeState.width, sizeState.height, false);
      frameCamera();
      if (!initialized) {
        resetPose(intro && !reduced);
        initialized = true;
      }
      renderScene();
      wake();
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const io = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) wake();
    });
    io.observe(container);

    handleResize();

    return () => {
      alive = false;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      dom.removeEventListener("pointerdown", onDown);
      dom.removeEventListener("pointermove", onMove);
      dom.removeEventListener("pointerup", onUp);
      dom.removeEventListener("pointercancel", onUp);
      dom.removeEventListener("lostpointercapture", onUp);
      [bodyGeo, faceGeo, backGeo, ringGeo, strapGeo, clipGeo, claspRingGeo].forEach((g) => g.dispose());
      [frontMat, backMat, bodyMat, metalMat, strapMat].forEach((m) => m.dispose());
      [frontTex, backTex, strapTex].forEach((t) => t.dispose());
      envRT.dispose();
      renderer.dispose();
      if (dom.parentNode) dom.parentNode.removeChild(dom);
    };
  }, [intro]);

  return (
    <div ref={containerRef} className={`lanyard ${className}`.trim()}>
      {caption && (
        <p ref={captionRef} className="lanyard-caption" aria-hidden="true">
          {caption}
        </p>
      )}
    </div>
  );
}
