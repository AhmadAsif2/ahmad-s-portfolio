"use client";

import { useEffect, useRef } from "react";

// Hand-drawn line doodles that "draw themselves" when scrolled into view.

const shapes = {
  squiggle: {
    viewBox: "0 0 240 18",
    paths: ["M3 11 C 28 3, 48 15, 76 9 S 126 3, 158 10 S 208 15, 237 6"],
  },
  sparkle: {
    viewBox: "0 0 40 40",
    paths: [
      "M20 3 C 21 14, 26 19, 37 20 C 26 21, 21 26, 20 37 C 19 26, 14 21, 3 20 C 14 19, 19 14, 20 3 Z",
    ],
  },
  sparkles: {
    viewBox: "0 0 70 70",
    paths: [
      "M26 6 C 27 20, 32 25, 46 26 C 32 27, 27 32, 26 46 C 25 32, 20 27, 6 26 C 20 25, 25 20, 26 6 Z",
      "M54 44 C 54.6 51, 57 53.4, 64 54 C 57 54.6, 54.6 57, 54 64 C 53.4 57, 51 54.6, 44 54 C 51 53.4, 53.4 51, 54 44 Z",
    ],
  },
  brace: {
    viewBox: "0 0 40 130",
    paths: [
      "M31 4 C 16 5, 19 24, 18 42 C 17 55, 14 62, 6 65 C 14 68, 17 75, 18 88 C 19 106, 16 125, 31 126",
    ],
  },
  code: {
    viewBox: "0 0 96 54",
    paths: [
      "M29 9 C 22 15, 15 21, 8 27 C 15 33, 22 39, 29 45",
      "M55 6 C 51 19, 47 33, 42 48",
      "M67 9 C 74 15, 81 21, 88 27 C 81 33, 74 39, 67 45",
    ],
  },
  loop: {
    viewBox: "0 0 130 64",
    paths: [
      "M4 44 C 18 14, 42 12, 38 32 C 34 52, 14 42, 28 27 C 42 12, 62 52, 78 32 C 88 18, 74 10, 70 24 C 66 42, 100 50, 126 18",
    ],
  },
  arrow: {
    viewBox: "0 0 120 80",
    paths: [
      "M110 6 C 96 40, 64 62, 18 64",
      "M30 52 C 24 56, 20 60, 16 64 C 21 66, 26 70, 31 75",
    ],
  },
  plane: {
    viewBox: "0 0 64 56",
    paths: [
      "M4 26 L 58 5 L 44 50 L 30 34 Z",
      "M30 34 L 58 5",
      "M30 34 L 28 48 L 36 41",
    ],
  },
} as const;

export type DoodleName = keyof typeof shapes;

export default function Doodle({
  name,
  className = "",
  style,
}: {
  name: DoodleName;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<SVGSVGElement>(null);
  const shape = shapes[name];

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("drawn");
          io.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox={shape.viewBox}
      className={`doodle doodle-${name} ${className}`}
      style={style}
      aria-hidden
      focusable="false"
    >
      {shape.paths.map((d, i) => (
        <path key={i} d={d} pathLength={1} style={{ transitionDelay: `${i * 0.18}s` }} />
      ))}
    </svg>
  );
}
