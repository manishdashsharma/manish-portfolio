import * as THREE from 'three';
import { COLORS, Kit } from './kit';

interface Pose {
  time: number;
  isAsleep: boolean;
  isWaving: boolean;
  isPeeking: boolean;
  lookX: number;
  lookY: number;
  easing: number;
}

const SIDES = [-1, 1];

export const createMixi = (kit: Kit) => {
  const { box, ball, tube, cone, pill, ring, mesh, clay, lit, drawTexture } = kit;
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);

  const lathe = (points: number[][], paint: string | THREE.Material) => {
    const curve = new THREE.SplineCurve(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const profile = curve
      .getPoints(48)
      .map((point) => new THREE.Vector2(Math.max(0, point.x), point.y));
    return mesh(new THREE.LatheGeometry(profile, 48), paint);
  };

  const cowl = ring(1.02, 0.15, COLORS.hoodie, 0, 1.16, -0.06);
  cowl.rotation.x = Math.PI / 2 - 0.12;
  cowl.scale.z = 1.25;

  body.add(
    lathe(
      [
        [0, 0.2],
        [0.62, 0.2],
        [0.98, 0.34],
        [1.12, 0.72],
        [1.1, 1.12],
        [0.98, 1.6],
        [0.82, 2.02],
        [0.56, 2.36],
        [0.26, 2.52],
        [0, 2.56],
      ],
      COLORS.cobalt
    ),
    lathe(
      [
        [0.9, 0.3],
        [1.12, 0.4],
        [1.2, 0.78],
        [1.19, 1],
        [1.12, 1.16],
        [1, 1.2],
      ],
      clay(COLORS.hoodie, { side: THREE.DoubleSide })
    ),
    cowl,
    box(0.92, 0.42, 0.14, '#3A3C63', 0, 0.72, 1.13, 0.06)
  );

  SIDES.forEach((side) => {
    const drawstring = pill(0.035, 0.26, COLORS.lime, side * 0.2, 0.98, 1.22);
    drawstring.rotation.x = -0.12;
    body.add(
      drawstring,
      ball(0.36, COLORS.tangerine, side * 0.48, 0.16, 0.26, 1, 0.62, 1.5),
      ball(0.37, COLORS.white, side * 0.48, 0.05, 0.27, 1, 0.3, 1.5)
    );
  });

  const bolt = new THREE.Shape(
    [
      [0.06, 0.2],
      [-0.13, -0.03],
      [-0.01, -0.03],
      [-0.06, -0.2],
      [0.13, 0.04],
      [0.01, 0.04],
    ].map(([x, y]) => new THREE.Vector2(x, y))
  );
  const boltGeometry = new THREE.ExtrudeGeometry(bolt, { depth: 0.04, bevelEnabled: false });
  body.add(mesh(boltGeometry, lit(COLORS.lime, 0.8), 0, 0.72, 1.2));

  const awakeFace = new THREE.Group();
  const asleepFace = new THREE.Group();
  const pupils = SIDES.map((side) => {
    awakeFace.add(
      ball(0.29, clay(COLORS.white, { roughness: 0.2 }), side * 0.34, 1.78, 0.72, 1, 1.12, 0.55)
    );
    const pupil = new THREE.Group();
    pupil.add(
      ball(0.16, clay(COLORS.ink, { roughness: 0.15 }), 0, 0, 0, 1, 1.1, 0.45),
      ball(0.055, COLORS.white, 0.05, 0.07, 0.07)
    );
    pupil.position.set(side * 0.33, 1.78, 0.87);
    awakeFace.add(pupil);

    const eyelid = ring(0.19, 0.05, COLORS.ink, side * 0.35, 1.84, 0.92, Math.PI);
    eyelid.rotation.set(-0.3, side * 0.32, Math.PI, 'YXZ');
    asleepFace.add(eyelid);
    return { pupil, restX: side * 0.33 };
  });

  const smile = ring(0.2, 0.05, COLORS.ink, 0.06, 1.5, 1.02, Math.PI);
  smile.rotation.set(-0.12, 0, Math.PI + 0.28);
  smile.scale.set(1.1, 0.7, 1);
  awakeFace.add(smile);
  asleepFace.add(ball(0.1, COLORS.ink, 0, 1.45, 0.98, 1, 1.2, 0.4));
  body.add(awakeFace, asleepFace);

  body.add(ring(0.98, 0.1, COLORS.tangerine, 0, 1.78, 0, Math.PI));
  SIDES.forEach((side) => {
    const cup = tube(0.36, 0.36, 0.26, COLORS.tangerine, side, 1.74, 0);
    const cushion = tube(0.25, 0.25, 0.3, lit(COLORS.lime, 1), side * 1.02, 1.74, 0);
    cup.rotation.z = Math.PI / 2;
    cushion.rotation.z = Math.PI / 2;
    body.add(cup, cushion);
  });

  [
    [0, 2.78, 0.8, 0.05],
    [-0.3, 2.66, 0.66, 0.5],
    [0.3, 2.68, 0.7, -0.42],
    [-0.12, 2.7, 0.6, 0.28],
    [0.52, 2.5, 0.5, -0.8],
  ].forEach(([x, y, height, lean], index) => {
    const spike = cone(0.22, height, COLORS.ink, x, y, (index % 2) * 0.12, 5);
    spike.rotation.z = lean;
    body.add(spike);
  });

  const shades = new THREE.Group();
  const glints = SIDES.map((side) => {
    const lens = new THREE.Group();
    const glint = box(
      0.09,
      0.3,
      0.02,
      clay('#8FE9FF', { emissive: '#8FE9FF', emissiveIntensity: 0.7 }),
      0,
      0,
      0.1,
      0.008
    );
    glint.rotation.z = -0.5;
    lens.add(
      box(0.7, 0.5, 0.1, COLORS.tangerine, 0, 0, 0, 0.045),
      box(0.58, 0.38, 0.08, clay('#0B0D2B', { roughness: 0.08, metalness: 0.3 }), 0, 0, 0.05, 0.035),
      glint
    );
    lens.position.x = side * 0.36;
    lens.rotation.y = side * 0.3;
    shades.add(lens);
    return glint;
  });
  shades.add(box(0.2, 0.1, 0.1, COLORS.tangerine, 0, 0.1, 0.1, 0.03));
  body.add(shades);

  const arms = SIDES.map((side) => {
    const arm = new THREE.Group();
    arm.add(
      pill(0.2, 0.42, COLORS.hoodie, side * 0.1, -0.28, 0),
      ball(0.19, COLORS.cobalt, side * 0.1, -0.68, 0)
    );
    arm.position.set(side * 1.02, 1.26, 0.1);
    body.add(arm);
    return arm;
  });

  const letter = drawTexture(64, 64, (context) => {
    context.font = '900 56px sans-serif';
    context.fillStyle = COLORS.white;
    context.textAlign = 'center';
    context.fillText('z', 32, 48);
  });
  const snores = [0, 1, 2].map(() => {
    const material = new THREE.SpriteMaterial({
      map: letter,
      transparent: true,
      depthWrite: false,
    });
    const sprite = new THREE.Sprite(material);
    group.add(sprite);
    return sprite;
  });

  const wearShades = (lift: number, easing: number) => {
    shades.position.y += (1.87 + lift * 0.5 - shades.position.y) * easing;
    shades.position.z += (0.99 - lift * 0.22 - shades.position.z) * easing;
    shades.rotation.x += (-0.05 - lift * 0.42 - shades.rotation.x) * easing;
  };

  const pose = ({ time, isAsleep, isWaving, isPeeking, lookX, lookY, easing }: Pose) => {
    wearShades(isAsleep || isPeeking ? 1 : 0, easing);
    awakeFace.visible = !isAsleep;
    asleepFace.visible = isAsleep;

    const sway = Math.sin(time * 2) * 0.05;
    const wave = isWaving ? 2.5 + Math.sin(time * 9) * 0.3 : 0.25 + sway;
    arms[0].rotation.z = -0.25 - sway;
    arms[1].rotation.z += (wave - arms[1].rotation.z) * Math.min(1, easing * 1.6);

    const breath = Math.sin(time * 2.4);
    body.scale.set(1 - breath * 0.014, 1 + breath * 0.02, 1 - breath * 0.014);

    const isBlinking = time % 4.2 < 0.12;
    pupils.forEach(({ pupil, restX }) => {
      pupil.position.x += (restX + lookX * 0.1 - pupil.position.x) * 0.2;
      pupil.position.y += (1.78 + lookY * 0.1 - pupil.position.y) * 0.2;
      pupil.scale.y = isBlinking ? 0.1 : 1;
    });
    glints.forEach((glint) => {
      glint.position.x += (lookX * 0.17 - glint.position.x) * 0.15;
    });

    snores.forEach((sprite, index) => {
      const progress = (time * 0.35 + index / 3) % 1;
      sprite.visible = isAsleep;
      sprite.position.set(1 + progress * 0.9, 2.5 + progress * 1.7, 0.3);
      sprite.scale.setScalar(0.3 + progress * 0.4);
      sprite.material.opacity = Math.sin(progress * Math.PI);
    });
  };

  wearShades(0, 1);
  return { group, pose };
};

export type Mixi = ReturnType<typeof createMixi>;
