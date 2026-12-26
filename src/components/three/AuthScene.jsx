import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AuthScene() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      return;
    }

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 720;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 8.2;

    scene.add(new THREE.AmbientLight("#d7ebd4", 0.65));

    const limeLight = new THREE.PointLight("#b7f34a", 22, 22);
    limeLight.position.set(4, 3.5, 4);
    scene.add(limeLight);

    const emeraldLight = new THREE.PointLight("#2ce6a6", 16, 22);
    emeraldLight.position.set(-4, -3, 3);
    scene.add(emeraldLight);

    const cyanLight = new THREE.PointLight("#57e6ff", 10, 20);
    cyanLight.position.set(0, 4, -4);
    scene.add(cyanLight);

    const knotGeo = new THREE.TorusKnotGeometry(1.75, 0.48, 160, 24, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: "#1a241c",
      metalness: 0.9,
      roughness: 0.18,
      emissive: "#1b3311",
      emissiveIntensity: 0.45
    });
    const knot = new THREE.Mesh(knotGeo, knotMat);
    scene.add(knot);

    const wireGeo = new THREE.TorusKnotGeometry(1.79, 0.5, 110, 16, 2, 3);
    const wireMat = new THREE.MeshBasicMaterial({
      color: "#b7f34a",
      wireframe: true,
      transparent: true,
      opacity: 0.18
    });
    const wire = new THREE.Mesh(wireGeo, wireMat);
    knot.add(wire);

    const ringGeo = new THREE.TorusGeometry(3.15, 0.025, 12, 120);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#2ce6a6",
      transparent: true,
      opacity: 0.5
    });
    const outerRing = new THREE.Mesh(ringGeo, ringMat);
    outerRing.rotation.set(1.15, 0.4, 0);
    scene.add(outerRing);

    const pCount = 130;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      pPos[i * 3] = (Math.random() - 0.5) * 12;
      pPos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pPos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: "#b7f34a",
      size: 0.065,
      transparent: true,
      opacity: 0.65,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const dust = new THREE.Points(pGeo, pMat);
    scene.add(dust);

    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      const t = clock.getElapsedTime();
      if (!prefersReduced) {
        knot.rotation.y = t * 0.3 + pointer.x * 0.45;
        knot.rotation.x = t * 0.18 - pointer.y * 0.3;
        knot.position.y = Math.sin(t * 1.1) * 0.18;

        outerRing.rotation.z = -t * 0.25;
        outerRing.rotation.x = 1.15 + Math.sin(t * 0.5) * 0.12;
        dust.rotation.y = t * 0.05;
      }
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onMove);
      knotGeo.dispose();
      knotMat.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="auth-3d-canvas" aria-hidden="true" />;
}
