import * as THREE from 'three';
import { createBoat, createBuildings } from './buildings';
import { createMixi } from './mixi';
import { COLORS, createKit, disposeScene } from './kit';
import { getLocalHour, getSky, SkyState, TimeMode } from './sky';

export interface ScreenPoint {
  x: number;
  y: number;
}

interface IslandOptions {
  stage: HTMLElement;
  onSky: (sky: SkyState, mode: TimeMode) => void;
  onPoke: () => void;
  onPick: (id: string) => void;
  onTrack: (mixi: ScreenPoint, label: (ScreenPoint & { name: string }) | null) => void;
}

interface Resident {
  id: string;
  name: string;
  group: THREE.Group;
  hit: THREE.Mesh;
  height: number;
  azimuth: number | null;
  hop: number;
  scale: number;
  scaleVelocity: number;
  revealAt: number;
  animate: (time: number) => void;
}

const SPACING = 4.55;
const FULL_TURN = Math.PI * 2;
const REST_ROTATION = -Math.PI / 4;
const HOURS_PER_SECOND = 2.4;

const getNight = (hour: number) => {
  if (hour < 5) return 1;
  if (hour < 7) return (7 - hour) / 2;
  if (hour < 18.2) return 0;
  if (hour < 20.2) return (hour - 18.2) / 2;
  return 1;
};

const createLand = (kit: ReturnType<typeof createKit>) => {
  const { box, ball, tube, cone, lit } = kit;
  const land = new THREE.Group();

  const slab = (size: number, height: number, color: string, y: number, bevel: number, corner: number) => {
    const object = box(size, size, height, color, 0, y, 0, bevel, corner, 28);
    object.rotation.x = -Math.PI / 2;
    return object;
  };
  land.add(
    slab(13.6, 1, COLORS.leaf, -0.5, 0.3, 2.2),
    slab(13.1, 1, COLORS.sun, -1.35, 0.3, 2.1),
    slab(11.8, 1.1, COLORS.apricot, -2.2, 0.4, 2.2)
  );

  [
    [-2.6, 1.6, 2.1],
    [2.4, -1.8, 2.5],
    [0.4, 2.8, 1.5],
    [-1.4, -2.9, 1.6],
    [3.4, 2.5, 1.2],
  ].forEach(([x, z, height], index) => {
    const color = index % 2 ? COLORS.apricot : '#F0802B';
    const rock = cone(1.7, height, color, x, -2.6 - height / 2, z, 7);
    rock.rotation.x = Math.PI;
    land.add(rock);
  });

  land.add(
    tube(2.35, 2.35, 0.1, COLORS.butter, 0, 0.03, 0),
    tube(1.95, 1.95, 0.1, '#FFF3A8', 0, 0.06, 0)
  );
  [0, 1, 2, 3].forEach((side) => {
    const angle = (side * Math.PI) / 2 + Math.PI / 4;
    [0, 1, 2].forEach((step) => {
      const distance = 2.85 + step * 0.62;
      const x = Math.sin(angle) * distance;
      const z = Math.cos(angle) * distance;
      land.add(ball(0.27, '#FFF3A8', x, 0.02, z, 1, 0.25, 1));
    });
  });

  const trees: [number, number, string, number][] = [
    [-0.8, 5.8, COLORS.apricot, 0.7],
    [2.4, 5.8, COLORS.sun, 0.65],
    [-2.2, -5.7, COLORS.teal, 1.35],
    [2.2, -5.6, COLORS.sun, 1.2],
    [5.9, 2.75, COLORS.teal, 0.65],
    [5.7, -2.2, COLORS.apricot, 1.15],
    [-5.8, 2.2, COLORS.green, 1],
    [-5.7, -2.2, COLORS.sun, 1.25],
  ];
  trees.forEach(([x, z, color, scale]) => {
    const tree = new THREE.Group();
    tree.add(
      tube(0.11, 0.15, 0.8, '#8A4B2F', 0, 0.4, 0, 12),
      ball(0.58, color, 0, 1.15, 0),
      ball(0.36, color, 0.36, 0.9, 0.14),
      ball(0.32, color, -0.34, 0.95, 0.1)
    );
    tree.position.set(x, 0, z);
    tree.scale.setScalar(scale);
    land.add(tree);
  });

  [
    [2.25, 2.25],
    [-2.25, 2.25],
    [2.25, -2.25],
    [-2.25, -2.25],
  ].forEach(([x, z]) => {
    land.add(
      tube(0.05, 0.07, 1.2, COLORS.ink, x, 0.6, z, 10),
      ball(0.2, lit(COLORS.lamp, 2.2), x, 1.32, z)
    );
  });

  const flowerColors = [COLORS.white, COLORS.tangerine, COLORS.butter];
  Array.from({ length: 26 }).forEach((_, index) => {
    const angle = index * 2.4;
    const distance = 3.1 + ((index * 37) % 30) / 10;
    const x = Math.sin(angle) * distance;
    const z = Math.cos(angle) * distance;
    land.add(ball(0.09, flowerColors[index % 3], x, 0.06, z));
  });

  return land;
};

