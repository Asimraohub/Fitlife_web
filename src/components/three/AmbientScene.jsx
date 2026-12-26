import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function AmbientScene() {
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

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 100);
    camera.position.z = 12;

    // Ambient floating particle field
    const count = 190;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const limeColor = new THREE.Color("#b7f34a");
    const emeraldColor = new THREE.Color("#2ce6a6");
    const whiteColor = new THREE.Color("#d9f2dd");

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 32;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 26;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 18 - 3;

      const r = Math.random();
      const c = r > 0.55 ? limeColor : r > 0.25 ? emeraldColor : whiteColor;
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.085,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Subtle background wireframe geometric accents
    const ringGeo = new THREE.TorusGeometry(4.2, 0.02, 12, 80);
    const ringMat = new THREE.MeshBasicMaterial({
      color: "#b7f34a",
      transparent: true,
      opacity: 0.12
    });
    const bgRing = new THREE.Mesh(ringGeo, ringMat);
    bgRing.position.set(-7.5, 3.2, -7);
    bgRing.rotation.set(0.8, 0.4, 0.1);
    scene.add(bgRing);

    const icoGeo = new THREE.IcosahedronGeometry(2.1, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: "#2ce6a6",
      wireframe: true,
      transparent: true,
      opacity: 0.09
    });
    const bgIco = new THREE.Mesh(icoGeo, icoMat);
    bgIco.position.set(8.2, -4.4, -6);
    scene.add(bgIco);

    const pointer = { x: 0, y: 0 };
    const smoothPointer = { x: 0, y: 0 };
    let scrollY = window.scrollY;

    const onPointerMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let frameId;

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      smoothPointer.x += (pointer.x - smoothPointer.x) * 0.04;
      smoothPointer.y += (pointer.y - smoothPointer.y) * 0.04;

      if (!prefersReduced) {
        particles.rotation.y = elapsed * 0.025 + smoothPointer.x * 0.12;
        particles.rotation.x = smoothPointer.y * 0.06;
        particles.position.y = Math.min(scrollY * 0.0018, 3);

        bgRing.rotation.x = 0.8 + elapsed * 0.08 + smoothPointer.y * 0.15;
        bgRing.rotation.y = 0.4 + elapsed * 0.1;
        bgRing.position.y = 3.2 - scrollY * 0.0012;

        bgIco.rotation.x = elapsed * 0.11;
        bgIco.rotation.y = elapsed * 0.14 + smoothPointer.x * 0.2;
        bgIco.position.y = -4.4 + scrollY * 0.0015;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      particleGeo.dispose();
      particleMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="ambient-canvas-wrap" aria-hidden="true" />;
}
