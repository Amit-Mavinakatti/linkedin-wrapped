import * as THREE from "three";

let state = null;
let activeScene = "";


function material(color, opacity = 0.55, metalness = 0.65, roughness = 0.25) {
  return new THREE.MeshPhysicalMaterial({
    color,
    transparent: true,
    opacity,
    metalness,
    roughness,
    clearcoat: 1,
    clearcoatRoughness: 0.2
  });
}

function addMesh(group, geometry, mat, x, y, z, sx = 1, sy = 1, sz = 1) {
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.position.set(x, y, z);
  mesh.scale.set(sx, sy, sz);
  group.add(mesh);
  return mesh;
}

function addLine(group, points, color, opacity = 0.35) {
  const geometry = new THREE.BufferGeometry().setFromPoints(
    points.map(p => new THREE.Vector3(...p))
  );
  const line = new THREE.Line(
    geometry,
    new THREE.LineBasicMaterial({ color, transparent: true, opacity })
  );
  group.add(line);
  return line;
}

function addParticles(group, color, count = 100, spread = 7) {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    const a = i * 12.9898;
    positions[i * 3] = (Math.sin(a) * 0.5 + 0.5) * spread - spread / 2;
    positions[i * 3 + 1] = (Math.sin(a * 2.3) * 0.5 + 0.5) * spread - spread / 2;
    positions[i * 3 + 2] = (Math.sin(a * 4.1) * 0.5 + 0.5) * 3 - 1.5;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const points = new THREE.Points(
    geometry,
    new THREE.PointsMaterial({
      color,
      size: 0.035,
      transparent: true,
      opacity: 0.58,
      sizeAttenuation: true
    })
  );
  group.add(points);
  return points;
}

function makeCover(group, accent, second, white) {
  // A monumental kinetic sculpture, deliberately weighted to the right.
  const sculpture = new THREE.Group();
  sculpture.position.set(1.55, 0.15, 0);
  group.add(sculpture);

  for (let i = 0; i < 5; i++) {
    const ring = addMesh(
      sculpture,
      new THREE.TorusGeometry(1.1 + i * 0.34, 0.012, 12, 180),
      material(i % 2 ? second : accent, 0.55),
      0, 0, -i * 0.13
    );
    ring.rotation.set(0.55 + i * 0.18, i * 0.3, i * 0.17);
  }

  const knot = addMesh(
    sculpture,
    new THREE.TorusKnotGeometry(0.7, 0.13, 180, 18, 2, 3),
    material(white, 0.68, 0.85, 0.18),
    0, 0, 0.35
  );
  knot.rotation.set(0.6, 0.4, 0.2);

  addMesh(
    sculpture,
    new THREE.IcosahedronGeometry(0.3, 2),
    material(accent, 0.85),
    0, 0, 0.7
  );
}

function makeReach(group, accent, second, white) {
  const structure = new THREE.Group();
  structure.position.set(1.6, -0.1, 0);
  group.add(structure);

  // Expanding radial architecture.
  for (let i = 0; i < 48; i++) {
    const angle = (i / 48) * Math.PI * 2;
    const radius = 1.35 + (i % 4) * 0.13;
    const height = 0.22 + (i % 7) * 0.095;
    const bar = addMesh(
      structure,
      new THREE.BoxGeometry(0.055, height, 0.065),
      material(i % 3 ? accent : second, 0.65),
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      0
    );
    bar.rotation.z = angle;
  }

  [1.1, 1.8, 2.5].forEach((r, i) => {
    const ring = addMesh(
      structure,
      new THREE.TorusGeometry(r, 0.012, 8, 160),
      material(i === 1 ? second : white, 0.38),
      0, 0, -0.2
    );
    ring.rotation.x = 0.4 + i * 0.28;
  });

  addMesh(
    structure,
    new THREE.SphereGeometry(0.35, 32, 32),
    material(white, 0.8),
    0, 0, 0.35
  );
}

