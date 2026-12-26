import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function Hero3DCanvas() {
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

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 560;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.3, 8.6);

    // Lighting rig for metallic kinetic sculpture
    const ambient = new THREE.AmbientLight("#d7e8d2", 0.7);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight("#f2ffe0", 2.4);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const rimLime = new THREE.PointLight("#b7f34a", 18, 20);
    rimLime.position.set(-4.5, 2.5, 4);
    scene.add(rimLime);

    const rimEmerald = new THREE.PointLight("#2ce6a6", 14, 20);
    rimEmerald.position.set(4.5, -2.5, 3);
    scene.add(rimEmerald);

    const backLight = new THREE.PointLight("#57e6ff", 9, 18);
    backLight.position.set(0, 4, -5);
    scene.add(backLight);

    // Track disposables cleanly
    const geometries = [];
    const materials = [];
    const trackGeo = (g) => { geometries.push(g); return g; };
    const trackMat = (m) => { materials.push(m); return m; };

    const metalDark = trackMat(new THREE.MeshStandardMaterial({
      color: "#1a221c",
      metalness: 0.88,
      roughness: 0.22
    }));

    const chromeMat = trackMat(new THREE.MeshStandardMaterial({
      color: "#cfd8cd",
      metalness: 0.94,
      roughness: 0.14
    }));

    const limeGlowMat = trackMat(new THREE.MeshStandardMaterial({
      color: "#b7f34a",
      emissive: "#9be32f",
      emissiveIntensity: 0.95,
      metalness: 0.35,
      roughness: 0.2
    }));

    const emeraldMat = trackMat(new THREE.MeshStandardMaterial({
      color: "#2ce6a6",
      emissive: "#15c78b",
      emissiveIntensity: 0.65,
      metalness: 0.4,
      roughness: 0.25
    }));

    // Master hero assembly
    const assembly = new THREE.Group();
    scene.add(assembly);

    // Kinetic 3D Dumbbell
    const dumbbell = new THREE.Group();
    assembly.add(dumbbell);

    // Knurled center handle
    const handle = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.16, 0.16, 3.6, 32)), chromeMat);
    handle.rotation.z = Math.PI / 2;
    dumbbell.add(handle);

    // Grip bands on handle
    for (let i = -3; i <= 3; i++) {
      if (i === 0) continue;
      const grip = new THREE.Mesh(
        trackGeo(new THREE.TorusGeometry(0.175, 0.022, 12, 28)),
        Math.abs(i) === 3 ? limeGlowMat : metalDark
      );
      grip.rotation.y = Math.PI / 2;
      grip.position.x = i * 0.22;
      dumbbell.add(grip);
    }

    // Weight plates on both sides
    const buildPlateSide = (sign) => {
      const side = new THREE.Group();
      const plateConfigs = [
        { x: 1.18, r: 1.28, w: 0.24, mat: metalDark },
        { x: 1.46, r: 1.06, w: 0.22, mat: metalDark },
        { x: 1.72, r: 0.78, w: 0.18, mat: chromeMat }
      ];

      plateConfigs.forEach(({ x, r, w, mat }) => {
        const plate = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(r, r, w, 40)), mat);
        plate.rotation.z = Math.PI / 2;
        plate.position.x = sign * x;
        side.add(plate);

        // Glowing trim ring around largest plates
        if (r >= 1.0) {
          const trim = new THREE.Mesh(
            trackGeo(new THREE.TorusGeometry(r + 0.01, 0.032, 14, 48)),
            r > 1.2 ? limeGlowMat : emeraldMat
          );
          trim.rotation.y = Math.PI / 2;
          trim.position.x = sign * x;
          side.add(trim);
        }
      });

      // End cap
      const cap = new THREE.Mesh(trackGeo(new THREE.CylinderGeometry(0.28, 0.34, 0.24, 24)), limeGlowMat);
      cap.rotation.z = Math.PI / 2;
      cap.position.x = sign * 1.92;
      side.add(cap);

      return side;
    };

    dumbbell.add(buildPlateSide(-1));
    dumbbell.add(buildPlateSide(1));
    dumbbell.rotation.set(0.22, -0.35, 0.32);

    // Gyroscopic glowing orbital rings
    const orbit1 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.75, 0.032, 16, 120)),
      trackMat(new THREE.MeshBasicMaterial({ color: "#b7f34a", transparent: true, opacity: 0.65 }))
    );
    orbit1.rotation.set(1.1, 0.35, 0);
    assembly.add(orbit1);

    const orbit2 = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(3.15, 0.02, 12, 120)),
      trackMat(new THREE.MeshBasicMaterial({ color: "#2ce6a6", transparent: true, opacity: 0.45 }))
    );
    orbit2.rotation.set(-0.7, 0.85, 0.2);
    assembly.add(orbit2);

    // Orbiting satellite nodes
    const satGroup = new THREE.Group();
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const sat = new THREE.Mesh(
        trackGeo(new THREE.OctahedronGeometry(0.11, 0)),
        i % 2 === 0 ? limeGlowMat : emeraldMat
      );
      sat.position.set(Math.cos(angle) * 2.75, Math.sin(angle) * 2.75, 0);
      satGroup.add(sat);
    }
    orbit1.add(satGroup);

    // Energy particle halo
    const pCount = 120;
    const pPos = new Float32Array(pCount * 3);
    for (let i = 0; i < pCount; i++) {
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      const rad = 2.6 + Math.random() * 1.6;
      pPos[i * 3] = rad * Math.sin(phi) * Math.cos(theta);
      pPos[i * 3 + 1] = rad * Math.sin(phi) * Math.sin(theta);
      pPos[i * 3 + 2] = rad * Math.cos(phi);
    }
    const pGeo = trackGeo(new THREE.BufferGeometry());
    pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
    const pMat = trackMat(new THREE.PointsMaterial({
      color: "#c8ff68",
      size: 0.07,
      transparent: true,
      opacity: 0.78,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    }));
    const halo = new THREE.Points(pGeo, pMat);
    assembly.add(halo);

    // Interactive drag & pointer tilt
    let isDragging = false;
    let lastX = 0;
    let lastY = 0;
    const dragRot = { x: 0, y: 0 };
    const dragVel = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };

    const onDown = (e) => {
      isDragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      if (!isDragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      dragVel.y = dx * 0.008;
      dragVel.x = dy * 0.006;
      dragRot.y += dragVel.y;
      dragRot.x += dragVel.x;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onUp = () => {
      isDragging = false;
    };

    container.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerup", onUp);

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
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

      if (!isDragging) {
        dragRot.x += dragVel.x;
        dragRot.y += dragVel.y;
        dragVel.x *= 0.94;
        dragVel.y *= 0.94;
      }

      if (!prefersReduced) {
        dumbbell.position.y = Math.sin(t * 1.4) * 0.16;
        dumbbell.rotation.y = -0.35 + t * 0.42 + dragRot.y + pointer.x * 0.35;
        dumbbell.rotation.x = 0.22 + Math.sin(t * 0.9) * 0.12 + dragRot.x - pointer.y * 0.22;

        orbit1.rotation.z = t * 0.35;
        orbit1.rotation.x = 1.1 + Math.sin(t * 0.6) * 0.15;
        orbit2.rotation.z = -t * 0.28;
        orbit2.rotation.y = 0.85 + Math.cos(t * 0.5) * 0.2;
        satGroup.rotation.z = t * 0.6;
        halo.rotation.y = -t * 0.12;
        halo.rotation.x = t * 0.06;

        rimLime.position.x = Math.cos(t * 0.8) * 4.5;
        rimLime.position.y = Math.sin(t * 0.8) * 2.5 + 1;
      }

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      container.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-3d-canvas" aria-label="Interactive 3D kinetic dumbbell" />;
}
