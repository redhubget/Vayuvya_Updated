"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { ENGINE_PRODUCTS } from "@/data/products";
import {
  attachStudioEnvironment,
  loadVayuGlb,
  type LoadedGlbEngine,
} from "@/lib/vayuGlb";

function MiniEngineStage({
  modelUrl,
  modelCode,
}: {
  modelUrl: string;
  modelCode: string;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    const scene = new THREE.Scene();
    const disposeEnv = attachStudioEnvironment(renderer, scene);

    const camera = new THREE.PerspectiveCamera(34, 4 / 3, 0.1, 100);
    camera.position.set(0.2, 0.45, 5.1);
    camera.lookAt(0, 0, 0);

    scene.add(new THREE.AmbientLight(0xdbe6ff, 0.6));
    const key = new THREE.DirectionalLight(0xffffff, 2.2);
    key.position.set(-3, 4, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xff5a1c, 1.0);
    rim.position.set(3, -2, -3);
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
        engine.pivot.rotation.z = Math.PI / 2.25;
        scene.add(engine.pivot);
      })
      .catch(() => {});

    const resize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    resize();
    window.addEventListener("resize", resize);

    let rafId = 0;
    const animate = (now: number) => {
      const t = now * 0.001;
      if (engine) {
        engine.pivot.rotation.y = t * 0.4;
        engine.spinningNodes.forEach((n) => {
          n.rotation.y += 0.03;
        });
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      engine?.dispose();
      disposeEnv();
      renderer.dispose();
    };
  }, [modelUrl]);

  return (
    <div
      ref={containerRef}
      style={{
        position: "relative",
        width: "100%",
        height: 340,
        border: "1px solid var(--line)",
        background:
          "radial-gradient(circle at 50% 45%, rgba(25, 65, 130, 0.25), rgba(255,90,28,0.08) 48%, #08090b 85%)",
        overflow: "hidden",
      }}
    >
      <canvas ref={canvasRef} style={{ width: "100%", height: "100%" }} />
      <span
        className="font-tech"
        style={{
          position: "absolute",
          bottom: 12,
          left: 14,
          fontSize: 11,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "var(--muted)",
        }}
      >
        Live 3D CAD · {modelCode}
      </span>
    </div>
  );
}

