import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";

export type EnginePartKey =
  | "starter"
  | "intake"
  | "compressor"
  | "diffuser"
  | "casing"
  | "combustor"
  | "turbine"
  | "nozzle";

export interface LoadedGlbEngine {
  pivot: THREE.Group;
  modelRoot: THREE.Object3D;
  spinningNodes: THREE.Object3D[];
  anchors: Record<EnginePartKey, THREE.Object3D>;
  flameGroup: THREE.Group;
  flameOuterMat: THREE.MeshBasicMaterial;
  flameCoreMat: THREE.MeshBasicMaterial;
  setExplodeAmount: (t: number, mode?: "vertical" | "horizontal") => void;
  setHighlightPart: (partKey: EnginePartKey | null) => void;
  setIgnitionAmount: (t: number, timeSec?: number) => void;
  dispose: () => void;
}

/**
 * Builds a high-contrast aerospace studio softbox environment map via PMREMGenerator.
 * Gives metallic cylindrical housings, CNC blades, and anodized cobalt cowls sharp specular gradients.
 */
export function attachStudioEnvironment(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene
): () => void {
  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();

  const studioScene = new THREE.Scene();
  studioScene.background = new THREE.Color(0x05080f);

  const geos: THREE.BufferGeometry[] = [];
  const mats: THREE.Material[] = [];

  const addPanel = (
    w: number,
    h: number,
    colorHex: number,
    intensity: number,
    pos: [number, number, number],
    lookAt: [number, number, number] = [0, 0, 0]
  ) => {
    const geo = new THREE.PlaneGeometry(w, h);
    const mat = new THREE.MeshBasicMaterial({
      color: new THREE.Color(colorHex).multiplyScalar(intensity),
      side: THREE.DoubleSide,
    });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(...pos);
    mesh.lookAt(...lookAt);
    studioScene.add(mesh);
    geos.push(geo);
    mats.push(mat);
  };

  // Primary overhead longitudinal key strip (creates razor specular line along engine spine)
  addPanel(26, 4.2, 0xffffff, 4.2, [0, 11, 2]);
  // Secondary front-top soft fill
  addPanel(16, 6, 0xdce8ff, 2.0, [-6, 7, 9]);
  // Cool stratospheric rim strip behind & above
  addPanel(24, 4.5, 0x7cb6ff, 3.1, [2, 6, -11]);
  // Side cool kicker
  addPanel(8, 12, 0x9ec4ff, 1.7, [-12, 1, 0]);
  // Subtle warm test-cell lower bounce
  addPanel(22, 5, 0xff7b3d, 0.95, [3, -9, 3]);
  // Soft right return panel
  addPanel(10, 8, 0xb8c6dd, 1.1, [12, 2, 4]);

  const rt = pmrem.fromScene(studioScene, 0.035);
  scene.environment = rt.texture;
  scene.environmentIntensity = 1.25;

  geos.forEach((g) => g.dispose());
  mats.forEach((m) => m.dispose());

  return () => {
    scene.environment = null;
    rt.dispose();
    pmrem.dispose();
  };
}

interface TrackedNode {
  obj: THREE.Object3D;
  basePos: THREE.Vector3;
  partKey: EnginePartKey;
  axialOffset: number;
  radialOffset: THREE.Vector3;
  meshes: THREE.Mesh[];
}

