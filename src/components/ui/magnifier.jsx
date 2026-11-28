import { useState } from "react";

export function ImageMagnifier({ src, alt, zoomLevel = 2 }) {
  const [isHovered, setIsHovered] = useState(false);
  const [origin, setOrigin] = useState("50% 50%");

  const handleMouseMove = (e) => {
    const { left, top, width, height } =
      e.currentTarget.getBoundingClientRect();

    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    setOrigin(`${x}% ${y}%`);
  };

  return (
    <div
      style={{
        cursor: "zoom-in",
        borderRadius: "8px",
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        src={src}
        alt={alt}
        style={{
          transformOrigin: origin,
          transform: isHovered ? `scale(${zoomLevel})` : "scale(1)",
          transition: isHovered ? "none" : "transform 0.2s ease-out",
        }}
      />
    </div>
  );
}
