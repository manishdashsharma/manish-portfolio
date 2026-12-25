import * as THREE from 'three';
import { SVGLoader } from 'three/examples/jsm/loaders/SVGLoader.js';
import { COLORS, Kit } from './kit';
import { LOGOS } from './logos';

export interface Building {
  id: string;
  name: string;
  column: number;
  row: number;
  height: number;
  body: THREE.Group;
  animate: (time: number) => void;
}

type BuildingFactory = (kit: Kit) => Building;

const colabrix: BuildingFactory = (kit) => {
  const { box, tube, lit } = kit;
  const body = new THREE.Group();
  const colors = [COLORS.cobalt, COLORS.tangerine, COLORS.sun, COLORS.teal, COLORS.cobalt];
  const offsets = [0, 0.22, -0.16, 0.18, 0];

  const floors = colors.map((color, index) => {
    const floor = new THREE.Group();
    floor.add(box(2.5 - index * 0.14, 0.86, 2.1 - index * 0.1, color, 0, 0, 0, 0.14));
    [-1, 0, 1].forEach((side) => {
      const windowPane = lit(COLORS.window, 1.5);
      floor.add(box(0.42, 0.4, 0.08, windowPane, side * 0.64, 0, 1.06 - index * 0.05, 0.03));
    });
    floor.position.set(offsets[index], 0.45 + index * 0.88, 0);
    return floor;
  });

  body.add(
    ...floors,
    tube(0.04, 0.04, 0.8, COLORS.ink, 0, 4.75, 0, 8),
    box(0.6, 0.34, 0.05, COLORS.tomato, 0.32, 4.95, 0, 0.02)
  );

  return {
    id: 'colabrix',
    name: 'Colabrix',
    column: -1,
    row: -1,
    height: 4.9,
    body,
    animate: (time) => {
      floors.slice(1).forEach((floor, index) => {
        floor.position.x = Math.sin(time * 0.9 + (index + 1) * 1.3) * 0.2;
      });
    },
  };
};

const doodlix: BuildingFactory = (kit) => {
  const { box, tube, cone, drawTexture, sticker } = kit;
  const body = new THREE.Group();

  const sketch = drawTexture(512, 384, (context) => {
    context.fillStyle = COLORS.white;
    context.fillRect(0, 0, 512, 384);
    context.lineWidth = 13;
    context.lineCap = 'round';
    context.lineJoin = 'round';
    context.strokeStyle = COLORS.cobalt;
    context.beginPath();
    context.arc(118, 130, 58, 0, 7);
    context.stroke();
    context.strokeStyle = COLORS.green;
    context.strokeRect(330, 80, 118, 100);
    context.strokeStyle = COLORS.ink;
    context.beginPath();
    context.moveTo(190, 130);
    context.lineTo(306, 130);
    context.moveTo(280, 106);
    context.lineTo(306, 130);
    context.lineTo(280, 154);
    context.stroke();
    context.strokeStyle = COLORS.apricot;
    context.beginPath();
    context.moveTo(60, 300);
    Array.from({ length: 9 }).forEach((_, index) => {
      context.quadraticCurveTo(80 + index * 44, index % 2 ? 350 : 230, 104 + index * 44, 300);
    });
    context.stroke();
  });

  body.add(
    box(2.7, 2, 0.2, COLORS.sun, 0, 1.65, 0, 0.09),
    sticker(2.36, 1.7, sketch, 0, 1.65, 0.105)
  );
  [-0.95, 0.95].forEach((x) => {
    const leg = tube(0.08, 0.08, 1.5, COLORS.apricot, x, 0.55, -0.1, 12);
    leg.rotation.z = x * -0.12;
    body.add(leg);
  });

  const pencil = new THREE.Group();
  const wood = cone(0.17, 0.36, '#FFE0B8', 0, -0.93, 0, 6);
  const lead = cone(0.07, 0.15, COLORS.ink, 0, -1.04, 0, 6);
  wood.rotation.x = Math.PI;
  lead.rotation.x = Math.PI;
  pencil.add(
    tube(0.17, 0.17, 1.5, COLORS.tangerine, 0, 0, 0, 6),
    wood,
    lead,
    tube(0.18, 0.18, 0.22, COLORS.teal, 0, 0.86, 0, 16)
  );
  pencil.rotation.set(0.5, 0, -0.6);
  body.add(pencil);

  return {
    id: 'doodlix',
    name: 'Doodlix',
    column: -1,
    row: 1,
    height: 3,
    body,
    animate: (time) => {
      pencil.position.set(
        0.75 + Math.sin(time * 2.2) * 0.3,
        1.9 + Math.sin(time * 4.4) * 0.1,
        0.8
      );
    },
  };
};

