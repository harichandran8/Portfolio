"use client";
import { useEffect, useRef } from "react";
import { fragment, vertex } from "./shaders";

export default function ShaderField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || (navigator.hardwareConcurrency ?? 8) < 4) return;
    let stop = () => {};
    let cancelled = false;

    (async () => {
      try {
        const THREE = await import("three");
        if (cancelled) return;
        const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: "low-power" });
        renderer.setPixelRatio(Math.min(devicePixelRatio, 1.25));
        const scene = new THREE.Scene();
        const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
        const uniforms = { uTime: { value: 0 }, uPointer: { value: new THREE.Vector2(0.5, 0.6) }, uAspect: { value: 1 } };
        const geometry = new THREE.PlaneGeometry(2, 2);
        const material = new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: fragment, uniforms });
        scene.add(new THREE.Mesh(geometry, material));

        const target = new THREE.Vector2(0.5, 0.6);
        const resize = () => {
          const { clientWidth: w, clientHeight: h } = canvas;
          renderer.setSize(w, h, false);
          uniforms.uAspect.value = w / Math.max(h, 1);
        };
        const move = (e: PointerEvent) => target.set(e.clientX / innerWidth, 1 - e.clientY / innerHeight);
        const clock = new THREE.Timer();
        const frame = (now: number) => {
          clock.update(now);
          uniforms.uTime.value = clock.getElapsed();
          uniforms.uPointer.value.lerp(target, 0.05);
          renderer.render(scene, camera);
        };
        const ro = new ResizeObserver(resize);
        const io = new IntersectionObserver(([e]) => renderer.setAnimationLoop(e.isIntersecting ? frame : null));
        ro.observe(canvas);
        io.observe(canvas);
        addEventListener("pointermove", move, { passive: true });
        canvas.classList.add("live");
        stop = () => {
          renderer.setAnimationLoop(null);
          ro.disconnect(); io.disconnect();
          removeEventListener("pointermove", move);
          geometry.dispose(); material.dispose(); renderer.dispose();
        };
      } catch (err) {
        console.warn("3D background unavailable", err);
      }
    })();

    return () => { cancelled = true; stop(); };
  }, []);

  return <canvas ref={ref} className="field" aria-hidden="true" />;
}