const createStars = () => {
  const positions = Array.from({ length: 150 }).flatMap((_, index) => [
    ((index * 73.13) % 60) - 30,
    ((index * 41.7) % 36) - 13,
    -16 - (index % 7),
  ]);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: '#FFF3B0',
    size: 0.2,
    transparent: true,
    opacity: 0,
  });
  return new THREE.Points(geometry, material);
};

const createMoon = () => {
  const material = new THREE.MeshStandardMaterial({
    color: '#FFE9A8',
    emissive: '#FFD977',
    emissiveIntensity: 0.55,
    flatShading: true,
    transparent: true,
  });
  const moon = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 2), material);
  moon.position.set(9.4, 1.8, -14);
  return moon;
};

export const createIsland = ({ stage, onSky, onPoke, onPick, onTrack }: IslandOptions) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const isSmallScreen = window.matchMedia('(max-width: 680px)').matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const canvas = renderer.domElement;
  canvas.className = 'island-canvas';
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const kit = createKit();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(28, 1, 1, 120);
  const pivot = new THREE.Group();
  scene.add(pivot);

  const hemisphere = new THREE.HemisphereLight('#ffffff', '#A9CBFF', 2.2);
  const sun = new THREE.DirectionalLight('#fff3d6', 2.6);
  const rim = new THREE.DirectionalLight('#6fa0ff', 0.5);
  const lamp = new THREE.PointLight('#FFC46B', 0, 14, 1.6);
  const shadowSize = isSmallScreen ? 1024 : 2048;
  sun.castShadow = true;
  sun.shadow.mapSize.set(shadowSize, shadowSize);
  sun.shadow.bias = -0.0006;
  sun.shadow.normalBias = 0.04;
  sun.shadow.radius = 5;
  Object.assign(sun.shadow.camera, {
    left: -13,
    right: 13,
    top: 13,
    bottom: -13,
    near: 1,
    far: 60,
  });
  rim.position.set(-10, 6, -8);
  lamp.position.set(0, 3.2, 2);
  scene.add(hemisphere, sun, sun.target, rim);
  pivot.add(lamp, createLand(kit));

  const buildings: Resident[] = createBuildings(kit).map((building, index) => {
    const group = new THREE.Group();
    const hit = kit.hitArea(
      new THREE.BoxGeometry(3, building.height, 2.7),
      building.id,
      0,
      building.height / 2,
      0
    );
    group.add(building.body, hit);
    group.position.set(building.column * SPACING, 0, building.row * SPACING);
    group.rotation.y = Math.PI / 4;
    pivot.add(group);
    return {
      id: building.id,
      name: building.name,
      group,
      hit,
      height: building.height,
      azimuth: Math.atan2(building.column, building.row),
      hop: 0,
      scale: reducedMotion.matches ? 1 : 0.001,
      scaleVelocity: 0,
      revealAt: 0.35 + index * 0.09,
      animate: building.animate,
    };
  });

  const boatGroup = createBoat(kit);
  const boatHit = kit.hitArea(new THREE.BoxGeometry(4, 2.6, 2), 'shipyard', 0.1, 0.4, 0);
  boatGroup.add(boatHit);
  scene.add(boatGroup);
  const boat: Resident = {
    id: 'shipyard',
    name: 'Shipyard',
    group: boatGroup,
    hit: boatHit,
    height: 2,
    azimuth: null,
    hop: 0,
    scale: 1,
    scaleVelocity: 0,
    revealAt: 0,
    animate: () => {},
  };
  const residents = [...buildings, boat];

  const mixi = createMixi(kit);
  const mixiHit = kit.hitArea(new THREE.CylinderGeometry(1.2, 1.2, 3, 12), 'mixi', 0, 1.5, 0);
  mixi.group.add(mixiHit);
  pivot.add(mixi.group);

  const clouds = [
    [-6.2, 6, -4, 0.85],
    [4.8, 5.7, -6, 0.8],
    [9, 3.2, -6, 0.7],
    [-5.6, -4.4, 3, 0.9],
  ].map(([x, y, z, scale]) => {
    const cloud = kit.cloud(scale);
    cloud.position.set(x, y, z);
    cloud.traverse((object) => {
      const part = object;
      part.castShadow = false;
    });
    scene.add(cloud);
    return { cloud, restX: x };
  });
  const stars = createStars();
  const moon = createMoon();
  scene.add(stars, moon);

  let width = 1;
  let height = 1;
  let hour = getLocalHour();
  let mode: TimeMode = 'live';
  let hoursPlayed = 0;
  let isAsleep = false;
  let rotation = REST_ROTATION;
  let targetRotation = REST_ROTATION;
  let drag: { startX: number; startRotation: number; distance: number } | null = null;
  let pickedId: string | null = null;
  let hoveredId: string | null = null;
  let jump = 0;
  let isVisible = true;
  let time = 0;
  let previousFrame = performance.now();
  let animationFrame = 0;

  const setHour = (nextHour: number) => {
    hour = nextHour;
    const sky = getSky(hour);
    const night = getNight(hour);
    const day = 1 - night;
    const sunAngle = ((hour - 6) / 13) * Math.PI;
    const isGoldenHour = hour > 16 || hour < 8;

    isAsleep = sky.isAsleep;
    if (night > 0.6) {
      sun.position.set(-9, 15, 8);
    } else {
      sun.position.set(-Math.cos(sunAngle) * 15, 9 + Math.max(0, Math.sin(sunAngle)) * 9, 10);
    }
    sun.intensity = 1.1 + day * 1.7;
    sun.color.set('#A9B8FF').lerp(new THREE.Color(isGoldenHour ? '#FFC79A' : '#FFF6E0'), day);
    hemisphere.intensity = 0.9 + day * 1.4;
    hemisphere.color.set('#8FA6FF').lerp(new THREE.Color('#ffffff'), day);
    rim.intensity = 0.4 + night * 1.2;
    lamp.intensity = night * 60;
    kit.setGlow(night);
    stars.material.opacity = night;
    moon.material.opacity = night;
    moon.visible = night > 0.02;

    onSky(sky, mode);
  };

  const resize = () => {
    width = stage.clientWidth || 1;
    height = stage.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isSmallScreen ? 1.5 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const distance = Math.max(21.5 / (0.498 * camera.aspect), 34);
    camera.position.set(0, distance * 0.5, distance * 0.87);
    camera.lookAt(0, 0.7, 0);
    camera.updateProjectionMatrix();
  };

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2(0, 0);
  const hitAreas = [...residents.map((resident) => resident.hit), mixiHit];

  const findAtPointer = (event: PointerEvent): string | null => {
    const bounds = canvas.getBoundingClientRect();
    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      -((event.clientY - bounds.top) / bounds.height) * 2 + 1
    );
    raycaster.setFromCamera(pointer, camera);
    return raycaster.intersectObjects(hitAreas)[0]?.object.userData.id ?? null;
  };

  const toScreen = (group: THREE.Group, lift: number): ScreenPoint => {
    const point = group.getWorldPosition(new THREE.Vector3());
    point.y += lift;
    point.project(camera);
    return { x: ((point.x + 1) / 2) * width, y: ((1 - point.y) / 2) * height };
  };

  const pick = (id: string) => {
    pickedId = id;
    const resident = residents.find((item) => item.id === id);
    if (!resident) return;
    resident.hop = 1;
    if (resident.azimuth === null) return;
    const facing = 0.62 - resident.azimuth;
    targetRotation = facing - Math.round((facing - rotation) / FULL_TURN) * FULL_TURN;
  };

  const handlePointerDown = (event: PointerEvent) => {
    drag = { startX: event.clientX, startRotation: targetRotation, distance: 0 };
    canvas.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: PointerEvent) => {
    if (drag) {
      const delta = event.clientX - drag.startX;
      drag.distance = Math.max(drag.distance, Math.abs(delta));
      targetRotation = drag.startRotation + delta * 0.008;
    }
    hoveredId = findAtPointer(event);
    const idleCursor = drag ? 'grabbing' : 'grab';
    canvas.style.cursor = hoveredId ? 'pointer' : idleCursor;
  };

  const handlePointerUp = (event: PointerEvent) => {
    const isClick = drag !== null && drag.distance < 6;
    drag = null;
    if (!isClick) return;
    const id = findAtPointer(event);
    if (id === 'mixi') {
      jump = 1;
      onPoke();
    } else if (id) {
      pick(id);
      onPick(id);
    }
  };

  const handlePointerCancel = () => {
    drag = null;
  };

  const handlePointerLeave = () => {
    hoveredId = null;
  };

  canvas.addEventListener('pointerdown', handlePointerDown);
  canvas.addEventListener('pointermove', handlePointerMove);
  canvas.addEventListener('pointerup', handlePointerUp);
  canvas.addEventListener('pointercancel', handlePointerCancel);
  canvas.addEventListener('pointerleave', handlePointerLeave);

  const animateBuilding = (item: Resident, delta: number, isCalm: boolean) => {
    const building = item;
    const isActive = hoveredId === building.id || pickedId === building.id;
    const targetScale = isActive ? 1.1 : 1;
    building.hop = Math.max(0, building.hop - delta * 1.3);

    if (isCalm) {
      building.scale = targetScale;
      building.group.position.y = 0;
    } else if (time > building.revealAt) {
      const pull = (targetScale - building.scale) * 190;
      building.scaleVelocity += (pull - building.scaleVelocity * 15) * delta;
      building.scale = Math.max(0.001, building.scale + building.scaleVelocity * delta);
      const bounce = Math.abs(Math.sin(building.hop * FULL_TURN));
      building.group.position.y = bounce * building.hop * 1.3;
    }
    building.group.scale.setScalar(building.scale);

    building.group.rotation.y = -rotation;
  };

  const animateMixi = (delta: number, isCalm: boolean) => {
    jump = Math.max(0, jump - delta * 1.1);
    mixi.group.position.y = 0.1 + (isCalm ? 0 : Math.sin(jump * Math.PI) * 2.1);
    mixi.group.rotation.y = -pivot.rotation.y + (isCalm ? 0 : jump * jump * FULL_TURN);
    mixi.pose({
      time,
      isAsleep: isAsleep && jump === 0,
      isWaving: jump > 0 || time % 9 < 1.8,
      isPeeking: jump > 0 || (time > 1 && time < 4),
      lookX: THREE.MathUtils.clamp(pointer.x, -1, 1),
      lookY: THREE.MathUtils.clamp(pointer.y, -1, 1),
      easing: isCalm ? 1 : 0.16,
    });
  };

  const goLive = () => {
    mode = 'live';
    setHour(getLocalHour());
  };

  const advanceClock = (delta: number) => {
    if (mode === 'live' && getLocalHour() !== hour) goLive();
    if (mode !== 'playing') return;
    hoursPlayed += delta * HOURS_PER_SECOND;
    if (hoursPlayed >= 24) {
      goLive();
      return;
    }
    setHour((hour + delta * HOURS_PER_SECOND) % 24);
  };

  const render = (now: number) => {
    animationFrame = requestAnimationFrame(render);
    const delta = Math.min(0.05, (now - previousFrame) / 1000);
    previousFrame = now;
    if (!isVisible) return;

    const isCalm = reducedMotion.matches;
    if (!isCalm) time += delta;
    advanceClock(delta);

    const isIdle = !pickedId && !drag && !isCalm;
    const entrance = isCalm ? 1 : 1 - (1 - Math.min(1, time / 1.1)) ** 4;
    rotation += (targetRotation - rotation) * (isCalm ? 1 : 0.09);
    pivot.rotation.y = rotation + (isIdle ? Math.sin(time * 0.35) * 0.13 : 0) - (1 - entrance) * 1.6;
    pivot.position.y = (isCalm ? 0 : Math.sin(time * 0.9) * 0.16) - (1 - entrance) * 9;

    residents.forEach((resident) => resident.animate(time));
    buildings.forEach((building) => animateBuilding(building, delta, isCalm));
    animateMixi(delta, isCalm);

    const orbit = time * 0.16 + 0.75;
    boatGroup.position.set(
      Math.sin(orbit) * 8.6,
      -3.3 + Math.sin(time * 1.1) * 0.2,
      Math.cos(orbit) * 8.6
    );
    boatGroup.rotation.set(0, orbit, Math.sin(time * 1.3) * 0.05);
    clouds.forEach(({ cloud, restX }, index) => {
      cloud.position.x = restX + Math.sin(time * 0.2 + index) * 0.9;
    });

    renderer.render(scene, camera);
    const hovered = residents.find((resident) => resident.id === hoveredId);
    const label = hovered && {
      name: hovered.name,
      ...toScreen(hovered.group, hovered.height + 0.3),
    };
    onTrack(toScreen(mixi.group, 3.3), label ?? null);
  };

  stage.prepend(canvas);
  resize();
  setHour(hour);

  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
  });
  resizeObserver.observe(stage);
  visibilityObserver.observe(stage);
  animationFrame = requestAnimationFrame(render);

  return {
    playDay: () => {
      mode = 'playing';
      hoursPlayed = 0;
      setHour(hour);
    },
    goLive,
    pick,
    clearPick: () => {
      pickedId = null;
    },
    destroy: () => {
      cancelAnimationFrame(animationFrame);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};

export type Island = ReturnType<typeof createIsland>;
