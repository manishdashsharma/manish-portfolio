import * as THREE from 'three';

export const COLORS = {
  ink: '#14204A',
  white: '#FFFFFF',
  cobalt: '#2F6BFF',
  sky: '#2BC4F5',
  teal: '#29D3C2',
  leaf: '#7DEB9B',
  green: '#18CF86',
  sun: '#FFD23F',
  butter: '#FFE45C',
  tangerine: '#FF7A1A',
  apricot: '#FF9A3D',
  tomato: '#FF4A2E',
  lime: '#C6FF3D',
  hoodie: '#2A2B47',
  lamp: '#FFE9A0',
  window: '#FFF6C9',
};

type Paint = string | THREE.Material;
type Draw = (context: CanvasRenderingContext2D) => void;

export const createKit = () => {
  const glowing: THREE.MeshStandardMaterial[] = [];

  const clay = (color: string, options: THREE.MeshStandardMaterialParameters = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness: 0.62, metalness: 0, ...options });

  const lit = (color: string, power = 1.6) => {
    const material = clay(color, { emissive: color, emissiveIntensity: 0 });
    material.userData = { power, base: 0 };
    glowing.push(material);
    return material;
  };

  const mesh = (geometry: THREE.BufferGeometry, paint: Paint, x = 0, y = 0, z = 0) => {
    const material = typeof paint === 'string' ? clay(paint) : paint;
    const object = new THREE.Mesh(geometry, material);
    object.position.set(x, y, z);
    object.castShadow = true;
    object.receiveShadow = true;
    return object;
  };

  const roundedRectangle = (halfWidth: number, halfHeight: number, corner: number) => {
    const shape = new THREE.Shape();
    shape.moveTo(-halfWidth + corner, -halfHeight);
    shape.lineTo(halfWidth - corner, -halfHeight);
    shape.quadraticCurveTo(halfWidth, -halfHeight, halfWidth, -halfHeight + corner);
    shape.lineTo(halfWidth, halfHeight - corner);
    shape.quadraticCurveTo(halfWidth, halfHeight, halfWidth - corner, halfHeight);
    shape.lineTo(-halfWidth + corner, halfHeight);
    shape.quadraticCurveTo(-halfWidth, halfHeight, -halfWidth, halfHeight - corner);
    shape.lineTo(-halfWidth, -halfHeight + corner);
    shape.quadraticCurveTo(-halfWidth, -halfHeight, -halfWidth + corner, -halfHeight);
    return shape;
  };

  const box = (
    width: number,
    height: number,
    depth: number,
    paint: Paint,
    x = 0,
    y = 0,
    z = 0,
    bevel = 0.12,
    corner = bevel,
    curveSegments = 6
  ) => {
    const halfWidth = width / 2 - bevel;
    const halfHeight = height / 2 - bevel;
    const shape = roundedRectangle(
      halfWidth,
      halfHeight,
      Math.min(corner, halfWidth, halfHeight)
    );
    const geometry = new THREE.ExtrudeGeometry(shape, {
      depth: depth - 2 * bevel,
      bevelEnabled: true,
      bevelSize: bevel,
      bevelThickness: bevel,
      bevelSegments: curveSegments > 6 ? 8 : 4,
      curveSegments,
    });
    geometry.translate(0, 0, -(depth - 2 * bevel) / 2);
    return mesh(geometry, paint, x, y, z);
  };

  const ball = (
    radius: number,
    paint: Paint,
    x = 0,
    y = 0,
    z = 0,
    scaleX = 1,
    scaleY = 1,
    scaleZ = 1
  ) => {
    const object = mesh(new THREE.SphereGeometry(radius, 32, 24), paint, x, y, z);
    object.scale.set(scaleX, scaleY, scaleZ);
    return object;
  };

  const tube = (
    top: number,
    bottom: number,
    height: number,
    paint: Paint,
    x = 0,
    y = 0,
    z = 0,
    segments = 36
  ) => mesh(new THREE.CylinderGeometry(top, bottom, height, segments), paint, x, y, z);

  const cone = (
    radius: number,
    height: number,
    paint: Paint,
    x = 0,
    y = 0,
    z = 0,
    segments = 16
  ) => mesh(new THREE.ConeGeometry(radius, height, segments), paint, x, y, z);

  const pill = (radius: number, length: number, paint: Paint, x = 0, y = 0, z = 0) =>
    mesh(new THREE.CapsuleGeometry(radius, length, 8, 20), paint, x, y, z);

  const ring = (
    radius: number,
    thickness: number,
    paint: Paint,
    x = 0,
    y = 0,
    z = 0,
    arc = Math.PI * 2
  ) => mesh(new THREE.TorusGeometry(radius, thickness, 16, 48, arc), paint, x, y, z);

  const drawTexture = (width: number, height: number, draw: Draw) => {
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    draw(canvas.getContext('2d'));
    const texture = new THREE.CanvasTexture(canvas);
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 4;
    return texture;
  };

  const sticker = (
    width: number,
    height: number,
    texture: THREE.Texture,
    x: number,
    y: number,
    z: number,
    isScreen = false
  ) => {
    const material = clay(COLORS.white, { map: texture });
    if (isScreen) {
      material.emissive.set(COLORS.white);
      material.emissiveMap = texture;
      material.emissiveIntensity = 0.35;
      material.userData = { power: 0.8, base: 0.35 };
      glowing.push(material);
    }
    const object = mesh(new THREE.PlaneGeometry(width, height), material, x, y, z);
    object.castShadow = false;
    return object;
  };

  const cloud = (scale = 1) => {
    const material = clay(COLORS.white);
    const group = new THREE.Group();
    group.add(
      ball(0.62, material),
      ball(0.46, material, -0.62, -0.12, 0.05),
      ball(0.5, material, 0.62, -0.1, 0),
      ball(0.34, material, 1.08, -0.22, 0.05),
      ball(0.32, material, -1.05, -0.25, 0),
      ball(0.4, material, 0.22, -0.12, 0.38)
    );
    group.scale.setScalar(scale);
    return group;
  };

  const hitArea = (geometry: THREE.BufferGeometry, id: string, x = 0, y = 0, z = 0) => {
    const object = mesh(geometry, new THREE.MeshBasicMaterial({ visible: false }), x, y, z);
    object.castShadow = false;
    object.userData.id = id;
    return object;
  };

  const setGlow = (night: number) => {
    glowing.forEach((material) => {
      const { base, power } = material.userData;
      material.emissiveIntensity = base + night * power;
    });
  };

  return {
    clay,
    lit,
    mesh,
    box,
    ball,
    tube,
    cone,
    pill,
    ring,
    drawTexture,
    sticker,
    cloud,
    hitArea,
    setGlow,
  };
};

export type Kit = ReturnType<typeof createKit>;

export const disposeScene = (scene: THREE.Object3D) => {
  scene.traverse((object) => {
    const { geometry, material } = object as THREE.Mesh;
    geometry?.dispose();
    [material].flat().forEach((item) => {
      (item as THREE.MeshStandardMaterial)?.map?.dispose();
      item?.dispose();
    });
  });
};
