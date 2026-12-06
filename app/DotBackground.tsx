"use client";

import { useEffect, useRef } from "react";

// A slow, rolling field of dots rendered with three.js behind the page.
// Kept faint near the centre column so text stays readable.

const vertexShader = /* glsl */ `
  uniform float uTime;
  uniform float uSize;
  uniform float uPixelRatio;
  uniform vec2 uPointer;
  varying float vAlpha;

  void main() {
    vec3 p = position;
    float t = uTime;
    float wave =
        sin(p.x * 0.22 + t * 0.55) * 0.55
      + cos(p.z * 0.28 + t * 0.40) * 0.55
      + sin((p.x + p.z) * 0.12 + t * 0.30) * 0.45;

    // Gentle swell that follows the pointer.
    float d = distance(p.xz, uPointer);
    wave += exp(-d * d * 0.02) * 0.9;

    p.y += wave;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float depth = -mv.z;
    gl_PointSize = uSize * uPixelRatio * (14.0 / depth);
    vAlpha = smoothstep(58.0, 14.0, depth) * (0.45 + 0.55 * clamp((wave + 1.6) / 3.2, 0.0, 1.0));
  }
`;

const fragmentShader = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform vec2 uResolution;
  varying float vAlpha;

  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = length(c);
    if (r > 0.5) discard;
    float edge = smoothstep(0.5, 0.25, r);

    // Dim the dots behind the reading column.
    float x = gl_FragCoord.x / uResolution.x;
    float side = mix(0.4, 1.0, smoothstep(0.18, 0.42, abs(x - 0.5)));

    gl_FragColor = vec4(uColor, edge * vAlpha * uOpacity * side);
  }
`;

function readTheme() {
  const dark = document.documentElement.dataset.theme === "dark";
  const accent = getComputedStyle(document.documentElement)
    .getPropertyValue("--accent")
    .trim();
  return { color: accent || (dark ? "#8cc2ab" : "#2d5a4a"), opacity: dark ? 0.55 : 0.5 };
}

export default function DotBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      if (disposed) return;

      let renderer: InstanceType<typeof THREE.WebGLRenderer>;
      try {
        renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
      } catch {
        return; // No WebGL: the page simply has no background.
      }

      const pixelRatio = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pixelRatio);
      renderer.setClearColor(0x000000, 0);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 100);
      camera.position.set(0, 7, 12);
      camera.lookAt(0, 0, -6);

      // Grid of points on the XZ plane.
      const cols = 150;
      const rows = 110;
      const spacing = 0.55;
      const positions = new Float32Array(cols * rows * 3);
      let i = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          positions[i++] = (c - cols / 2) * spacing;
          positions[i++] = 0;
          positions[i++] = (r - rows * 0.75) * spacing;
        }
      }
      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const theme = readTheme();
      const uniforms = {
        uTime: { value: 0 },
        uSize: { value: 3.2 },
        uPixelRatio: { value: pixelRatio },
        uPointer: { value: new THREE.Vector2(999, 999) },
        uColor: { value: new THREE.Color(theme.color) },
        uOpacity: { value: theme.opacity },
        uResolution: { value: new THREE.Vector2(1, 1) },
      };

      const material = new THREE.ShaderMaterial({
        uniforms,
        vertexShader,
        fragmentShader,
        transparent: true,
        depthWrite: false,
      });
      scene.add(new THREE.Points(geometry, material));

      function resize() {
        const w = window.innerWidth;
        const h = window.innerHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        uniforms.uResolution.value.set(w * pixelRatio, h * pixelRatio);
      }
      resize();

      // Map the pointer onto the ground plane.
      const raycaster = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
      const ndc = new THREE.Vector2();
      const hit = new THREE.Vector3();
      const target = new THREE.Vector2(999, 999);
      function onPointer(e: PointerEvent) {
        ndc.set((e.clientX / window.innerWidth) * 2 - 1, -(e.clientY / window.innerHeight) * 2 + 1);
        raycaster.setFromCamera(ndc, camera);
        if (raycaster.ray.intersectPlane(plane, hit)) target.set(hit.x, hit.z);
      }

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let frame = 0;
      let elapsed = 0;
      let last = 0;

      function render(now: number) {
        if (last) elapsed += Math.min(now - last, 100) / 1000;
        last = now;
        uniforms.uTime.value = elapsed;
        uniforms.uPointer.value.lerp(target, 0.05);
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      }

      function start() {
        if (reduceMotion || frame) return;
        last = 0;
        frame = requestAnimationFrame(render);
      }
      function stop() {
        cancelAnimationFrame(frame);
        frame = 0;
      }

      function onVisibility() {
        if (document.hidden) stop();
        else start();
      }

      function onResize() {
        resize();
        if (reduceMotion) renderer.render(scene, camera);
      }

      // Re-colour when the theme toggles.
      const observer = new MutationObserver(() => {
        const t = readTheme();
        uniforms.uColor.value.set(t.color);
        uniforms.uOpacity.value = t.opacity;
        if (reduceMotion) renderer.render(scene, camera);
      });
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

      window.addEventListener("resize", onResize);
      window.addEventListener("pointermove", onPointer, { passive: true });
      document.addEventListener("visibilitychange", onVisibility);

      if (reduceMotion) {
        uniforms.uTime.value = 4;
        renderer.render(scene, camera);
      } else {
        start();
      }
      canvas.dataset.ready = "true";

      cleanup = () => {
        stop();
        observer.disconnect();
        window.removeEventListener("resize", onResize);
        window.removeEventListener("pointermove", onPointer);
        document.removeEventListener("visibilitychange", onVisibility);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  return <canvas ref={ref} className="dot-bg" aria-hidden />;
}