function classifyNode(name: string): {
  partKey: EnginePartKey;
  axialOffset: number;
  radialOffset: THREE.Vector3;
} {
  const n = name.toLowerCase();
  if (n.includes("starter")) {
    return {
      partKey: "starter",
      axialOffset: 0.22,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("intake_cowl") || n.includes("lettering")) {
    return {
      partKey: "intake",
      axialOffset: 0.14,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("intake_shroud")) {
    return {
      partKey: "intake",
      axialOffset: 0.095,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("compressor")) {
    return {
      partKey: "compressor",
      axialOffset: 0.055,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("diffuser") || n.includes("shaft")) {
    return {
      partKey: "diffuser",
      axialOffset: 0.0,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("casing_front")) {
    return {
      partKey: "casing",
      axialOffset: 0.04,
      radialOffset: new THREE.Vector3(0.11, 0, 0),
    };
  }
  if (n.includes("casing_mid") || n.includes("mount_band")) {
    return {
      partKey: "casing",
      axialOffset: -0.02,
      radialOffset: new THREE.Vector3(0.125, 0, 0),
    };
  }
  if (n.includes("casing_rear")) {
    return {
      partKey: "casing",
      axialOffset: -0.075,
      radialOffset: new THREE.Vector3(0.11, 0, 0),
    };
  }
  if (n.includes("harness")) {
    return {
      partKey: "casing",
      axialOffset: 0.02,
      radialOffset: new THREE.Vector3(0.08, 0, -0.05),
    };
  }
  if (n.includes("combustor") || n.includes("igniter")) {
    return {
      partKey: "combustor",
      axialOffset: -0.05,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("turbine_ngv")) {
    return {
      partKey: "turbine",
      axialOffset: -0.095,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("turbine")) {
    return {
      partKey: "turbine",
      axialOffset: -0.125,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("exhaust_flange")) {
    return {
      partKey: "nozzle",
      axialOffset: -0.155,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  if (n.includes("tailcone")) {
    return {
      partKey: "nozzle",
      axialOffset: -0.21,
      radialOffset: new THREE.Vector3(0, 0, 0),
    };
  }
  return {
    partKey: "nozzle",
    axialOffset: -0.185,
    radialOffset: new THREE.Vector3(0, 0, 0),
  };
}

function refineMaterialForStudio(
  mat: THREE.Material,
  nodeName: string,
  partKey: EnginePartKey
): THREE.Material {
  const std = mat.clone() as THREE.MeshStandardMaterial;
  if (!std.isMeshStandardMaterial) return std;

  const lower = nodeName.toLowerCase();

  // Upgrade anodized intake cowling to physical clearcoat for realistic sheen
  if (lower.includes("intake_cowl")) {
    const phys = new THREE.MeshPhysicalMaterial({
      color: std.color,
      map: std.map,
      normalMap: std.normalMap,
      roughnessMap: std.roughnessMap,
      metalnessMap: std.metalnessMap,
      metalness: Math.max(std.metalness, 0.72),
      roughness: Math.min(std.roughness, 0.28),
      clearcoat: 0.75,
      clearcoatRoughness: 0.14,
      envMapIntensity: 1.55,
    });
    std.dispose();
    return phys;
  }

  if (partKey === "compressor" || partKey === "turbine" || partKey === "diffuser") {
    std.metalness = Math.max(std.metalness, 0.88);
    std.roughness = Math.min(std.roughness, 0.24);
    std.envMapIntensity = 1.6;
  } else if (partKey === "combustor") {
    std.metalness = Math.max(std.metalness, 0.78);
    std.roughness = Math.min(std.roughness, 0.34);
    std.envMapIntensity = 1.35;
  } else {
    std.envMapIntensity = 1.4;
  }

  return std;
}

export async function loadVayuGlb(url: string): Promise<LoadedGlbEngine> {
  const loader = new GLTFLoader();
  const gltf = await loader.loadAsync(url);

  const modelRoot = gltf.scene;
  const pivot = new THREE.Group();
  const spinningNodes: THREE.Object3D[] = [];
  const tracked: TrackedNode[] = [];
  const originalEmissive = new Map<
    THREE.MeshStandardMaterial,
    { color: THREE.Color; intensity: number }
  >();

  const box = new THREE.Box3().setFromObject(modelRoot);
  const size = box.getSize(new THREE.Vector3());
  const center = box.getCenter(new THREE.Vector3());
  const maxDim = Math.max(size.x, size.y, size.z) || 1;
  const normScale = 3.6 / maxDim;

  modelRoot.scale.setScalar(normScale);
  modelRoot.position.set(
    -center.x * normScale,
    -center.y * normScale,
    -center.z * normScale
  );
  pivot.add(modelRoot);

  const container =
    modelRoot.children.length === 1 && modelRoot.children[0].children.length > 5
      ? modelRoot.children[0]
      : modelRoot;

  const partGroups: Record<EnginePartKey, THREE.Object3D[]> = {
    starter: [],
    intake: [],
    compressor: [],
    diffuser: [],
    casing: [],
    combustor: [],
    turbine: [],
    nozzle: [],
  };

  container.children.forEach((child) => {
    const info = classifyNode(child.name || "");
    const meshes: THREE.Mesh[] = [];

    child.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        mesh.castShadow = true;
        mesh.receiveShadow = true;

        if (Array.isArray(mesh.material)) {
          mesh.material = mesh.material.map((m) =>
            refineMaterialForStudio(m, child.name || "", info.partKey)
          );
        } else if (mesh.material) {
          mesh.material = refineMaterialForStudio(
            mesh.material,
            child.name || "",
            info.partKey
          );
        }

        const mats = Array.isArray(mesh.material)
          ? mesh.material
          : [mesh.material];
        mats.forEach((m) => {
          const std = m as THREE.MeshStandardMaterial;
          if (std && std.isMeshStandardMaterial && !originalEmissive.has(std)) {
            originalEmissive.set(std, {
              color: std.emissive.clone(),
              intensity: std.emissiveIntensity,
            });
          }
        });
        meshes.push(mesh);
      }
    });

    if (
      info.partKey === "compressor" ||
      child.name.toLowerCase().endsWith("_turbine")
    ) {
      spinningNodes.push(child);
    }

    tracked.push({
      obj: child,
      basePos: child.position.clone(),
      partKey: info.partKey,
      axialOffset: info.axialOffset,
      radialOffset: info.radialOffset,
      meshes,
    });
    partGroups[info.partKey].push(child);
  });

  const makeAnchorFor = (key: EnginePartKey): THREE.Object3D => {
    const list = partGroups[key];
    const target = list[0] ?? modelRoot;
    const targetBox = new THREE.Box3().setFromObject(target);
    const worldCenter = targetBox.getCenter(new THREE.Vector3());
    const localCenter = target.worldToLocal(worldCenter.clone());
    const anchor = new THREE.Object3D();
    anchor.position.copy(localCenter);
    target.add(anchor);
    return anchor;
  };

  const anchors: Record<EnginePartKey, THREE.Object3D> = {
    starter: makeAnchorFor("starter"),
    intake: makeAnchorFor("intake"),
    compressor: makeAnchorFor("compressor"),
    diffuser: makeAnchorFor("diffuser"),
    casing: makeAnchorFor("casing"),
    combustor: makeAnchorFor("combustor"),
    turbine: makeAnchorFor("turbine"),
    nozzle: makeAnchorFor("nozzle"),
  };

  // Multi-layered Mach-diamond afterburner plume anchored to Nozzle (-Y in GLB local coordinates)
  const flameGroup = new THREE.Group();
  const nozzleNode = partGroups.nozzle[0] ?? modelRoot;
  const nozzleBox = new THREE.Box3().setFromObject(nozzleNode);
  const nozzleCenter = nozzleBox.getCenter(new THREE.Vector3());
  const nozzleMin = nozzleNode.worldToLocal(
    new THREE.Vector3(nozzleCenter.x, nozzleBox.min.y, nozzleCenter.z)
  );
  flameGroup.position.copy(nozzleMin);

  const flameOuterMat = new THREE.MeshBasicMaterial({
    color: 0xff4d14,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });
  const flameCoreMat = new THREE.MeshBasicMaterial({
    color: 0xfff0c8,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
  });

  const extraGeos: THREE.BufferGeometry[] = [];
  const outerGeo = new THREE.ConeGeometry(0.032, 0.34, 32, 1, true);
  outerGeo.rotateX(Math.PI);
  outerGeo.translate(0, -0.17, 0);
  extraGeos.push(outerGeo);
  flameGroup.add(new THREE.Mesh(outerGeo, flameOuterMat));

  const coreGeo = new THREE.ConeGeometry(0.017, 0.21, 28, 1, true);
  coreGeo.rotateX(Math.PI);
  coreGeo.translate(0, -0.105, 0);
  extraGeos.push(coreGeo);
  flameGroup.add(new THREE.Mesh(coreGeo, flameCoreMat));

  // 4 glowing Mach shock-diamond nodes inside the exhaust plume
  const diamondGeo = new THREE.OctahedronGeometry(0.014, 1);
  diamondGeo.scale(1, 2.2, 1);
  extraGeos.push(diamondGeo);
  for (let d = 0; d < 4; d++) {
    const diamond = new THREE.Mesh(diamondGeo, flameCoreMat);
    diamond.position.y = -0.042 - d * 0.048;
    const s = 1 - d * 0.16;
    diamond.scale.set(s, s, s);
    flameGroup.add(diamond);
  }

  flameGroup.visible = false;
  nozzleNode.add(flameGroup);

  const setExplodeAmount = (
    t: number,
    mode: "vertical" | "horizontal" = "vertical"
  ) => {
    const k = Math.max(0, Math.min(1, t));
    tracked.forEach((item) => {
      item.obj.position.copy(item.basePos);
      item.obj.position.y += item.axialOffset * k;
      if (mode === "horizontal") {
        item.obj.position.x += item.radialOffset.x * 0.45 * k;
        item.obj.position.z -= item.radialOffset.x * 0.85 * k;
      } else {
        item.obj.position.x += item.radialOffset.x * k;
        item.obj.position.z += item.radialOffset.z * k;
      }
    });
  };

  const setHighlightPart = (partKey: EnginePartKey | null) => {
    tracked.forEach((item) => {
      const isHot = partKey !== null && item.partKey === partKey;
      item.meshes.forEach((m) => {
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        mats.forEach((mat) => {
          const std = mat as THREE.MeshStandardMaterial;
          if (!std || !std.isMeshStandardMaterial) return;
          const orig = originalEmissive.get(std);
          if (isHot) {
            std.emissive.setHex(0xff5a1c);
            std.emissiveIntensity = 0.52;
          } else if (orig) {
            std.emissive.copy(orig.color);
            std.emissiveIntensity = orig.intensity;
          }
        });
      });
    });
  };

  const setIgnitionAmount = (t: number, timeSec = 0) => {
    const k = Math.max(0, Math.min(1, t));
    const flicker = 0.94 + Math.sin(timeSec * 38) * 0.06;
    flameOuterMat.opacity = k * 0.56 * flicker;
    flameCoreMat.opacity = k * 0.88 * flicker;
    flameGroup.scale.set(
      0.78 + k * 0.34,
      (0.32 + k * 1.15) * flicker,
      0.78 + k * 0.34
    );
    flameGroup.visible = k > 0.02;

    partGroups.combustor.forEach((grp) => {
      grp.traverse((o) => {
        if ((o as THREE.Mesh).isMesh) {
          const m = (o as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (m && m.isMeshStandardMaterial) {
            m.emissive.setHex(0xff4500);
            m.emissiveIntensity = k * 0.65 * flicker;
          }
        }
      });
    });
  };

  const dispose = () => {
    extraGeos.forEach((g) => g.dispose());
    flameOuterMat.dispose();
    flameCoreMat.dispose();
    modelRoot.traverse((obj) => {
      if ((obj as THREE.Mesh).isMesh) {
        const m = obj as THREE.Mesh;
        m.geometry?.dispose();
        const mats = Array.isArray(m.material) ? m.material : [m.material];
        mats.forEach((mat) => mat?.dispose());
      }
    });
  };

  return {
    pivot,
    modelRoot,
    spinningNodes,
    anchors,
    flameGroup,
    flameOuterMat,
    flameCoreMat,
    setExplodeAmount,
    setHighlightPart,
    setIgnitionAmount,
    dispose,
  };
}
