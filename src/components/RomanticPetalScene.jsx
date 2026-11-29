import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const petalColors = ['#e7a1ad', '#f0b5ac', '#d78198', '#f2d0b4'];

function createPetalGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(-0.2, 0.12, -0.3, 0.4, 0, 0.62);
  shape.bezierCurveTo(0.3, 0.4, 0.2, 0.12, 0, 0);
  return new THREE.ShapeGeometry(shape, 12);
}

export default function RomanticPetalScene() {
  const hostRef = useRef(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'low-power',
      });
    } catch (error) {
      console.error('Unable to start the decorative Three.js petal scene.', error);
      return undefined;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.3));
    renderer.setClearColor(0x000000, 0);
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    host.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-3, 3, 6, -6, 0.1, 40);
    camera.position.z = 20;

    const geometry = createPetalGeometry();
    const materials = petalColors.map((color) => new THREE.MeshBasicMaterial({
      color,
      transparent: true,
      opacity: 0.54,
      side: THREE.DoubleSide,
      depthWrite: false,
    }));

    const petals = Array.from({ length: 22 }, () => {
      const mesh = new THREE.Mesh(geometry, materials[Math.floor(Math.random() * materials.length)]);
      const size = 0.15 + Math.random() * 0.16;
      mesh.scale.set(size, size * (1.1 + Math.random() * 0.6), size);
      scene.add(mesh);
      return {
        mesh,
        baseX: 0,
        phase: Math.random() * Math.PI * 2,
        speed: 0.14 + Math.random() * 0.24,
        sway: 0.16 + Math.random() * 0.38,
        spin: (Math.random() - 0.5) * 0.8,
      };
    });

    const resize = () => {
      const width = Math.max(host.clientWidth, 1);
      const height = Math.max(host.clientHeight, 1);
      const aspect = width / height;
      const halfWidth = 6 * aspect;

      camera.left = -halfWidth;
      camera.right = halfWidth;
      camera.top = 6;
      camera.bottom = -6;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);

      petals.forEach((petal) => {
        petal.baseX = (Math.random() * 2 - 1) * halfWidth;
        petal.mesh.position.set(petal.baseX, (Math.random() * 2 - 1) * 6, -Math.random() * 2);
      });
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frameId = 0;
    let elapsed = 0;
    let previousTime = 0;
    let isVisible = document.visibilityState === 'visible';

    const animate = (time) => {
      frameId = window.requestAnimationFrame(animate);
      if (!isVisible) return;

      const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0;
      previousTime = time;
      elapsed += delta * (reducedMotion.matches ? 0.12 : 1);

      petals.forEach((petal) => {
        const { mesh } = petal;
        mesh.position.y -= petal.speed * delta * (reducedMotion.matches ? 0.35 : 1);
        if (mesh.position.y < -6.5) mesh.position.y = 6.5;
        mesh.position.x = petal.baseX + Math.sin(elapsed + petal.phase) * petal.sway;
        mesh.rotation.z += petal.spin * delta;
        mesh.rotation.x = Math.sin(elapsed * 0.8 + petal.phase) * 0.35;
      });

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
      geometry.dispose();
      materials.forEach((material) => material.dispose());
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={hostRef} className="romantic-petal-scene" aria-hidden="true" />;
}