const softwareEngineer: BuildingFactory = (kit) => {
  const { box, ball, tube, ring, drawTexture, sticker, lit } = kit;
  const body = new THREE.Group();

  const code = drawTexture(560, 340, (context) => {
    context.fillStyle = COLORS.ink;
    context.fillRect(0, 0, 560, 340);
    const lines: [number, [number, string][]][] = [
      [0, [[90, COLORS.apricot], [150, COLORS.sky], [40, COLORS.white]]],
      [1, [[120, COLORS.leaf], [200, COLORS.butter]]],
      [1, [[70, COLORS.apricot], [170, COLORS.white]]],
      [2, [[190, COLORS.sky], [90, COLORS.leaf]]],
      [1, [[110, COLORS.butter]]],
      [0, [[60, COLORS.apricot]]],
    ];
    lines.forEach(([indent, words], row) => {
      words.reduce((x, [width, color]) => {
        context.fillStyle = color;
        context.fillRect(x, 42 + row * 46, width, 22);
        return x + width + 18;
      }, 36 + indent * 44);
    });
  });

  const lid = new THREE.Group();
  const cursor = box(0.07, 0.17, 0.03, lit(COLORS.lime, 1), -0.72, 0.36, 0.12, 0.01);
  lid.add(
    box(2.5, 1.62, 0.14, '#D5E2FF', 0, 0.81, 0, 0.06),
    sticker(2.26, 1.38, code, 0, 0.82, 0.075, true),
    cursor
  );
  lid.position.set(0, 0.98, -0.42);
  lid.rotation.x = -0.2;

  body.add(
    box(3, 0.2, 1.75, COLORS.tangerine, 0, 0.72, 0.1, 0.08),
    box(2.4, 0.14, 1.05, '#D5E2FF', 0, 0.9, 0.18, 0.05),
    lid,
    tube(0.2, 0.17, 0.36, COLORS.sun, 1.3, 1, 0.55),
    tube(0.16, 0.16, 0.02, '#8A4B2F', 1.3, 1.18, 0.55),
    ring(0.12, 0.035, COLORS.sun, 1.5, 1, 0.55)
  );
  [-1.25, 1.25].forEach((x) => {
    [-0.55, 0.75].forEach((z) => body.add(tube(0.09, 0.07, 0.65, COLORS.ink, x, 0.33, z, 12)));
  });
  Array.from({ length: 21 }).forEach((_, index) => {
    const x = -0.9 + (index % 7) * 0.3;
    const z = -0.06 + Math.floor(index / 7) * 0.23;
    body.add(box(0.22, 0.05, 0.16, COLORS.ink, x, 0.98, z, 0.02));
  });

  const steam = [0, 1].map((index) => {
    const puff = ball(0.07, COLORS.white, 1.3, 1.4 + index * 0.2, 0.55);
    puff.castShadow = false;
    body.add(puff);
    return puff;
  });

  return {
    id: 'software-engineer',
    name: 'Software Engineer',
    column: 1,
    row: 1,
    height: 2.6,
    body,
    animate: (time) => {
      cursor.visible = time % 1 < 0.55;
      steam.forEach((puff, index) => {
        const progress = (time * 0.5 + index / 2) % 1;
        puff.position.y = 1.25 + progress * 0.6;
        puff.scale.setScalar(Math.max(0.01, Math.sin(progress * Math.PI)));
      });
    },
  };
};