export function ProductsShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(ENGINE_PRODUCTS.length > 1);

  useEffect(() => {
    if (!autoplay || ENGINE_PRODUCTS.length <= 1) return;
    const id = setInterval(() => {
      setActiveIndex((i) => (i + 1) % ENGINE_PRODUCTS.length);
    }, 4500);
    return () => clearInterval(id);
  }, [autoplay]);

  const current = ENGINE_PRODUCTS[activeIndex] ?? ENGINE_PRODUCTS[0];
  const modelUrl = `/models/vayu${current.slug.replace("n", "")}.glb`;

  return (
    <section id="propulsion" className="showcase">
      <div className="showcase__grid-bg" aria-hidden="true" />
      <div className="showcase__scan" aria-hidden="true" />
      <div className="showcase__orb showcase__orb--fire" aria-hidden="true" />
      <div className="showcase__orb showcase__orb--blue" aria-hidden="true" />

      <div style={{ position: "relative", zIndex: 2 }}>
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "flex-end",
            gap: 24,
            marginBottom: 48,
          }}
        >
          <div>
            <p className="eyebrow">Propulsion</p>
            <h2 className="band__heading">Propulsion, for UAVs and beyond.</h2>
            <p className="section-description">
              {ENGINE_PRODUCTS.length > 1
                ? "Indigenous micro turbojets in three thrust classes, 100 N to 415 N."
                : "Indigenous 250 N class micro turbojet propulsion engineered in India."}
            </p>
          </div>

          {ENGINE_PRODUCTS.length > 1 && (
            <button
              type="button"
              className="btn-outline cursor-target"
              data-cursor-label="Autoplay"
              aria-pressed={autoplay}
              onClick={() => setAutoplay((v) => !v)}
            >
              Autoplay: {autoplay ? "ON" : "OFF"}
            </button>
          )}
        </div>

        <div
          role="tablist"
          aria-label="Micro turbojet thrust classes"
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 12,
            marginBottom: 36,
          }}
        >
          {ENGINE_PRODUCTS.map((engine, i) => {
            const isSelected = i === activeIndex;
            return (
              <button
                key={engine.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className="cursor-target"
                data-cursor-label={engine.modelCode}
                onClick={() => {
                  setActiveIndex(i);
                  setAutoplay(false);
                }}
                style={{
                  padding: "12px 22px",
                  border: `1px solid ${isSelected ? "var(--fire)" : "var(--line)"}`,
                  background: isSelected
                    ? "rgba(255, 90, 28, 0.14)"
                    : "rgba(13, 15, 18, 0.72)",
                  fontFamily: "var(--font-secondary), Rajdhani, sans-serif",
                  fontSize: 13,
                  fontWeight: 700,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: isSelected ? "var(--bone)" : "var(--muted)",
                }}
              >
                {engine.index} · {engine.name}
              </button>
            );
          })}
        </div>

        <div
          className="split"
          style={{
            border: "1px solid var(--line)",
            background: "rgba(8, 9, 11, 0.78)",
            backdropFilter: "blur(12px)",
            padding: "clamp(24px, 4vw, 52px)",
            alignItems: "center",
          }}
        >
          <MiniEngineStage modelUrl={modelUrl} modelCode={current.modelCode} />

          <div>
            <p className="eyebrow">
              {current.index} · {current.modelCode}
            </p>
            <h3
              className="font-display"
              style={{
                fontSize: "clamp(26px, 3vw, 42px)",
                fontWeight: 800,
                textTransform: "uppercase",
                margin: "0 0 12px",
              }}
            >
              {current.name}
            </h3>
            <p
              className="font-tech"
              style={{
                fontSize: 14,
                letterSpacing: "0.18em",
                textTransform: "uppercase",
                color: "var(--fire)",
                margin: "0 0 18px",
              }}
            >
              {current.quickSummary}
            </p>
            <p
              style={{
                fontSize: 16,
                lineHeight: 1.65,
                color: "#d4d0c8",
                margin: "0 0 28px",
              }}
            >
              {current.lead}
            </p>

            <dl
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: "14px 28px",
                margin: "0 0 32px",
                borderTop: "1px solid var(--line)",
                paddingTop: 20,
              }}
            >
              {current.quickSpecs.map((spec) => (
                <div key={spec.label}>
                  <dt
                    className="font-tech"
                    style={{
                      fontSize: 11,
                      letterSpacing: "0.2em",
                      textTransform: "uppercase",
                      color: "var(--muted)",
                    }}
                  >
                    {spec.label}
                  </dt>
                  <dd
                    className="font-display"
                    style={{
                      margin: "4px 0 0",
                      fontSize: 18,
                      fontWeight: 700,
                    }}
                  >
                    {spec.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div style={{ display: "flex", flexWrap: "wrap", gap: 14 }}>
              <Link
                href={current.href}
                className="btn-primary cursor-target"
                data-cursor-label={current.modelCode}
              >
                View details ↗
              </Link>
              <a
                href={current.datasheetUrl}
                download={current.datasheetFilename}
                className="btn-outline cursor-target"
                data-cursor-label="PDF"
              >
                Download Datasheet ↓
              </a>
            </div>
          </div>
        </div>

        {/* Direct PDF Datasheet Bar for All 3 Engines */}
        <div
          style={{
            marginTop: 24,
            padding: "18px 24px",
            border: "1px solid var(--line)",
            background: "rgba(8, 9, 11, 0.72)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
          }}
        >
          <span
            className="font-tech"
            style={{
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            Specification Datasheets (PDF)
          </span>

          <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
            {ENGINE_PRODUCTS.map((engine) => (
              <a
                key={`pdf-${engine.slug}`}
                href={engine.datasheetUrl}
                download={engine.datasheetFilename}
                className="btn-outline cursor-target"
                style={{ padding: "9px 16px", fontSize: 12 }}
                data-cursor-label="Download"
              >
                {engine.modelCode} Datasheet ↓
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
