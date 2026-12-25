import * as THREE from 'three';
import { createMixi } from './mixi';
import { createKit, disposeScene } from './kit';

export const createMixiStage = (stage: HTMLElement, startsAsleep: boolean) => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  const canvas = renderer.domElement;
  canvas.className = 'mixi-canvas';
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  const kit = createKit();
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(24, 1, 0.1, 80);
  const key = new THREE.DirectionalLight('#fff3d6', 2.6);
  key.position.set(-7, 12, 9);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.normalBias = 0.04;
  key.shadow.radius = 5;
  const floor = kit.mesh(
    new THREE.PlaneGeometry(40, 40),
    new THREE.ShadowMaterial({ opacity: 0.18 })
  );
  floor.rotation.x = -Math.PI / 2;

  const mixi = createMixi(kit);
  scene.add(new THREE.HemisphereLight('#ffffff', '#c2d4ff', 2.4), key, floor, mixi.group);

  let isAsleep = startsAsleep;
  let isVisible = true;
  let time = 0;
  let jump = 0;
  let turn = 0;
  let previousFrame = performance.now();
  let animationFrame = 0;
  const look = new THREE.Vector2(0, 0);

  const resize = () => {
    const width = stage.clientWidth || 1;
    const height = stage.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    const framing = Math.max(4.7, 4.3 / camera.aspect);
    const distance = framing / (2 * Math.tan((12 * Math.PI) / 180)) + 1.2;
    camera.position.set(0, 1.9 + distance * 0.24, distance * 0.97);
    camera.lookAt(0, 1.85, 0);
    camera.updateProjectionMatrix();
  };

  const handlePointerMove = (event: PointerEvent) => {
    const bounds = canvas.getBoundingClientRect();
    const centerX = bounds.left + bounds.width / 2;
    const centerY = bounds.top + bounds.height / 2;
    look.set(
      THREE.MathUtils.clamp((event.clientX - centerX) / 500, -1, 1),
      THREE.MathUtils.clamp((centerY - event.clientY) / 400, -1, 1)
    );
  };

  const cheer = () => {
    jump = 1;
  };

  const render = (now: number) => {
    animationFrame = requestAnimationFrame(render);
    const delta = Math.min(0.05, (now - previousFrame) / 1000);
    previousFrame = now;
    if (!isVisible) return;

    const isCalm = reducedMotion.matches;
    if (!isCalm) time += delta;
    jump = Math.max(0, jump - delta * 1.1);
    const facing = isAsleep ? -0.2 : look.x * 0.5;
    turn += (facing - turn) * (isCalm ? 1 : 0.08);
    mixi.group.position.y = isCalm ? 0 : Math.sin(jump * Math.PI) * 1.1;
    mixi.group.rotation.y = turn + (isCalm ? 0 : jump * jump * Math.PI * 2);
    mixi.pose({
      time,
      isAsleep: isAsleep && jump === 0,
      isWaving: !isAsleep && (jump > 0 || time % 5 < 2.4),
      isPeeking: jump > 0,
      lookX: look.x,
      lookY: look.y,
      easing: isCalm ? 1 : 0.16,
    });
    renderer.render(scene, camera);
  };

  stage.append(canvas);
  resize();
  canvas.addEventListener('click', cheer);
  window.addEventListener('pointermove', handlePointerMove);
  const resizeObserver = new ResizeObserver(resize);
  const visibilityObserver = new IntersectionObserver(([entry]) => {
    isVisible = entry.isIntersecting;
  });
  resizeObserver.observe(stage);
  visibilityObserver.observe(stage);
  animationFrame = requestAnimationFrame(render);

  return {
    cheer,
    setAsleep: (nextAsleep: boolean) => {
      if (isAsleep && !nextAsleep) cheer();
      isAsleep = nextAsleep;
    },
    destroy: () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('pointermove', handlePointerMove);
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      disposeScene(scene);
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
};

export type MixiStageHandle = ReturnType<typeof createMixiStage>;