const aiEngineer: BuildingFactory = (kit) => {
  const { box, ball, tube, ring, mesh, lit } = kit;
  const body = new THREE.Group();
  const robot = new THREE.Group();
  const head = new THREE.Group();
  const eyes = [-1, 1].map((side) =>
    ball(0.16, lit('#8FE9FF', 1.2), side * 0.36, 0.06, 0.74, 1, 1.25, 0.5)
  );
  const smile = ring(0.2, 0.045, '#8FE9FF', 0, -0.2, 0.74, Math.PI);
  smile.rotation.z = Math.PI;

  head.add(
    box(2, 1.45, 1.3, COLORS.sun, 0, 0, 0, 0.3),
    box(1.6, 0.98, 0.14, COLORS.ink, 0, 0, 0.65, 0.06, 0.26),
    tube(0.05, 0.05, 0.45, COLORS.ink, 0, 0.92, 0, 10),
    ball(0.19, lit(COLORS.tangerine, 1.4), 0, 1.2, 0),
    smile,
    ...eyes
  );
  head.position.y = 2.3;

  const sparkShape = new THREE.Shape();
  sparkShape.moveTo(0, 0.34);
  sparkShape.quadraticCurveTo(0, 0, 0.34, 0);
  sparkShape.quadraticCurveTo(0, 0, 0, -0.34);
  sparkShape.quadraticCurveTo(0, 0, -0.34, 0);
  sparkShape.quadraticCurveTo(0, 0, 0, 0.34);
  const sparks = [0, 1, 2].map((index) => {
    const geometry = new THREE.ExtrudeGeometry(sparkShape, {
      depth: 0.06,
      bevelSize: 0.05,
      bevelThickness: 0.05,
      bevelSegments: 3,
    });
    const spark = mesh(geometry, lit([COLORS.lime, COLORS.tangerine, COLORS.sky][index], 1));
    robot.add(spark);
    return spark;
  });

  const arms = [-1, 1].map((side) => {
    const arm = new THREE.Group();
    arm.add(
      kit.pill(0.14, 0.45, COLORS.cobalt, 0, -0.28, 0),
      ball(0.19, COLORS.tangerine, 0, -0.66, 0)
    );
    arm.position.set(side * 0.82, 1.35, 0.05);
    robot.add(arm);
    return arm;
  });
  arms[0].rotation.z = -0.4;

  robot.add(
    head,
    box(1.4, 1.05, 1, COLORS.cobalt, 0, 1, 0, 0.24),
    ball(0.17, lit(COLORS.lime, 1.4), 0, 1.15, 0.5, 1, 1, 0.4)
  );
  body.add(robot);

  return {
    id: 'ai-engineer',
    name: 'AI Engineer',
    column: 1,
    row: 0,
    height: 3.6,
    body,
    animate: (time) => {
      head.rotation.z = Math.sin(time * 1.1) * 0.09;
      head.rotation.y = Math.sin(time * 0.7) * 0.2;
      arms[1].rotation.z = 2.4 + Math.sin(time * 4) * 0.25;
      eyes.forEach((eye) => {
        eye.scale.y = time % 3.7 < 0.12 ? 0.12 : 1.25;
      });
      sparks.forEach((spark, index) => {
        const angle = time * 0.9 + (index * Math.PI * 2) / 3;
        spark.position.set(Math.sin(angle) * 1.45, 3 + Math.sin(time * 2 + index) * 0.2, Math.cos(angle) * 0.9);
        spark.scale.setScalar(0.75 + Math.sin(time * 3 + index * 2) * 0.2);
      });
    },
  };
};

const docker: BuildingFactory = (kit) => {
  const { box, ball, tube, mesh, clay } = kit;
  const body = new THREE.Group();
  const whale = new THREE.Group();
  const whaleBlue = '#2496ED';

  const outline = new THREE.Shape();
  outline.moveTo(-1.45, 0.42);
  outline.lineTo(1, 0.42);
  outline.quadraticCurveTo(1.05, 0.72, 1.3, 0.92);
  outline.quadraticCurveTo(1.55, 0.66, 1.46, 0.42);
  outline.quadraticCurveTo(1.72, 0.44, 1.86, 0.3);
  outline.quadraticCurveTo(1.7, 0.08, 1.36, 0.08);
  outline.quadraticCurveTo(0.9, -0.82, -0.35, -0.82);
  outline.quadraticCurveTo(-1.6, -0.8, -1.45, 0.42);
  const hull = mesh(
    new THREE.ExtrudeGeometry(outline, {
      depth: 0.7,
      bevelSize: 0.12,
      bevelThickness: 0.16,
      bevelSegments: 5,
      curveSegments: 20,
    }),
    whaleBlue,
    0,
    0,
    -0.35
  );
  whale.add(
    hull,
    ball(0.11, COLORS.white, -0.85, 0.02, 0.5, 1, 1, 0.5),
    ball(0.06, COLORS.ink, -0.87, 0.02, 0.56, 1, 1, 0.5)
  );

  const crates = [
    [-1, 0],
    [-0.5, 0],
    [0, 0],
    [0.5, 0],
    [-0.5, 1],
    [0, 1],
    [0, 2],
  ].map(([x, level], index) => {
    const color = [COLORS.sun, COLORS.tangerine, COLORS.white][index % 3];
    const crate = box(0.44, 0.4, 0.6, color, x - 0.05, 0.76 + level * 0.44, 0, 0.05);
    whale.add(crate);
    return { crate, restY: crate.position.y };
  });

  const water = tube(1.75, 1.75, 0.16, clay('#8FE3FF', { roughness: 0.2 }), 0.1, 0.1, 0);
  water.scale.z = 0.72;
  body.add(water, whale);

  return {
    id: 'docker',
    name: 'Docker',
    column: 0,
    row: -1,
    height: 3.2,
    body,
    animate: (time) => {
      whale.position.y = 1.02 + Math.sin(time * 1.4) * 0.08;
      whale.rotation.z = Math.sin(time * 1.1) * 0.04;
      const top = crates[crates.length - 1];
      top.crate.position.y = top.restY + Math.max(0, Math.sin(time * 1.8)) * 0.45;
    },
  };
};

