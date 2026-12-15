"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  attachStudioEnvironment,
  loadVayuGlb,
  type LoadedGlbEngine,
} from "@/lib/vayuGlb";

export function EngineModelViewer({
  modelUrl = "/models/vayu250.glb",
  modelCode = "VAYU 250",
}: {
  modelUrl?: string;
  modelCode?: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const explodedRef = useRef(false);
  const resetCamRef = useRef<(() => void) | null>(null);
  const [exploded, setExploded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    explodedRef.current = exploded;
  }, [exploded]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer;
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
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const disposeEnv = attachStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(35, 16 / 9, 0.1, 100);
    const defaultPos = new THREE.Vector3(0.4, 0.5, 6.2);
    camera.position.copy(defaultPos);

    const controls = new OrbitControls(camera, canvas);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 12;

    resetCamRef.current = () => {
      camera.position.copy(defaultPos);
      controls.target.set(0, 0, 0);
      controls.update();
    };

    scene.add(new THREE.AmbientLight(0xdbe6ff, 0.5));
    const dir1 = new THREE.DirectionalLight(0xffffff, 2.2);
    dir1.position.set(4, 6, 5);
    scene.add(dir1);
    const dir2 = new THREE.DirectionalLight(0xa9c3ea, 1.3);
    dir2.position.set(-5, -2, -4);
    scene.add(dir2);
    const rim = new THREE.DirectionalLight(0xff7a45, 0.7);
    rim.position.set(0, -4, 3);
    scene.add(rim);

    let disposed = false;
    let engine: LoadedGlbEngine | null = null;

    loadVayuGlb(modelUrl)
      .then((loaded) => {
        if (disposed) {
          loaded.dispose();
          return;
        }
        engine = loaded;
        // Slight front-three-quarter angle so embossed lettering & nozzle look sharp
        engine.pivot.rotation.y = -0.35;
        scene.add(engine.pivot);
        setReady(true);
      })
      .catch(() => {
        setReady(true);
      });

    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };

    handleResize();
    window.addEventListener("resize", handleResize);

    let currentExplode = 0;
    let rafId = 0;

    const animate = () => {
      const targetExplode = explodedRef.current ? 1 : 0;
      currentExplode += (targetExplode - currentExplode) * 0.08;

      if (engine) {
        engine.setExplodeAmount(currentExplode, "vertical");
        engine.spinningNodes.forEach((n) => {
          n.rotation.y += 0.015;
        });
      }

      controls.update();
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
      controls.dispose();
      engine?.dispose();
      disposeEnv();
      renderer.dispose();
    };
  }, [modelUrl]);

  return (
    <div
      ref={containerRef}
      className="model-viewer"
      data-state={ready ? "ready" : "loading"}
    >
      <span className="model-viewer__badge">
        Interactive 3D CAD · {modelCode}
      </span>

      <div
        style={{
          position: "absolute",
          top: 12,
          right: 12,
          zIndex: 4,
          display: "flex",
          gap: 8,
        }}
      >
        <button
          type="button"
          className="model-viewer__explode cursor-target"
          style={{ position: "static" }}
          data-cursor-label="Reset"
          onClick={() => resetCamRef.current?.()}
        >
          Reset view
        </button>

        <button
          type="button"
          className="model-viewer__explode cursor-target"
          style={{ position: "static" }}
          data-cursor-label={exploded ? "Assemble" : "Explode"}
          aria-pressed={exploded}
          onClick={() => setExploded((v) => !v)}
        >
          <span>Exploded view</span>
          <span className="model-viewer__state">{exploded ? "ON" : "OFF"}</span>
        </button>
      </div>

      <canvas ref={canvasRef} className="model-viewer__canvas" />

      <p className="model-viewer__hint">
        {exploded
          ? "Taken apart: starter, intake, compressor, diffuser, combustor, turbine and nozzle."
          : "Drag to turn the engine. Scroll or pinch to zoom."}
      </p>
    </div>
  );
}
