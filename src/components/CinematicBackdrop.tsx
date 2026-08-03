import { useEffect, useRef } from "react";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  FogExp2,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  WebGLRenderer,
} from "three";
import "./styles/CinematicBackdrop.css";

interface DeviceNavigator extends Navigator {
  deviceMemory?: number;
}

const createGlowTexture = () => {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const context = canvas.getContext("2d");
  if (!context) return null;

  const gradient = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  gradient.addColorStop(0, "rgba(116, 193, 244, 0.34)");
  gradient.addColorStop(0.32, "rgba(63, 133, 184, 0.13)");
  gradient.addColorStop(1, "rgba(10, 18, 26, 0)");
  context.fillStyle = gradient;
  context.fillRect(0, 0, 256, 256);

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
};

const CinematicBackdrop = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const memory = (navigator as DeviceNavigator).deviceMemory ?? 8;
    const lowPower =
      coarsePointer || navigator.hardwareConcurrency <= 4 || memory <= 4;

    const scene = new Scene();
    scene.fog = new FogExp2(new Color("#070b10"), 0.036);

    const camera = new PerspectiveCamera(42, 1, 0.1, 70);
    camera.position.set(0, 0, 12);

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: !lowPower,
      powerPreference: "high-performance",
    });
    renderer.outputColorSpace = SRGBColorSpace;
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, lowPower ? 1 : 1.45),
    );
    mount.appendChild(renderer.domElement);

    const particleCount = reducedMotion ? 28 : lowPower ? 44 : 96;
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);

    for (let index = 0; index < particleCount; index += 1) {
      positions[index * 3] = (Math.random() - 0.5) * 24;
      positions[index * 3 + 1] = (Math.random() - 0.5) * 18;
      positions[index * 3 + 2] = -4 - Math.random() * 25;
      sizes[index] = 0.5 + Math.random() * 0.5;
    }

    const particleGeometry = new BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new BufferAttribute(positions, 3),
    );
    particleGeometry.setAttribute("aSize", new BufferAttribute(sizes, 1));

    const particleMaterial = new PointsMaterial({
      color: 0x9fcce9,
      size: lowPower ? 0.018 : 0.026,
      transparent: true,
      opacity: 0.32,
      depthWrite: false,
      blending: AdditiveBlending,
      sizeAttenuation: true,
    });
    const particles = new Points(particleGeometry, particleMaterial);
    scene.add(particles);

    const glowTexture = createGlowTexture();
    const glowMaterial = new MeshBasicMaterial({
      map: glowTexture,
      transparent: true,
      opacity: lowPower ? 0.12 : 0.18,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const glowGeometry = new PlaneGeometry(13, 13);
    const glows = [
      { x: -5.8, y: 2.4, z: -10, scale: 1.05 },
      { x: 5.4, y: -2.2, z: -14, scale: 1.25 },
      { x: 0, y: 0.4, z: -21, scale: 1.7 },
    ].map(({ x, y, z, scale }) => {
      const glow = new Mesh(glowGeometry, glowMaterial);
      glow.position.set(x, y, z);
      glow.scale.setScalar(scale);
      scene.add(glow);
      return glow;
    });

    let frame = 0;
    let running = !document.hidden && !reducedMotion;
    let elapsed = 0;
    let lastFrame = performance.now();
    let targetX = 0;
    let targetY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let scrollProgress = 0;
    let targetScrollProgress = 0;

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };

    const onPointerMove = (event: PointerEvent) => {
      if (coarsePointer || reducedMotion) return;
      targetX = event.clientX / window.innerWidth - 0.5;
      targetY = event.clientY / window.innerHeight - 0.5;
    };

    const onScroll = () => {
      const range = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      targetScrollProgress = Math.min(1, Math.max(0, window.scrollY / range));
    };

    const render = (now: number) => {
      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      elapsed += delta;
      pointerX += (targetX - pointerX) * 0.035;
      pointerY += (targetY - pointerY) * 0.035;
      scrollProgress += (targetScrollProgress - scrollProgress) * 0.035;

      camera.position.x = pointerX * 0.7;
      camera.position.y = -pointerY * 0.42 - scrollProgress * 1.2;
      camera.position.z = 12 - scrollProgress * 1.6;
      camera.lookAt(pointerX * 0.18, -scrollProgress * 0.7, -9);

      particles.rotation.y = elapsed * 0.004 + scrollProgress * 0.12;
      particles.rotation.x = Math.sin(elapsed * 0.08) * 0.018;
      glows[0].position.x = -5.8 + Math.sin(elapsed * 0.07) * 0.3;
      glows[1].position.y = -2.2 + Math.cos(elapsed * 0.06) * 0.24;
      glows[2].material.opacity =
        (lowPower ? 0.1 : 0.15) + Math.sin(elapsed * 0.09) * 0.015;

      renderer.render(scene, camera);
      if (running) frame = requestAnimationFrame(render);
    };

    const onVisibilityChange = () => {
      if (reducedMotion) {
        renderer.render(scene, camera);
        return;
      }
      running = !document.hidden;
      if (running) {
        lastFrame = performance.now();
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(render);
      } else {
        cancelAnimationFrame(frame);
      }
    };

    resize();
    onScroll();
    window.addEventListener("resize", resize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    if (reducedMotion) {
      renderer.render(scene, camera);
    } else {
      frame = requestAnimationFrame(render);
    }

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      particleGeometry.dispose();
      particleMaterial.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
      glowTexture?.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      scene.clear();
    };
  }, []);

  return (
    <div
      className="cinematic-backdrop"
      ref={mountRef}
      aria-hidden="true"
    />
  );
};

export default CinematicBackdrop;