const createLogoSign = (
  kit: Kit,
  sign: { id: string; name: string; path: string; tile: string; glyph: string },
  column: number,
  row: number
): Building => {
  const { box, tube, mesh } = kit;
  const body = new THREE.Group();
  const block = new THREE.Group();
  block.add(box(1.9, 1.9, 0.6, sign.tile, 0, 0, 0, 0.14, 0.42));

  const { paths } = new SVGLoader().parse(`<svg><path d="${sign.path}"/></svg>`);
  const shapes = paths.flatMap((path) => SVGLoader.createShapes(path));
  const geometry = new THREE.ExtrudeGeometry(shapes, {
    depth: 2,
    bevelSize: 0.12,
    bevelThickness: 0.5,
    bevelSegments: 2,
    curveSegments: 10,
  });
  geometry.translate(-12, -12, -1);
  geometry.rotateX(Math.PI);
  geometry.scale(0.051, 0.051, 0.051);
  block.add(mesh(geometry, sign.glyph, 0, 0, 0.33));
  block.position.y = 1.75;

  body.add(
    tube(0.62, 0.74, 0.22, COLORS.sun, 0, 0.11, 0),
    tube(0.13, 0.13, 0.8, COLORS.ink, 0, 0.55, 0, 14),
    block
  );

  return {
    id: sign.id,
    name: sign.name,
    column,
    row,
    height: 2.8,
    body,
    animate: (time) => {
      block.rotation.y = Math.sin(time * 0.9 + column * 2 + row) * 0.22;
      block.position.y = 1.75 + Math.sin(time * 1.6 + column + row * 2) * 0.06;
    },
  };
};

const github: BuildingFactory = (kit) =>
  createLogoSign(
    kit,
    { id: 'github', name: 'GitHub', path: LOGOS.github, tile: COLORS.white, glyph: '#1B1F2A' },
    1,
    -1
  );

const linkedin: BuildingFactory = (kit) =>
  createLogoSign(
    kit,
    { id: 'linkedin', name: 'LinkedIn', path: LOGOS.linkedin, tile: '#0A66C2', glyph: COLORS.white },
    0,
    1
  );

const xProfile: BuildingFactory = (kit) =>
  createLogoSign(
    kit,
    { id: 'x', name: 'X (Twitter)', path: LOGOS.x, tile: '#14161F', glyph: COLORS.white },
    -1,
    0
  );

const factories = [
  colabrix,
  doodlix,
  softwareEngineer,
  aiEngineer,
  docker,
  github,
  linkedin,
  xProfile,
];

export const createBuildings = (kit: Kit) => factories.map((factory) => factory(kit));

export const createBoat = (kit: Kit) => {
  const { box, tube, mesh, lit, cloud } = kit;
  const boat = new THREE.Group();

  const outline = new THREE.Shape();
  outline.moveTo(-1.5, -0.55);
  outline.lineTo(0.7, -0.55);
  outline.quadraticCurveTo(1.5, -0.45, 2, 0);
  outline.quadraticCurveTo(1.5, 0.45, 0.7, 0.55);
  outline.lineTo(-1.5, 0.55);
  outline.closePath();

  const hull = mesh(
    new THREE.ExtrudeGeometry(outline, {
      depth: 0.5,
      bevelEnabled: true,
      bevelSize: 0.16,
      bevelThickness: 0.16,
      bevelSegments: 4,
    }),
    COLORS.tomato
  );
  hull.rotation.x = -Math.PI / 2;
  hull.position.y = -0.4;

  const wake = cloud(0.85);
  const spray = cloud(0.7);
  wake.position.y = -0.72;
  spray.position.set(0.5, -0.75, 0.55);

  boat.add(
    hull,
    box(0.8, 0.7, 0.85, COLORS.white, -1.05, 0.72, 0, 0.1),
    box(0.84, 0.2, 0.5, lit('#8FDBFF', 1.2), -1.03, 0.82, 0, 0.04),
    tube(0.17, 0.17, 0.55, COLORS.sun, -1.1, 1.3, 0, 20),
    box(0.78, 0.52, 0.8, COLORS.cobalt, -0.12, 0.58, 0, 0.06),
    box(0.78, 0.52, 0.8, COLORS.green, 0.76, 0.58, 0, 0.06),
    wake,
    spray
  );
  return boat;
};
