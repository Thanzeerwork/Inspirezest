"use client";

import React, { useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import "./DesignInMotion.css";

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_ORBIT_IMAGES = [
  "/images/ecom1.jpg",
  "/images/brand20.jpg",
  "/images/BrandNew_1.jpg",
  "/images/brand12.jpg",
  "/images/BrandNew_2.jpg",
  "/images/brand11.jpg",
  "/images/brand9.jpg",
  "/images/brand10.jpg",
  "/images/web3.jpg",
];

interface DesignInMotionProps {
  id?: string;
  images?: string[];
  ctaText?: string;
  ctaHref?: string;
}

export default function DesignInMotion({
  id = "design-in-motion",
  images,
  ctaText = "Explore Our Work",
  ctaHref = "/work",
}: DesignInMotionProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleWrapRef = useRef<HTMLDivElement>(null);

  const orbitImages = useMemo(() => {
    const valid = Array.from(new Set((images || []).filter(Boolean)));
    if (valid.length >= 9) return valid.slice(0, 9);
    const combined = [...valid];
    for (const fallback of DEFAULT_ORBIT_IMAGES) {
      if (combined.length >= 9) break;
      if (!combined.includes(fallback)) combined.push(fallback);
    }
    return combined;
  }, [images]);

  const gridImages = useMemo(() => {
    return [0, 1, 2, 3, 4, 5].map((idx) => orbitImages[idx % orbitImages.length]);
  }, [orbitImages]);

  // 1. Top / Bottom Giant Words Horizontal Scrub Animation
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    const pDist = window.innerHeight * (isMobile ? 2.6 : 4.2);
    const vLen = (orbitImages.length - 1) * 6.2 + 5.8;
    const bPitch = 28 / (2 * Math.PI * 2);
    const xScale = Math.sqrt(144 + bPitch * bPitch);
    const yLoop = 2 * Math.PI * 2 * xScale;
    const mFactor = ((0.5 * yLoop + vLen + 10) / (yLoop + vLen)) * (400 / 600);

    let wordTl: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top center",
          end: `+=${pDist * mFactor + window.innerHeight / 2}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
        },
      });
      wordTl = tl;

      tl.to(".dim-top-word", { x: "100vw", ease: "none" }, 0).to(
        ".dim-bottom-word",
        { x: "-100vw", ease: "none" },
        0
      );
    }, section);

    const refreshSt = () => wordTl?.scrollTrigger?.refresh();
    const rafId = requestAnimationFrame(refreshSt);
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (wordTl?.scrollTrigger && wordTl.scrollTrigger.progress > 0) {
        ro.disconnect();
        return;
      }
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(refreshSt);
    });
    ro.observe(document.body);

    return () => {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      ctx.revert();
    };
  }, [orbitImages]);

  // 2. Three.js 3D Helix Ribbon + Dual Tracks + Waving 6-Card Grid + 5-Stripe Shutter
  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    const titleWrap = titleWrapRef.current;
    if (!canvas || !section || !titleWrap) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const isTablet = () => window.innerWidth >= 768 && window.innerWidth < 1200;
    const isMobile = () => window.innerWidth < 768;
    const gridCols = () => (isMobile() ? 2 : 3);
    const camZ = () => (isMobile() ? 28 : isTablet() ? 24 : 22);
    const camFov = () => (isMobile() ? 58 : isTablet() ? 54 : 52);
    const cardAspect = 568 / 812;
    const mobilePerf = isCoarsePointer || isMobile();
    const helixSegs = mobilePerf ? 56 : 116;
    const helixVerts = helixSegs + 1;

    const renderer = new THREE.WebGLRenderer({ canvas, antialias: !mobilePerf, alpha: true, powerPreference: "high-performance" });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobilePerf ? 1.25 : 2));
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x040508, 0);

    const scene = new THREE.Scene();

    function getGridLayout() {
      const mobile = isMobile();
      const tablet = isTablet();
      const xl = window.innerWidth >= 1440;
      const halfH = Math.tan((camFov() * Math.PI) / 180 / 2) * camZ();
      const halfW = halfH * (window.innerWidth / window.innerHeight);
      const cols = gridCols();
      const rows = mobile ? 3 : 2;
      const colGap = mobile ? 0.18 : tablet ? 0.28 : xl ? 0.44 : 0.36;
      const rowGap = mobile ? 0.2 : tablet ? 0.3 : xl ? 0.45 : 0.36;
      const widthFrac = mobile ? 0.86 : tablet ? 0.8 : xl ? 0.72 : 0.74;
      const heightFrac = mobile ? 0.56 : tablet ? 0.58 : xl ? 0.58 : 0.56;
      const width = Math.min(
        (2 * halfW * widthFrac - (cols - 1) * colGap) / cols,
        (2 * halfH * heightFrac - (rows - 1) * rowGap) / rows / cardAspect,
        mobile ? 99 : tablet ? 7.8 : 8.4
      );
      const offsetY = mobile ? halfH * 0.02 : halfH * 0.055;
      return { width, height: width * cardAspect, cols, rows, colGap, rowGap, offsetY };
    }

    function getGridCardWidth(): number {
      return getGridLayout().width;
    }

    const camera = new THREE.PerspectiveCamera(camFov(), window.innerWidth / window.innerHeight, 0.1, 500);
    camera.position.set(0, 0, camZ());
    camera.lookAt(0, 0, 0);

    const bPitch = 28 / (2 * Math.PI * 2);
    const xScale = Math.sqrt(144 + bPitch * bPitch);
    const yLoop = 2 * Math.PI * 2 * xScale;

    const loader = new THREE.TextureLoader();
    const totalTextures = orbitImages.length + gridImages.length;
    let loadedCount = 0;
    let compiledOnce = false;

    const handleAssetSettled = () => {
      loadedCount += 1;
      if (loadedCount >= totalTextures && !compiledOnce) {
        precompile();
      }
    };

    const loadTex = (src: string) =>
      Object.assign(loader.load(src, handleAssetSettled, undefined, handleAssetSettled), {
        minFilter: THREE.LinearFilter,
        magFilter: THREE.LinearFilter,
        generateMipmaps: false,
      });

    const helixTextures = orbitImages.map(loadTex);
    const gridTextures = gridImages.map(loadTex);

    type GridMesh = THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial> & {
      userData: { restX: Float32Array; restY: Float32Array; wave: number; waveT: number; waveFlat?: boolean };
    };

    let gridMeshes: GridMesh[] = [];
    let cardW = 0;
    let cardH = 0;
    let colsCount = 3;

    const updateGridMetrics = () => {
      cardW = getGridCardWidth();
      cardH = cardW * cardAspect;
      colsCount = gridCols();
    };
    updateGridMetrics();

    const buildGridMeshes = () => {
      gridMeshes.forEach((m) => {
        scene.remove(m);
        m.geometry.dispose();
        m.material.dispose();
      });
      gridMeshes = [];

      const cw = getGridCardWidth();
      const ch = cw * cardAspect;
      const fovRad = (camFov() * Math.PI) / 180;
      const pxPerUnit = window.innerHeight / (2 * Math.tan(fovRad / 2) * camZ());
      const pxW = cw * pxPerUnit;
      const pxH = ch * pxPerUnit;

      const fragShader = `
        uniform sampler2D map;
        uniform vec2 uSize;
        uniform float uRadius;
        varying vec2 vUv;
        void main() {
          vec2 pxPos = (vUv - 0.5) * uSize;
          vec2 halfSize = uSize * 0.5;
          vec2 q = abs(pxPos) - halfSize + uRadius;
          float dist = min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - uRadius;
          float alpha = 1.0 - smoothstep(-0.5, 0.5, dist);
          if (alpha <= 0.0) discard;
          vec4 col = texture2D(map, vUv);
          gl_FragColor = vec4(col.rgb, col.a * alpha);
        }
      `;

      gridTextures.forEach((tex) => {
        const geo = new THREE.PlaneGeometry(cw, ch, mobilePerf ? 10 : 20, mobilePerf ? 6 : 12);
        const mat = new THREE.ShaderMaterial({
          uniforms: {
            map: { value: tex },
            uSize: { value: new THREE.Vector2(pxW, pxH) },
            uRadius: { value: 8 },
          },
          vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
          fragmentShader: fragShader,
          side: THREE.DoubleSide,
          transparent: true,
        });
        const mesh = new THREE.Mesh(geo, mat) as GridMesh;
        mesh.visible = false;
        mesh.renderOrder = 3;
        mesh.frustumCulled = false;

        const posArr = geo.attributes.position.array;
        const count = posArr.length / 3;
        const restX = new Float32Array(count);
        const restY = new Float32Array(count);
        for (let k = 0; k < count; k++) {
          restX[k] = posArr[3 * k];
          restY[k] = posArr[3 * k + 1];
        }
        mesh.userData = { restX, restY, wave: 1, waveT: 0 };
        scene.add(mesh);
        gridMeshes.push(mesh);
      });
    };

    const applyGridWave = (mesh: GridMesh, waveAmp: number, waveTime: number, idx: number) => {
      const posAttr = mesh.geometry.attributes.position;
      const { restX, restY } = mesh.userData;
      const cw = cardW;
      const ch = cardH;
      const cols = colsCount;
      const col = idx % cols;
      const row = Math.floor(idx / cols);
      const isMiddle = col > 0 && col < cols - 1;

      for (let i = 0; i < posAttr.count; i++) {
        const rx = restX[i];
        const ry = restY[i];
        let phaseWeight: number;
        if (isMiddle) {
          phaseWeight = 1 - (ry / ch + 0.5);
        } else {
          const nx = rx / cw + 0.5;
          const ny = 1 - (ry / ch + 0.5);
          phaseWeight =
            col === 0
              ? (row === 0 ? nx + ny : nx + 1 - ny) * 0.5
              : (row === 0 ? 1 - nx + ny : 1 - nx + 1 - ny) * 0.5;
        }
        posAttr.setXYZ(i, rx, ry, waveAmp * phaseWeight * Math.sin(phaseWeight * Math.PI * 0.9 - 2 * waveTime) * cw * 0.12);
      }
      posAttr.needsUpdate = true;
    };

    // Parametric 3D Helix Curve & Dual Track Borders
    const worldCardH = 5.8 * cardAspect;
    const twoPi = 2 * Math.PI;
    const helixPoint = (u: number) => {
      const shift = (u - twoPi) / 2;
      return new THREE.Vector3(
        12 * Math.cos(u),
        -16 + u * bPitch - 2.5 * Math.exp(-(shift * shift)),
        12 * Math.sin(u)
      );
    };
    const helixTangent = (u: number) => {
      const shift = (u - twoPi) / 2;
      const d = (-2 * shift) / 2 * 2.5 * Math.exp(-(shift * shift));
      return new THREE.Vector3(-12 * Math.sin(u), bPitch - d, 12 * Math.cos(u)).normalize();
    };

    // Hidden backbone guide line
    {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 400; i++) pts.push(helixPoint((i / 400) * 2 * Math.PI * 2));
      const guide = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints(pts),
        new THREE.LineBasicMaterial({ color: 0x666666, transparent: true, opacity: 0, depthWrite: false })
      );
      guide.renderOrder = -1;
      scene.add(guide);
    }

    const upperRailPts: THREE.Vector3[] = [];
    const lowerRailPts: THREE.Vector3[] = [];
    {
      const fovRad = (camFov() * Math.PI) / 180;
      const offsetHalf = 0.5 * worldCardH + (4 / window.innerHeight) * 2 * Math.tan(fovRad / 2) * camZ() + 0.12 * worldCardH;
      for (let i = 0; i <= 600; i++) {
        const ang = (i / 600) * 2 * Math.PI * 2;
        const p = helixPoint(ang);
        const normal = new THREE.Vector3()
          .crossVectors(helixTangent(ang), new THREE.Vector3(Math.cos(ang), 0, Math.sin(ang)))
          .normalize();
        normal.y += 0.6;
        normal.normalize();
        upperRailPts.push(new THREE.Vector3(p.x + normal.x * offsetHalf, p.y + normal.y * offsetHalf, p.z + normal.z * offsetHalf));
        lowerRailPts.push(new THREE.Vector3(p.x - normal.x * offsetHalf, p.y - normal.y * offsetHalf, p.z - normal.z * offsetHalf));
      }
    }

    const revUpper = [...upperRailPts].reverse();
    const revLower = [...lowerRailPts].reverse();
    {
      const topLimit = Math.tan((camFov() * Math.PI) / 180 / 2) * camZ();
      const p0 = revLower[0];
      const p1 = revLower[1];
      const dx = p0.x - p1.x;
      const dy = p0.y - p1.y;
      const dz = p0.z - p1.z;
      const len = Math.sqrt(dx * dx + dy * dy + dz * dz) || 1;
      const ux = dx / len;
      const uy = dy / len;
      const uz = dz / len;
      const extend = (topLimit - p0.y) / (uy || 1);
      const prefix: THREE.Vector3[] = [];
      for (let i = 20; i >= 1; i--) {
        const dist = (i / 20) * extend;
        prefix.push(new THREE.Vector3(p0.x + ux * dist, p0.y + uy * dist, p0.z + uz * dist));
      }
      revLower.unshift(...prefix);
    }

    const trailWindow = Math.floor(86.8);
    const lineWidth = window.innerWidth < 768 ? 1 : 2;
    const upperRailGeo = new THREE.BufferGeometry().setFromPoints(revUpper);
    const lowerRailGeo = new THREE.BufferGeometry().setFromPoints(revLower);
    upperRailGeo.setDrawRange(0, 0);
    lowerRailGeo.setDrawRange(0, 0);

    const upperRailLine = new THREE.Line(upperRailGeo, new THREE.LineBasicMaterial({ color: "#9E9E9E", linewidth: lineWidth }));
    const lowerRailLine = new THREE.Line(lowerRailGeo, new THREE.LineBasicMaterial({ color: "#9E9E9E", linewidth: lineWidth }));
    upperRailLine.renderOrder = 5;
    upperRailLine.frustumCulled = false;
    lowerRailLine.renderOrder = 5;
    lowerRailLine.frustumCulled = false;
    scene.add(upperRailLine, lowerRailLine);

    const buildHorizontalDivider = (yPos: number, reverse = false) => {
      const halfH = Math.tan((camFov() * Math.PI) / 180 / 2) * camZ() * (window.innerWidth / window.innerHeight);
      const margin = window.innerWidth < 768 ? 0 : halfH * (80 / window.innerWidth);
      const left = -halfH + margin;
      const right = halfH - margin;
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= 600; i++) {
        const s = i / 600;
        pts.push(new THREE.Vector3(reverse ? right - s * (right - left) : left + s * (right - left), yPos, 0));
      }
      return pts;
    };

    const divGeo1 = new THREE.BufferGeometry().setFromPoints(buildHorizontalDivider(0));
    const divGeo2 = new THREE.BufferGeometry().setFromPoints(buildHorizontalDivider(0));
    divGeo1.setDrawRange(0, 0);
    divGeo2.setDrawRange(0, 0);
    const divLine1 = new THREE.Line(divGeo1, new THREE.LineBasicMaterial({ color: "#9E9E9E", transparent: true, opacity: 1 }));
    const divLine2 = new THREE.Line(divGeo2, new THREE.LineBasicMaterial({ color: "#9E9E9E", transparent: true, opacity: 1 }));
    divLine1.renderOrder = 5;
    divLine1.frustumCulled = false;
    divLine2.renderOrder = 5;
    divLine2.frustumCulled = false;
    scene.add(divLine1, divLine2);

    let dividersInitialized = false;

    const helixMeshes = helixTextures.map((tex) => {
      const mesh = new THREE.Mesh(
        new THREE.PlaneGeometry(1, 1, helixSegs, 1),
        new THREE.ShaderMaterial({
          uniforms: { map: { value: tex } },
          vertexShader: "varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }",
          fragmentShader:
            "uniform sampler2D map; varying vec2 vUv; void main(){ vec2 uv=vUv; if(gl_FrontFacing) uv.x=1.0-uv.x; gl_FragColor=texture2D(map,uv); }",
          side: THREE.DoubleSide,
        })
      );
      mesh.visible = false;
      mesh.renderOrder = 1;
      mesh.frustumCulled = false;
      mesh.geometry.boundingBox = new THREE.Box3(new THREE.Vector3(-1000, -1000, -1000), new THREE.Vector3(1000, 1000, 1000));
      mesh.geometry.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 0, 0), 1000);
      scene.add(mesh);
      return mesh;
    });

    buildGridMeshes();

    const precompile = () => {
      const prevH = helixMeshes.map((m) => m.visible);
      const prevG = gridMeshes.map((m) => m.visible);
      helixMeshes.forEach((m) => (m.visible = true));
      gridMeshes.forEach((m) => (m.visible = true));
      renderer.compile(scene, camera);
      renderer.render(scene, camera);
      helixMeshes.forEach((m, i) => (m.visible = prevH[i]));
      gridMeshes.forEach((m, i) => (m.visible = prevG[i]));
      renderer.clear();
      compiledOnce = true;
    };
    precompile();

    const emCount = orbitImages.length;
    const epSpan = (emCount - 1) * 6.2 + 5.8;
    const gridThreshold = ((0.5 * yLoop + epSpan + 10) / (yLoop + epSpan)) * (400 / 600);
    const pinMult = window.innerWidth < 768 ? 2.6 : 4.2;
    const pinDistance = window.innerHeight * pinMult;

    let tickerActive = false;
    let renderFrame: ((tickerTimeSec: number) => void) | null = null;

    const checkInRange = () => {
      const start = pinTrigger.start;
      const vh = window.innerHeight;
      return window.scrollY + vh * 2 > start && window.scrollY - vh < start + pinDistance;
    };

    const tickRender = () => {
      renderFrame?.(gsap.ticker.time);
    };

    const stopTicker = () => {
      if (tickerActive) {
        gsap.ticker.remove(tickRender);
        tickerActive = false;
      }
    };

    const syncTicker = () => {
      if (checkInRange()) {
        if (!tickerActive) {
          gsap.ticker.add(tickRender);
          tickerActive = true;
        }
      } else {
        stopTicker();
      }
    };

    const pinTrigger = ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: `+=${pinDistance}`,
      pin: true,
      pinSpacing: true,
      refreshPriority: 1,
      markers: false,
      anticipatePin: 1,
      onUpdate: () => {
        tickRender();
        syncTicker();
      },
      onRefresh: tickRender,
    });

    let resizeRaf = 0;
    let lastResizeWidth = window.innerWidth;
    const handleResize = () => {
      const nextWidth = window.innerWidth;
      if (nextWidth < 1024 && Math.abs(nextWidth - lastResizeWidth) < 2) {
        return;
      }
      lastResizeWidth = nextWidth;
      cancelAnimationFrame(resizeRaf);
      resizeRaf = requestAnimationFrame(() => {
        camera.fov = camFov();
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.position.set(0, 0, camZ());
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        updateGridMetrics();
        buildGridMeshes();
        dividersInitialized = false;
        ScrollTrigger.refresh();
      });
    };
    window.addEventListener("resize", handleResize);

    const refreshRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    let bodyResizeRaf = 0;
    const bodyObserver = new ResizeObserver(() => {
      if (pinTrigger.progress > 0) {
        bodyObserver.disconnect();
        return;
      }
      cancelAnimationFrame(bodyResizeRaf);
      bodyResizeRaf = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    bodyObserver.observe(document.body);

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerInside = false;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((2 * (e.clientY - rect.top)) / rect.height) + 1;
      pointerInside = true;
    };
    const onPointerLeave = () => {
      pointerInside = false;
    };
    section.addEventListener("pointermove", onPointerMove);
    section.addEventListener("pointerleave", onPointerLeave);

    let lastTickMs = 0;
    let railL = 0;
    let railR = 0;
    let smoothScrollY = window.scrollY;
    let wasInRange = false;

    const deformHelixMesh = (mesh: THREE.Mesh<THREE.PlaneGeometry, THREE.ShaderMaterial>, arcPos: number, scale = 1) => {
      const posAttr = mesh.geometry.attributes.position;
      const uvAttr = mesh.geometry.attributes.uv;
      const arcLen = 5.8 * scale;
      const startArc = arcPos + 2.9 - 0.5 * arcLen;
      const cardHeightWorld = worldCardH * scale;
      const needUv = !mesh.userData.uvWritten;

      for (let i = 0; i < helixVerts; i++) {
        const s = i / helixSegs;
        const ang = (startArc + s * arcLen) / xScale;
        const c = Math.cos(ang);
        const si = Math.sin(ang);
        const shift = (ang - twoPi) / 2;
        const hump = 2.5 * Math.exp(-(shift * shift));

        const px = 12 * c;
        const py = -16 + ang * bPitch - hump;
        const pz = 12 * si;

        let tx = -12 * si;
        let ty = bPitch - -2 * (shift / 2) * hump;
        const tz = 12 * c;
        const tLen = Math.sqrt(tx * tx + ty * ty + tz * tz) || 1;
        tx /= tLen;
        ty /= tLen;
        const tzN = tz / tLen;

        let nx = ty * si;
        let ny = tzN * c - tx * si;
        let nz = -ty * c;
        let nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        ny += 0.6;
        nLen = Math.sqrt(nx * nx + ny * ny + nz * nz) || 1;
        nx /= nLen;
        ny /= nLen;
        nz /= nLen;

        for (let v = 0; v < 2; v++) {
          const halfOff = (v === 0 ? -0.5 : 0.5) * cardHeightWorld;
          const vertIdx = helixVerts * v + i;
          posAttr.setXYZ(vertIdx, px + nx * halfOff, py + ny * halfOff, pz + nz * halfOff);
          if (needUv) uvAttr.setXY(vertIdx, s, v);
        }
      }
      posAttr.needsUpdate = true;
      if (needUv) {
        uvAttr.needsUpdate = true;
        mesh.userData.uvWritten = true;
      }
      mesh.position.set(0, 0, 0);
      mesh.rotation.set(0, 0, 0);
      mesh.scale.set(1, 1, 1);
    };

    const gridTargetPos = (idx: number) => {
      const { width: cw, height: ch, cols, rows, colGap, rowGap, offsetY } = getGridLayout();
      const row = Math.floor(idx / cols);
      return new THREE.Vector3(
        -(0.5 * (cols * cw + (cols - 1) * colGap)) + 0.5 * cw + (idx % cols) * (cw + colGap),
        offsetY + 0.5 * (rows * ch + (rows - 1) * rowGap) - 0.5 * ch - row * (ch + rowGap),
        0
      );
    };

    renderFrame = (tickerTimeSec: number) => {
      if (!checkInRange()) {
        wasInRange = false;
        lastTickMs = 0;
        return;
      }
      const justEntered = !wasInRange;
      if (justEntered) {
        smoothScrollY = window.scrollY;
        wasInRange = true;
      }

      const nowMs = tickerTimeSec * 1000;
      const dt = lastTickMs ? Math.min((nowMs - lastTickMs) / 1000, 0.05) : 1 / 60;
      lastTickMs = nowMs;

      if (justEntered) {
        smoothScrollY = window.scrollY;
      } else {
        const lerp = 1 - Math.pow(0.001, dt);
        smoothScrollY += (window.scrollY - smoothScrollY) * lerp;
      }

      const g = pinDistance > 0 ? Math.max(0, Math.min(1, (smoothScrollY - pinTrigger.start) / pinDistance)) : 0;

      const helixProg = Math.min(1, g / (400 / 600));
      const targetL = helixProg * (601 + trailWindow);
      const targetR = helixProg * (621 + trailWindow);

      if (justEntered) {
        railL = targetL;
        railR = targetR;
      } else {
        const railLerp = 1 - Math.pow(0.01, dt);
        railL += (targetL - railL) * railLerp;
        railR += (targetR - railR) * railLerp;
      }

      const cL = Math.floor(railL);
      const fL = Math.max(0, cL - trailWindow);
      upperRailGeo.setDrawRange(fL, Math.max(0, Math.min(cL, 601) - fL + 1));

      const cR = Math.floor(railR);
      const fR = Math.max(0, cR - trailWindow);
      lowerRailGeo.setDrawRange(fR, Math.max(0, Math.min(cR, 621) - fR + 1));

      const helixTravel = helixProg * (yLoop + epSpan) - epSpan + 25;
      for (let i = 0; i < emCount; i++) {
        const arcPos = helixTravel + 6.2 * i;
        const vis = helixProg < 1 && arcPos > 0 && arcPos < yLoop;
        helixMeshes[i].visible = vis;
        if (vis) {
          const hScale = (helixMeshes[i].userData.hoverScale as number | undefined) ?? 1;
          deformHelixMesh(helixMeshes[i], Math.min(arcPos, yLoop - 0.001), hScale);
        }
      }

      let hoveredObj: THREE.Object3D | null = null;
      if (pointerInside) {
        raycaster.setFromCamera(pointerNdc, camera);
        const visibleCards = helixMeshes.filter((m) => m.visible);
        if (visibleCards.length > 0) {
          const hits = raycaster.intersectObjects(visibleCards, false);
          if (hits.length > 0) hoveredObj = hits[0].object;
        }
      }
      const hoverLerp = 1 - Math.pow(0.001, dt);
      for (let i = 0; i < emCount; i++) {
        const m = helixMeshes[i];
        const cur = (m.userData.hoverScale as number | undefined) ?? 1;
        const target = m === hoveredObj && m.visible ? 1.12 : 1;
        m.userData.hoverScale = cur + (target - cur) * hoverLerp;
      }

      const gridProg = Math.max(0, Math.min(1, (g - gridThreshold) / (1 - gridThreshold)));
      const subOpacity = Math.max(0, 1 - 4 * gridProg);
      const subEl = titleWrap.querySelector(".dim-subtitle");
      if (subEl instanceof HTMLElement) subEl.style.opacity = String(subOpacity);

      if (gridProg > 0 && !dividersInitialized) {
        const { height: ch, rows, rowGap, offsetY } = getGridLayout();
        const totalH = rows * ch + (rows - 1) * rowGap;
        if (isMobile()) {
          divGeo1.setFromPoints(buildHorizontalDivider(offsetY + 0.5 * totalH - ch - 0.5 * rowGap, false));
          divGeo2.setFromPoints(buildHorizontalDivider(offsetY + 0.5 * totalH - 2 * ch - 1.5 * rowGap, true));
        } else {
          divGeo1.setFromPoints(buildHorizontalDivider(offsetY, false));
          divGeo2.setFromPoints(buildHorizontalDivider(offsetY, false));
        }
        divGeo1.setDrawRange(0, 0);
        divGeo2.setDrawRange(0, 0);
        dividersInitialized = true;
      }

      if (dividersInitialized) {
        const lineEased = 1 - Math.pow(1 - Math.max(0, Math.min(1, (gridProg - 0.2) / 0.8)), 2.5);
        divGeo1.setDrawRange(0, Math.round(600 * lineEased));
        if (isMobile()) {
          const line2Raw = Math.max(0, Math.min(1, (gridProg - 0.28) / 0.72));
          divGeo2.setDrawRange(0, Math.round((1 - Math.pow(1 - line2Raw, 2.5)) * 600));
        } else {
          divGeo2.setDrawRange(0, 0);
        }
      }

      const halfFrustumH = Math.tan((camFov() * Math.PI) / 180 / 2) * camera.position.z;
      const halfFrustumW = halfFrustumH * camera.aspect;
      for (let i = 0; i < 6; i++) {
        const mesh = gridMeshes[i];
        if (!mesh) continue;
        const cardProg = Math.max(0, Math.min(1, (gridProg - 0.08 * i) / 0.4));
        if (cardProg <= 0 && !mesh.userData.wave) {
          mesh.visible = false;
          continue;
        }
        mesh.visible = true;
        const eased = 1 - Math.pow(1 - cardProg, 3);
        const dest = gridTargetPos(i);
        const col = i % colsCount;
        const startY = i < colsCount ? halfFrustumH + 2 * cardH : -halfFrustumH - 2 * cardH;
        const startX = col === 0 ? -halfFrustumW - 2 * cardW : col === colsCount - 1 ? halfFrustumW + 2 * cardW : dest.x;
        mesh.position.set(startX + (dest.x - startX) * eased, startY + (dest.y - startY) * eased, 0);

        mesh.userData.waveT += 1.08 * dt;
        mesh.userData.wave =
          cardProg < 1 ? Math.min(1, mesh.userData.wave + 1.8 * dt) : Math.max(0, mesh.userData.wave - 0.72 * dt);

        if (mesh.userData.wave > 0) {
          applyGridWave(mesh, mesh.userData.wave, mesh.userData.waveT, i);
          mesh.userData.waveFlat = false;
        } else if (!mesh.userData.waveFlat) {
          applyGridWave(mesh, 0, mesh.userData.waveT, i);
          mesh.userData.waveFlat = true;
        }
      }

      renderer.render(scene, camera);
    };

    syncTicker();
    renderFrame(gsap.ticker.time);

    return () => {
      stopTicker();
      window.removeEventListener("resize", handleResize);
      section.removeEventListener("pointermove", onPointerMove);
      section.removeEventListener("pointerleave", onPointerLeave);
      cancelAnimationFrame(resizeRaf);
      cancelAnimationFrame(refreshRaf);
      cancelAnimationFrame(bodyResizeRaf);
      bodyObserver.disconnect();
      pinTrigger.kill();
      renderer.dispose();
      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh || obj instanceof THREE.Line) {
          obj.geometry.dispose();
          if (obj.material instanceof THREE.Material) obj.material.dispose();
        }
      });
      helixTextures.forEach((t) => t.dispose());
      gridTextures.forEach((t) => t.dispose());
    };
  }, [orbitImages, gridImages]);

  return (
    <section id={id} aria-label="Design in Motion Showcase">
      <div ref={sectionRef} className="dim-section">
        <canvas ref={canvasRef} className="dim-canvas" aria-hidden="true" />

        <div className="dim-container">
          <div ref={titleWrapRef} className="dim-title-wrap">
            <div className="dim-title-stack">
              <h2 className="dim-marquee-text dim-top-word">Design in</h2>
              <span className="dim-subtitle">
                Exploring ideas through <br /> daily design practice.
              </span>
              <h2 className="dim-marquee-text dim-bottom-word">motion</h2>
            </div>
          </div>

          <div className="dim-spacer" />

          <div className="dim-bottom-bar">
            <p className="dim-small">
              Concepts, explorations, and interface <br />
              experiments shared openly as part of <br />
              our creative process.
            </p>

            <div className="dim-cta-wrap">
              <Link href={ctaHref} className="dim-cta">
                <span className="dim-cta-text-window">
                  <span className="dim-cta-text-reel">
                    <span>{ctaText}</span>
                    <span>{ctaText}</span>
                  </span>
                </span>
                <span className="dim-cta-arrow" aria-hidden="true">
                  <ArrowUpRight size={14} />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
