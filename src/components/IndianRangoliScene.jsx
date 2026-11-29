import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const palette = {
  gold: '#e5c27e',
  rose: '#d88791',
  saffron: '#e4a25f',
  teal: '#76aaa0',
};

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-0.2, 0.26, -0.22, 0.68, 0, 1);
  shape.bezierCurveTo(0.22, 0.68, 0.2, 0.26, 0, 0);
  return new THREE.ShapeGeometry(shape, 12);
}

function addRing(group, radius, color, opacity, tube = 0.012) {
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(radius, tube, 6, 96),
    new THREE.MeshBasicMaterial({ color, transparent: true, opacity, depthWrite: false }),
  );
  group.add(ring);
}

function addPetalLayer(group, count, radius, color, opacity, size = 1) {
  const geometry = createPetalGeometry();
  const material = new THREE.MeshBasicMaterial({
    color,
    transparent: true,
    opacity,
    side: THREE.DoubleSide,
    depthWrite: false,
  });

  for (let i = 0; i < count; i += 1) {
    const petal = new THREE.Mesh(geometry, material);
    petal.rotation.z = (i / count) * Math.PI * 2;
    petal.scale.setScalar(size);
    petal.position.z = (i % 2) * 0.006;
    group.add(petal);

    const bead = new THREE.Mesh(
      new THREE.SphereGeometry(0.035, 8, 8),
      new THREE.MeshBasicMaterial({ color, transparent: true, opacity: opacity * 1.4 }),
    );
    bead.position.set(
      Math.cos((i / count) * Math.PI * 2) * radius,
      Math.sin((i / count) * Math.PI * 2) * radius,
      0.03,
    );
    group.add(bead);
  }
}

function createMandala(scale, opacity) {
  const root = new THREE.Group();
  root.scale.setScalar(scale);

  const outer = new THREE.Group();
  const inner = new THREE.Group();
  root.add(outer, inner);

  addPetalLayer(outer, 16, 1.82, palette.gold, opacity, 1.55);
  addPetalLayer(inner, 12, 0.83, palette.rose, opacity * 0.78, 0.92);
  addRing(outer, 2.45, palette.gold, opacity * 0.8, 0.012);
  addRing(outer, 2.18, palette.saffron, opacity * 0.56, 0.008);
  addRing(inner, 1.04, palette.teal, opacity * 0.62, 0.01);
  addRing(inner, 0.36, palette.gold, opacity * 0.9, 0.014);

  const center = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 20, 20),
    new THREE.MeshBasicMaterial({ color: palette.saffron, transparent: true, opacity: opacity * 0.8 }),
  );
  root.add(center);
  return { root, outer, inner };
}

function createDust() {
  const positions = new Float32Array(90 * 3);
  const baseY = new Float32Array(90);
  const phases = new Float32Array(90);

  for (let i = 0; i < 90; i += 1) {
    positions[i * 3] = (Math.random() - 0.5) * 15;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 11;
    baseY[i] = positions[i * 3 + 1];
    positions[i * 3 + 2] = (Math.random() - 0.5) * 2;
    phases[i] = Math.random() * Math.PI * 2;
  }

  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const material = new THREE.PointsMaterial({
    color: palette.gold,
    size: 0.035,
    transparent: true,
    opacity: 0.68,
    sizeAttenuation: true,
    depthWrite: false,
  });

  return { points: new THREE.Points(geometry, material), phases, baseY };
}

export default function IndianRangoliScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'low-power' });
    } catch (error) {
      console.error('Unable to start the decorative Three.js rangoli scene.', error);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(host.clientWidth, host.clientHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-7, 7, 6, -6, 0.1, 80);
    camera.position.set(0, 0, 24);

    const central = createMandala(1.18, 0.32);
    scene.add(central.root);

    const sideLeft = createMandala(0.6, 0.32);
    sideLeft.root.position.set(-5.1, 0.15, -1.5);
    scene.add(sideLeft.root);

    const sideRight = createMandala(0.48, 0.24);
    sideRight.root.position.set(5.2, -0.45, -1.8);
    scene.add(sideRight.root);

    const dust = createDust();
    scene.add(dust.points);

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let elapsed = 0;
    let previousTime = 0;
    let isVisible = document.visibilityState === 'visible';

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const aspect = width / height;
      camera.left = -6 * aspect;
      camera.right = 6 * aspect;
      camera.top = 6;
      camera.bottom = -6;
      camera.updateProjectionMatrix();
      const compact = aspect < 0.95;
      sideLeft.root.position.x = compact ? -2.65 : -5.1;
      sideRight.root.position.x = compact ? 2.65 : 5.2;
      sideLeft.root.scale.setScalar(compact ? 0.66 : 0.6);
      sideRight.root.scale.setScalar(compact ? 0.58 : 0.48);
      renderer.setSize(width, height);
    };

    const animate = (time) => {
      frameId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      elapsed += delta * (reducedMotion.matches ? 0.12 : 0.36);

      central.root.rotation.x = Math.sin(elapsed * 0.48) * 0.09;
      central.root.rotation.y = Math.cos(elapsed * 0.42) * 0.1;
      central.root.rotation.z = elapsed * 0.035;
      central.outer.rotation.z = elapsed * 0.08;
      central.inner.rotation.z = -elapsed * 0.12;
      sideLeft.root.rotation.z = -elapsed * 0.055;
      sideRight.root.rotation.z = elapsed * 0.07;

      const positions = dust.points.geometry.attributes.position.array;
      for (let i = 0; i < dust.phases.length; i += 1) {
        positions[i * 3 + 1] = dust.baseY[i] + Math.sin(elapsed + dust.phases[i]) * 0.12;
      }
      dust.points.geometry.attributes.position.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const onVisibilityChange = () => {
      isVisible = document.visibilityState === 'visible';
      previousTime = 0;
      if (isVisible) renderer.render(scene, camera);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    document.addEventListener('visibilitychange', onVisibilityChange);
    resize();
    renderer.render(scene, camera);
    frameId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) {
          const materials = Array.isArray(object.material) ? object.material : [object.material];
          materials.forEach((material) => material.dispose());
        }
      });
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="indian-rangoli-scene" aria-hidden="true" />;
}