function makeEngagement(group, accent, second, white) {
  const hub = new THREE.Group();
  hub.position.set(1.45, 0.1, 0);
  group.add(hub);

  addMesh(hub, new THREE.IcosahedronGeometry(0.75, 2),
    material(accent, 0.72), 0, 0, 0);

  for (let i = 0; i < 3; i++) {
    const ring = addMesh(
      hub,
      new THREE.TorusGeometry(1.45 + i * 0.28, 0.018, 10, 150),
      material(i === 1 ? second : white, 0.48),
      0, 0, 0
    );
    ring.rotation.set(i * 0.8, i * 0.55, i * 0.32);
  }

  for (let i = 0; i < 10; i++) {
    const angle = i * Math.PI * 2 / 10;
    const radius = 2.05 + (i % 3) * 0.2;
    const size = 0.1 + (i % 3) * 0.045;
    addMesh(
      hub,
      new THREE.SphereGeometry(size, 20, 20),
      material(i % 2 ? accent : second, 0.85),
      Math.cos(angle) * radius,
      Math.sin(angle) * radius,
      Math.sin(angle * 2) * 0.35
    );
  }
}

function makeGrowth(group, accent, second, white) {
  const architecture = new THREE.Group();
  architecture.position.set(1.3, -1.25, 0);
  group.add(architecture);

  // Ascending architectural columns.
  for (let i = 0; i < 17; i++) {
    const height = 0.3 + i * 0.105;
    const x = (i - 8) * 0.22;
    const bar = addMesh(
      architecture,
      new THREE.BoxGeometry(0.13, height, 0.22),
      material(i > 12 ? white : (i % 2 ? accent : second), 0.7),
      x, height / 2, -Math.abs(i - 8) * 0.035
    );
    bar.rotation.y = (i - 8) * 0.018;
  }

  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-2.0, 0.1, 0.3),
    new THREE.Vector3(-1.2, 0.45, 0.3),
    new THREE.Vector3(-0.4, 0.8, 0.3),
    new THREE.Vector3(0.5, 1.35, 0.3),
    new THREE.Vector3(1.4, 1.9, 0.3),
    new THREE.Vector3(2.25, 2.7, 0.3)
  ]);

  architecture.add(new THREE.Mesh(
    new THREE.TubeGeometry(curve, 100, 0.025, 10, false),
    material(white, 0.9)
  ));

  const tip = addMesh(
    architecture,
    new THREE.SphereGeometry(0.12, 24, 24),
    material(accent, 0.95),
    2.25, 2.7, 0.3
  );
  tip.userData.pulse = true;
}

function makeAudience(group, accent, second, white) {
  const network = new THREE.Group();
  network.position.set(1.35, 0.05, 0);
  group.add(network);

  const nodes = [];
  for (let i = 0; i < 25; i++) {
    const phi = Math.acos(2 * ((i * 0.6180339887) % 1) - 1);
    const theta = i * 2.3999632297;
    const r = 1.75 + (i % 4) * 0.12;
    const p = new THREE.Vector3(
      r * Math.sin(phi) * Math.cos(theta),
      r * Math.sin(phi) * Math.sin(theta),
      r * Math.cos(phi)
    );
    nodes.push(p);

    addMesh(
      network,
      new THREE.SphereGeometry(i % 5 === 0 ? 0.12 : 0.065, 16, 16),
      material(i % 3 ? accent : second, 0.9),
      p.x, p.y, p.z
    );
  }

  // Connect nearby nodes to create a coherent social graph.
  nodes.forEach((p, i) => {
    const nearest = nodes
      .map((q, j) => ({ q, j, d: p.distanceTo(q) }))
      .filter(v => v.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 3);

    nearest.forEach(({ q, j }) => {
      if (j > i) addLine(network, [p.toArray(), q.toArray()], white, 0.2);
    });
  });

  addMesh(network, new THREE.IcosahedronGeometry(0.43, 2),
    material(white, 0.55), 0, 0, 0);
}

