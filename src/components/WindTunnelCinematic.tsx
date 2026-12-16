"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import {
  attachStudioEnvironment,
  loadVayuGlb,
  type EnginePartKey,
  type LoadedGlbEngine,
} from "@/lib/vayuGlb";
import { ENGINE_PARTS } from "@/data/site";

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function band(p: number, start: number, end: number) {
  return clamp01((p - start) / (end - start));
}

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

export function WindTunnelCinematic() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const webglCanvasRef = useRef<HTMLCanvasElement>(null);
  const cloudsCanvasRef = useRef<HTMLCanvasElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const anatomyRef = useRef<HTMLDivElement>(null);
  const thrustRef = useRef<HTMLDivElement>(null);
  const calloutsRef = useRef<HTMLOListElement>(null);
  const targetsRef = useRef<HTMLDivElement>(null);
  const mobileDeckRef = useRef<HTMLDivElement>(null);
  const hotPartRef = useRef<EnginePartKey | null>(null);
  const pinnedPartRef = useRef<EnginePartKey | null>(null);

  const [staticMotion, setStaticMotion] = useState(false);
  const [mobilePartIdx, setMobilePartIdx] = useState(0);
  const mobilePartIdxRef = useRef(0);

  useEffect(() => {
    mobilePartIdxRef.current = mobilePartIdx;
    pinnedPartRef.current = ENGINE_PARTS[mobilePartIdx]?.key ?? null;
  }, [mobilePartIdx]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      setStaticMotion(true);
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("static-motion", staticMotion);
  }, [staticMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = webglCanvasRef.current;
    const cloudsCanvas = cloudsCanvasRef.current;
    if (!section || !stage || !canvas || !cloudsCanvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.22;

    const scene = new THREE.Scene();
    const disposeEnv = attachStudioEnvironment(renderer, scene);

    // Telephoto 27deg lens for monumental aerospace product photography look
    const camera = new THREE.PerspectiveCamera(27, 16 / 9, 0.1, 100);
    camera.position.set(0, 0.35, 7.2);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xd4e2ff, 0.18));

    const keyLight = new THREE.DirectionalLight(0xfff7ed, 2.6);
    keyLight.position.set(-2.4, 5.5, 4.2);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.width = 1024;
    keyLight.shadow.mapSize.height = 1024;
    keyLight.shadow.camera.near = 1;
    keyLight.shadow.camera.far = 16;
    keyLight.shadow.camera.left = -3.5;
    keyLight.shadow.camera.right = 3.5;
    keyLight.shadow.camera.top = 3.5;
    keyLight.shadow.camera.bottom = -3.5;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const coolRim = new THREE.DirectionalLight(0x7cb6ff, 2.1);
    coolRim.position.set(3.8, 2.2, -4.0);
    scene.add(coolRim);

    const fireUnder = new THREE.PointLight(0xff5a1c, 0, 11);
    fireUnder.position.set(2.4, -0.35, 0.7);
    scene.add(fireUnder);

    const standGroup = new THREE.Group();
    const standMat = new THREE.MeshStandardMaterial({
      color: 0x161b24,
      metalness: 0.85,
      roughness: 0.3,
      transparent: true,
      opacity: 1,
    });

    const pylonShape = new THREE.Shape();
    pylonShape.moveTo(-0.09, -1.65);
    pylonShape.lineTo(0.11, -1.65);
    pylonShape.lineTo(0.055, -0.56);
    pylonShape.lineTo(-0.055, -0.56);
    pylonShape.closePath();

    const pylonGeo = new THREE.ExtrudeGeometry(pylonShape, {
      depth: 0.06,
      bevelEnabled: true,
      bevelThickness: 0.008,
      bevelSize: 0.008,
      bevelSegments: 2,
    });
    pylonGeo.center();

    const pylon1 = new THREE.Mesh(pylonGeo, standMat);
    pylon1.position.set(-0.62, -1.16, 0);
    pylon1.rotation.z = -0.08;
    pylon1.castShadow = true;
    pylon1.receiveShadow = true;

    const pylon2 = new THREE.Mesh(pylonGeo, standMat);
    pylon2.position.set(0.58, -1.16, 0);
    pylon2.rotation.z = 0.08;
    pylon2.castShadow = true;
    pylon2.receiveShadow = true;

    const basePlateGeo = new THREE.BoxGeometry(2.6, 0.06, 0.8);
    const basePlate = new THREE.Mesh(basePlateGeo, standMat);
    basePlate.position.set(0, -1.72, 0);
    basePlate.receiveShadow = true;

    const shadowPlaneGeo = new THREE.PlaneGeometry(14, 14);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.35 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -1.69;
    shadowPlane.receiveShadow = true;

    standGroup.add(pylon1, pylon2, basePlate, shadowPlane);
    scene.add(standGroup);

    let disposed = false;
    let engine: LoadedGlbEngine | null = null;

    loadVayuGlb("/models/vayu250.glb")
      .then((loaded) => {
        if (disposed) {
          loaded.dispose();
          return;
        }
        engine = loaded;
        engine.pivot.rotation.z = Math.PI / 2;
        scene.add(engine.pivot);
      })
      .catch(() => {});

    const ctx = cloudsCanvas.getContext("2d");
    const particles = Array.from({ length: 58 }, (_, i) => ({
      x: (i / 58) * 1.2,
      y: 0.12 + ((i * 37) % 76) / 100,
      len: 0.08 + ((i * 19) % 15) / 100,
      speed: 0.0024 + ((i * 13) % 10) * 0.0005,
      alpha: 0.09 + ((i * 7) % 10) * 0.014,
    }));

    const puffs = Array.from({ length: 16 }, (_, i) => ({
      x: (i / 16) * 1.25,
      y: 0.28 + ((i * 23) % 44) / 100,
      r: 0.16 + ((i * 11) % 14) / 100,
      speed: 0.0009 + ((i * 5) % 6) * 0.0003,
    }));

    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;
    let rafId = 0;

    const handleResize = () => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h || !renderer) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();

      cloudsCanvas.width = w;
      cloudsCanvas.height = h;
    };

    const handlePointer = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      const px = e.clientX - rect.left;
      const py = e.clientY - rect.top;
      section.style.setProperty("--mx", `${px}px`);
      section.style.setProperty("--my", `${py}px`);
      pointerX = (px / Math.max(1, rect.width) - 0.5) * 2;
      pointerY = (py / Math.max(1, rect.height) - 0.5) * 2;
    };

    const handleScroll = () => {
      if (staticMotion) {
        scrollProgress = 0.44;
        section.style.setProperty("--progress", "0.44");
        section.style.setProperty("--exit", "1");
        section.style.setProperty("--fill", "1");
        return;
      }

      const rect = section.getBoundingClientRect();
      const maxTravel = section.offsetHeight - stage.offsetHeight;
      scrollProgress = maxTravel > 0 ? clamp01(-rect.top / maxTravel) : 0;
      section.style.setProperty("--progress", scrollProgress.toFixed(4));
      const exit = band(scrollProgress, 0.04, 0.2);
      const fill = band(scrollProgress, 0.0, 0.14);
      section.style.setProperty("--exit", exit.toFixed(4));
      section.style.setProperty("--fill", fill.toFixed(4));
    };

    handleResize();
    handleScroll();

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll, { passive: true });
    stage.addEventListener("mousemove", handlePointer, { passive: true });

    const tmpVec = new THREE.Vector3();

    const renderFrame = (timeMs: number) => {
      const t = timeMs * 0.001;
      const p = scrollProgress;

      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const aspect = w / Math.max(1, h);
      const isMobile = w < 768;

      const explodeIn = band(p, 0.16, 0.28);
      const explodeOut = band(p, 0.6, 0.72);
      const explode = explodeIn * (1 - explodeOut);

      const ignition = band(p, 0.7, 0.86);
      fireUnder.intensity = ignition * 10.5;

      // Dynamic black-to-gray studio gradient across hero & anatomy phases
      if (backdropRef.current) {
        const skyPhase = 1 - band(p, 0.16, 0.3);
        const studioPhase = band(p, 0.16, 0.3) * (1 - band(p, 0.64, 0.78));
        const firePhase = band(p, 0.64, 0.82);

        const topR = Math.round(skyPhase * 28 + studioPhase * 34 + firePhase * 36);
        const topG = Math.round(skyPhase * 30 + studioPhase * 37 + firePhase * 24);
        const topB = Math.round(skyPhase * 35 + studioPhase * 42 + firePhase * 22);

        const midR = Math.round(skyPhase * 76 + studioPhase * 92 + firePhase * 96);
        const midG = Math.round(skyPhase * 80 + studioPhase * 96 + firePhase * 62);
        const midB = Math.round(skyPhase * 88 + studioPhase * 104 + firePhase * 50);

        const glowX = 50 + Math.round(firePhase * 22);
        const glowY = isMobile ? 48 - Math.round(explode * 6) : 44;

        backdropRef.current.style.background = isMobile
          ? `
          radial-gradient(94% 34% at ${glowX}% ${glowY}%, rgba(${midR}, ${midG}, ${midB}, ${
            0.56 + firePhase * 0.24
          }), rgba(${topR}, ${topG}, ${topB}, 0.88) 50%, #060708 82%),
          linear-gradient(180deg, #060708 0%, #1c1f25 50%, #060708 100%)
        `
          : `
          radial-gradient(82% 62% at ${glowX}% ${glowY}%, rgba(${midR}, ${midG}, ${midB}, ${
            0.54 + firePhase * 0.24
          }), rgba(${topR}, ${topG}, ${topB}, 0.92) 56%, #07080a 100%),
          linear-gradient(180deg, #060708 0%, #23262c 52%, #08090b 100%)
        `;
        backdropRef.current.style.setProperty(
          "--grid-alpha",
          (studioPhase * 0.14).toFixed(3)
        );
      }

      // Fade test stand smoothly during exploded inspection (visible in hero & thrust like CloudFront)
      const standAlpha = clamp01(1 - explode * 1.45);
      standMat.opacity = standAlpha;
      shadowPlaneMat.opacity = 0.35 * standAlpha;
      standGroup.visible = standAlpha > 0.02;

      if (engine) {
        engine.setExplodeAmount(explode, "horizontal");
        engine.setIgnitionAmount(ignition, t);

        const activePart = isMobile
          ? (hotPartRef.current ??
            pinnedPartRef.current ??
            ENGINE_PARTS[mobilePartIdxRef.current]?.key ??
            null)
          : (hotPartRef.current ?? pinnedPartRef.current);
        engine.setHighlightPart(explode > 0.12 ? activePart : null);

        engine.pivot.rotation.z = Math.PI / 2;
        if (isMobile) {
          const baseYaw = lerp(-0.18, 0.04, explode) + ignition * 0.14;
          const basePitch = lerp(0.14, 0.18, explode);
          engine.pivot.rotation.y = baseYaw;
          engine.pivot.rotation.x = basePitch;
          engine.pivot.position.x = -ignition * 0.55;
          engine.pivot.position.y =
            Math.sin(t * 0.9) * (staticMotion ? 0 : 0.015) + explode * 0.72;
        } else {
          engine.pivot.rotation.y = lerp(-0.26, 0.08, explode) + ignition * 0.16 + pointerX * 0.06;
          engine.pivot.rotation.x = lerp(0.16, 0.22, explode) - pointerY * 0.04;
          engine.pivot.position.x = 0;
          engine.pivot.position.y =
            Math.sin(t * 0.9) * (staticMotion ? 0 : 0.02) - explode * 0.06;
        }

        const spinSpeed = staticMotion ? 0 : 0.035 + ignition * 0.36;
        engine.spinningNodes.forEach((n) => {
          n.rotation.y += spinSpeed;
        });
      }

      // Compute aspect-aware camera distance so full 8.4-unit exploded assembly stays inside screen
      const tanHalfV = Math.tan(THREE.MathUtils.degToRad(27 / 2));
      const tanHalfH = tanHalfV * Math.max(0.35, aspect);

      let targetZ: number;
      if (isMobile) {
        const neededWidth = lerp(4.4, 9.2, explode) + ignition * 1.15;
        const zW = neededWidth / 2 / tanHalfH;
        targetZ = Math.max(7.6, zW);
      } else {
        const neededWidth = lerp(4.4, 8.9, explode);
        const zW = neededWidth / 2 / tanHalfH;
        targetZ = Math.max(7.2, zW) - ignition * 0.45;
      }
      camera.position.z += (targetZ - camera.position.z) * 0.1;

      renderer?.render(scene, camera);

      const anatomyAlpha = band(p, 0.18, 0.24) * (1 - band(p, 0.31, 0.36));
      if (anatomyRef.current) {
        anatomyRef.current.style.opacity = anatomyAlpha.toFixed(3);
        anatomyRef.current.style.transform = `translateY(${((1 - anatomyAlpha) * 16).toFixed(1)}px)`;
      }

      const thrustAlpha = band(p, 0.72, 0.8);
      if (thrustRef.current) {
        thrustRef.current.style.opacity = thrustAlpha.toFixed(3);
        thrustRef.current.style.transform = `translateY(${((1 - thrustAlpha) * 16).toFixed(1)}px)`;
      }

      const calloutVis = band(p, 0.27, 0.33) * (1 - band(p, 0.56, 0.62));
      if (mobileDeckRef.current) {
        mobileDeckRef.current.style.opacity = isMobile ? calloutVis.toFixed(3) : "0";
        mobileDeckRef.current.style.pointerEvents =
          isMobile && calloutVis > 0.2 ? "auto" : "none";
      }

      const svgEl = svgRef.current;
      const lines = svgEl?.querySelectorAll("line");
      const circles = svgEl?.querySelectorAll("circle");
      const calloutItems = calloutsRef.current?.querySelectorAll<HTMLLIElement>("li");
      const targetBtns = targetsRef.current?.querySelectorAll<HTMLButtonElement>("button");

      if (engine) {
        engine.pivot.updateMatrixWorld(true);
        camera.updateMatrixWorld(true);

        if (isMobile) {
          // Match CloudFront mobile: project parts left-to-right first so leader lines never cross
          const upperSlots = [0.12, 0.37, 0.63, 0.88];
          const lowerSlots = [0.14, 0.39, 0.64, 0.88];
          const projected = ENGINE_PARTS.map((part, idx) => {
            const anchor = engine!.anchors[part.key];
            anchor.getWorldPosition(tmpVec);
            tmpVec.project(camera);
            return {
              idx,
              px: Math.max(16, Math.min(w - 16, (tmpVec.x * 0.5 + 0.5) * w)),
              py: (-tmpVec.y * 0.5 + 0.5) * h,
            };
          }).sort((a, b) => a.px - b.px);

          let upperIdx = 0;
          let lowerIdx = 0;
          projected.forEach(({ idx, px, py }, sortedPos) => {
            const isUpper = sortedPos % 2 === 0;
            const slotFrac = isUpper
              ? upperSlots[upperIdx++ % 4]
              : lowerSlots[lowerIdx++ % 4];
            const cardX = Math.max(42, Math.min(w - 42, slotFrac * w));
            const cardY = isUpper ? Math.round(h * 0.505) : Math.round(h * 0.59);

            const card = calloutItems?.[idx];
            if (card) {
              card.style.left = `${cardX.toFixed(1)}px`;
              card.style.top = `${cardY.toFixed(1)}px`;
              card.style.setProperty("--show", calloutVis.toFixed(3));
              card.style.pointerEvents = calloutVis > 0.2 ? "auto" : "none";
            }

            const btn = targetBtns?.[idx];
            if (btn) {
              const clampedPx = Math.max(24, Math.min(w - 24, px));
              btn.style.left = `${clampedPx.toFixed(1)}px`;
              btn.style.top = `${py.toFixed(1)}px`;
              btn.style.pointerEvents = calloutVis > 0.2 ? "auto" : "none";
              btn.style.opacity = calloutVis > 0.2 ? "1" : "0";
            }

            const line = lines?.[idx];
            const circle = circles?.[idx];
            if (line && circle) {
              circle.setAttribute("cx", px.toFixed(1));
              circle.setAttribute("cy", py.toFixed(1));
              circle.setAttribute("opacity", calloutVis.toFixed(3));

              line.setAttribute("x1", px.toFixed(1));
              line.setAttribute("y1", py.toFixed(1));
              line.setAttribute("x2", cardX.toFixed(1));
              line.setAttribute("y2", cardY.toFixed(1));
              line.setAttribute("opacity", calloutVis.toFixed(3));
            }
          });
        } else {
          const topSlots = [0.13, 0.37, 0.63, 0.87];
          const botSlots = [0.15, 0.39, 0.62, 0.86];
          let topIdx = 0;
          let botIdx = 0;

          ENGINE_PARTS.forEach((part, i) => {
            const anchor = engine!.anchors[part.key];
            anchor.getWorldPosition(tmpVec);
            tmpVec.project(camera);

            const px = (tmpVec.x * 0.5 + 0.5) * w;
            const py = (-tmpVec.y * 0.5 + 0.5) * h;

            const above = i % 2 === 0;
            const slotFrac = above
              ? topSlots[topIdx++ % 4]
              : botSlots[botIdx++ % 4];

            const cardW = 206;
            const margin = cardW / 2 + 18;
            const cardX = Math.max(margin, Math.min(w - margin, slotFrac * w));
            const cardY = above
              ? Math.max(88, Math.min(h * 0.22, py - 150))
              : Math.min(h - 148, Math.max(h * 0.67, py + 115));

            const card = calloutItems?.[i];
            if (card) {
              card.style.left = `${cardX.toFixed(1)}px`;
              card.style.top = `${cardY.toFixed(1)}px`;
              card.style.setProperty("--show", calloutVis.toFixed(3));
              card.style.pointerEvents = calloutVis > 0.2 ? "auto" : "none";
            }

            const btn = targetBtns?.[i];
            if (btn) {
              btn.style.left = `${px.toFixed(1)}px`;
              btn.style.top = `${py.toFixed(1)}px`;
              btn.style.pointerEvents = calloutVis > 0.2 ? "auto" : "none";
              btn.style.opacity = calloutVis > 0.2 ? "1" : "0";
            }

            const line = lines?.[i];
            const circle = circles?.[i];
            if (line && circle) {
              const cardH = card?.offsetHeight || 84;
              circle.setAttribute("cx", px.toFixed(1));
              circle.setAttribute("cy", py.toFixed(1));
              circle.setAttribute("opacity", calloutVis.toFixed(3));

              line.setAttribute("x1", px.toFixed(1));
              line.setAttribute("y1", py.toFixed(1));
              line.setAttribute("x2", cardX.toFixed(1));
              line.setAttribute("y2", (above ? cardY + cardH : cardY).toFixed(1));
              line.setAttribute("opacity", calloutVis.toFixed(3));
            }
          });
        }
      }

      if (ctx) {
        ctx.clearRect(0, 0, w, h);

        const speedMult = 1 + ignition * 4.5;
        puffs.forEach((pf) => {
          if (!staticMotion) {
            pf.x += pf.speed * speedMult;
            if (pf.x > 1.25) pf.x = -0.25;
          }
          const cx = pf.x * w;
          const cy = pf.y * h;
          const rad = pf.r * w;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
          g.addColorStop(
            0,
            ignition > 0.4
              ? "rgba(255, 115, 50, 0.08)"
              : "rgba(200, 206, 216, 0.065)"
          );
          g.addColorStop(1, "rgba(8, 9, 11, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(cx, cy, rad, 0, Math.PI * 2);
          ctx.fill();
        });

        particles.forEach((pt) => {
          if (!staticMotion) {
            pt.x += pt.speed * speedMult;
            if (pt.x > 1.15) pt.x = -0.15;
          }
          const sx = pt.x * w;
          const sy = pt.y * h;
          const len = pt.len * w * (1 + ignition * 0.7);
          const grad = ctx.createLinearGradient(sx - len, sy, sx, sy);
          grad.addColorStop(0, "rgba(205, 210, 218, 0)");
          grad.addColorStop(
            1,
            ignition > 0.4
              ? `rgba(255, 145, 74, ${(pt.alpha * 1.6).toFixed(3)})`
              : `rgba(215, 220, 228, ${pt.alpha.toFixed(3)})`
          );
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(sx - len, sy);
          ctx.lineTo(sx, sy);
          ctx.stroke();
        });
      }

      rafId = requestAnimationFrame(renderFrame);
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
      stage.removeEventListener("mousemove", handlePointer);
      pylonGeo.dispose();
      basePlateGeo.dispose();
      shadowPlaneGeo.dispose();
      standMat.dispose();
      shadowPlaneMat.dispose();
      engine?.dispose();
      disposeEnv();
      renderer?.dispose();
    };
  }, [staticMotion]);

  const syncHotDom = () => {
    const active = hotPartRef.current ?? pinnedPartRef.current;
    const callouts = calloutsRef.current?.querySelectorAll("li");
    const lines = svgRef.current?.querySelectorAll("line");
    const targets = targetsRef.current?.querySelectorAll("button");
    ENGINE_PARTS.forEach((p, i) => {
      const hot = p.key === active;
      callouts?.[i]?.classList.toggle("is-hot", hot);
      lines?.[i]?.classList.toggle("is-hot", hot);
      targets?.[i]?.classList.toggle("is-hot", hot);
    });
  };

  const setHot = (key: EnginePartKey | null) => {
    hotPartRef.current = key;
    syncHotDom();
  };

  const togglePin = (key: EnginePartKey) => {
    pinnedPartRef.current = pinnedPartRef.current === key ? null : key;
    const idx = ENGINE_PARTS.findIndex((p) => p.key === key);
    if (idx >= 0) setMobilePartIdx(idx);
    syncHotDom();
  };

  const selectMobilePart = (idx: number) => {
    const part = ENGINE_PARTS[idx];
    if (!part) return;
    setMobilePartIdx(idx);
    pinnedPartRef.current = part.key;
    hotPartRef.current = null;
    syncHotDom();
  };

  const activeMobilePart = ENGINE_PARTS[mobilePartIdx] ?? ENGINE_PARTS[0];

  return (
    <section
      ref={sectionRef}
      id="top"
      className={`journey ${staticMotion ? "is-static" : ""}`}
      aria-label="Wind-tunnel engine cinematic"
    >
      <div ref={stageRef} className="journey__stage">
        <div
          ref={backdropRef}
          className="journey__backdrop"
          aria-hidden="true"
        />
        <a href="#beyond" className="journey__skip">
          Skip the cinematic
        </a>

        <canvas
          ref={webglCanvasRef}
          className="journey__canvas"
          aria-hidden="true"
        />
        <canvas ref={cloudsCanvasRef} className="clouds" aria-hidden="true" />
        <div className="torch" aria-hidden="true" />

        <div className="hero-copy">
          <h1>
            <span className="hero-line--1">Engineered</span>
            <span className="hero-line--2 hero-outline">for the sky.</span>
          </h1>
        </div>

        <div
          ref={anatomyRef}
          className="chapter chapter--anatomy"
          style={{ opacity: 0 }}
        >
          <h2>Anatomy of thrust.</h2>
          <p>
            Every major assembly separated — hover or tap any component to
            inspect its role.
          </p>
        </div>

        <svg ref={svgRef} className="callout-lines" aria-hidden="true">
          {ENGINE_PARTS.map((p) => (
            <line key={`l-${p.index}`} />
          ))}
          {ENGINE_PARTS.map((p) => (
            <circle key={`c-${p.index}`} r="4" />
          ))}
        </svg>

        <div ref={targetsRef} className="part-targets">
          {ENGINE_PARTS.map((part) => (
            <button
              key={part.index}
              type="button"
              className="part-target cursor-target"
              data-cursor-label={part.cursorLabel}
              aria-label={`${part.name}: ${part.description}`}
              onClick={() => togglePin(part.key)}
              onMouseEnter={() => setHot(part.key)}
              onMouseLeave={() => setHot(null)}
              onFocus={() => setHot(part.key)}
              onBlur={() => setHot(null)}
            />
          ))}
        </div>

        <ol ref={calloutsRef} className="callouts" aria-label="Engine anatomy">
          {ENGINE_PARTS.map((part, idx) => (
            <li
              key={part.index}
              className="callout cursor-target"
              data-cursor-label={part.cursorLabel}
              onMouseEnter={() => setHot(part.key)}
              onMouseLeave={() => setHot(null)}
              onClick={() => selectMobilePart(idx)}
            >
              <div className="callout__head">
                <span className="callout__idx">{part.index}</span>
                <span className="callout__title callout__title--full">{part.name}</span>
                <span className="callout__title callout__title--short">
                  {part.key === "casing"
                    ? "Casing"
                    : part.key === "turbine"
                    ? "Turbine"
                    : part.key === "nozzle"
                    ? "Nozzle"
                    : part.key === "intake"
                    ? "Intake"
                    : part.name}
                </span>
              </div>
              <p className="callout__desc">{part.description}</p>
            </li>
          ))}
        </ol>

        {/* Mobile Bottom Active Component Detail Card (updated by tapping any leader-line callout) */}
        <div
          ref={mobileDeckRef}
          className="mobile-anatomy"
          style={{ opacity: 0, pointerEvents: "none" }}
        >
          <div className="mobile-anatomy__card">
            <div className="callout__head">
              <span className="callout__idx">{activeMobilePart.index}</span>
              <span className="callout__title">{activeMobilePart.name}</span>
            </div>
            <p className="callout__desc">{activeMobilePart.description}</p>
          </div>
        </div>

        <div
          ref={thrustRef}
          className="chapter chapter--thrust"
          style={{ opacity: 0 }}
        >
          <h2>Thrust.</h2>
          <p>
            Technically validated by the GTRE expert panel. Now working with
            DRDO on next-generation M.A.L.E UAVs.
          </p>
        </div>

        <div className="scene-tools">
          <div id="scene-status" className="scene-status">
            <span className="scene-status__dot" />
            <span>{staticMotion ? "Still experience" : "Scroll to explore"}</span>
          </div>

          <button
            id="motion-toggle"
            type="button"
            className="motion-toggle cursor-target"
            data-cursor-label={staticMotion ? "Play" : "Pause"}
            onClick={() => setStaticMotion((v) => !v)}
          >
            {staticMotion ? "Enable motion ▷" : "Reduce motion Ⅱ"}
          </button>
        </div>
      </div>
    </section>
  );
}
