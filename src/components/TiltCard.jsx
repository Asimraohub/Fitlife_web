import { useRef, useState } from "react";

export default function TiltCard({ children, className = "", maxTilt = 9, glare = true }) {
  const cardRef = useRef(null);
  const [transform, setTransform] = useState("rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  const [glareStyle, setGlareStyle] = useState({});

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    const rotateY = (x - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - y) * maxTilt * 2;

    setTransform(`rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.015,1.015,1.015)`);
    if (glare) {
      setGlareStyle({
        background: `radial-gradient(circle at ${(x * 100).toFixed(1)}% ${(y * 100).toFixed(1)}%, rgba(183, 243, 74, 0.22), rgba(255, 255, 255, 0.06) 28%, transparent 62%)`
      });
    }
  };

  const handleLeave = () => {
    setTransform("rotateX(0deg) rotateY(0deg) scale3d(1,1,1)");
  };

  return (
    <div className="tilt-scene">
      <div
        ref={cardRef}
        className={`tilt-card ${className}`}
        onPointerMove={handleMove}
        onPointerLeave={handleLeave}
        style={{
          transform,
          transition: transform.includes("scale3d(1,1,1)")
            ? "transform 0.55s cubic-bezier(0.22, 1, 0.36, 1)"
            : "transform 0.12s ease-out"
        }}
      >
        {children}
        {glare && <div className="tilt-glare" style={glareStyle} />}
      </div>
    </div>
  );
}