function makeBestPost(group, accent, second, white) {
  const frame = new THREE.Group();
  frame.position.set(1.45, 0.1, 0);
  group.add(frame);

  const frameGeometry = new THREE.BoxGeometry(3.1, 4.0, 0.22);
  const edges = new THREE.EdgesGeometry(frameGeometry);
  frame.add(new THREE.LineSegments(
    edges,
    new THREE.LineBasicMaterial({ color: white, transparent: true, opacity: 0.7 })
  ));

  addMesh(frame, new THREE.BoxGeometry(2.65, 3.5, 0.08),
    material(accent, 0.12, 0.2, 0.45), 0, 0, -0.08);

  const orbit = addMesh(
    frame,
    new THREE.TorusKnotGeometry(0.62, 0.11, 120, 16, 2, 3),
    material(second, 0.72),
    0, 0.15, 0.35
  );
  orbit.rotation.set(0.5, 0.5, 0.1);

  for (let i = 0; i < 4; i++) {
    addMesh(frame, new THREE.BoxGeometry(1.65 - i * 0.2, 0.025, 0.025),
      material(white, 0.48), 0, -1.05 - i * 0.22, 0.2);
  }
}

function makeClosing(group, accent, second, white) {
  const portal = new THREE.Group();
  portal.position.set(1.45, 0.15, 0);
  group.add(portal);

  for (let i = 0; i < 7; i++) {
    const ring = addMesh(
      portal,
      new THREE.TorusGeometry(0.8 + i * 0.25, 0.018, 12, 180),
      material(i % 2 ? accent : second, 0.62),
      0, 0, -i * 0.18
    );
    ring.rotation.y = i * 0.1;
    ring.rotation.x = 0.18 + i * 0.07;
  }

  addMesh(portal, new THREE.SphereGeometry(0.34, 32, 32),
    material(white, 0.78), 0, 0, 0.55);
}

function buildScene(name, accent, second, white) {
  const group = new THREE.Group();

  const builders = {
    cover: makeCover,
    reach: makeReach,
    engagement: makeEngagement,
    growth: makeGrowth,
    audience: makeAudience,
    bestPost: makeBestPost,
    closing: makeClosing
  };

  (builders[name] || makeCover)(group, accent, second, white);
  return group;
}

function createState() {
  const canvas = document.createElement("canvas");
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: "low-power"
  });

  const width = 900;
  const height = 1125;
  renderer.setPixelRatio(1);
  renderer.setSize(width, height, false);
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
  camera.position.set(0, 0, 12);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.AmbientLight(0xffffff, 1.7));

  const key = new THREE.PointLight(0xffffff, 32, 30);
  key.position.set(3, 5, 7);
  scene.add(key);

  const rim = new THREE.PointLight(0xffffff, 24, 25);
  rim.position.set(-4, -3, 4);
  scene.add(rim);

  const particleGroup = new THREE.Group();
  const particles = addParticles(particleGroup, 0xffffff, 180, 9);
  scene.add(particleGroup);

  return { canvas, renderer, scene, camera, key, rim, particleGroup, particles, group: null };
}

export function renderThreeBackdrop(sceneName, time, theme) {
  if (typeof document === "undefined") return null;

  try {
    if (!state) state = createState();

    const t = Number.isFinite(time) ? time : 0;
    const accent = new THREE.Color(theme.accent);
    const second = new THREE.Color(theme.second);
    const white = new THREE.Color(theme.ink);

    if (activeScene !== sceneName) {
      if (state.group) {
        state.scene.remove(state.group);
        state.group.traverse(object => {
          object.geometry?.dispose();
          if (Array.isArray(object.material)) object.material.forEach(m => m.dispose());
          else object.material?.dispose();
        });
      }
      state.group = buildScene(sceneName, accent, second, white);
      state.scene.add(state.group);
      activeScene = sceneName;
    }

    state.group.rotation.y = Math.sin(t * 0.18) * 0.09;
    state.group.rotation.x = Math.sin(t * 0.14) * 0.035;
    state.group.position.y = Math.sin(t * 0.55) * 0.07;

    state.particleGroup.rotation.z = t * 0.009;
    state.key.color.copy(accent);
    state.rim.color.copy(second);

    const cameraDrift = sceneName === "growth" ? 0.12 : 0.04;
    state.camera.position.x = Math.sin(t * 0.16) * cameraDrift;
    state.camera.position.y = Math.cos(t * 0.13) * 0.045;
    state.camera.lookAt(0, 0, 0);

    state.renderer.render(state.scene, state.camera);
    return state.canvas;
  } catch (error) {
    console.warn("3D rendering failed; using the original 2D renderer.", error);
    return null;
  }
}
