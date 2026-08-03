import { useEffect, useRef } from "react";
import gsap from "gsap";
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Group,
  LinearFilter,
  Mesh,
  MeshBasicMaterial,
  PerspectiveCamera,
  PlaneGeometry,
  Points,
  PointsMaterial,
  Scene,
  SRGBColorSpace,
  Texture,
  TextureLoader,
  WebGLRenderer,
} from "three";

interface CharacterSceneProps {
  onSceneReady: () => void;
  onLanded: () => void;
}

interface DeviceNavigator extends Navigator {
  deviceMemory?: number;
}

const CHARACTER_TEXTURE =
  "/images/intro-studio-character.png?v=cinematic-studio";

const CharacterScene = ({ onSceneReady, onLanded }: CharacterSceneProps) => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const coarsePointer = window.matchMedia("(pointer: coarse)").matches;
    const deviceMemory = (navigator as DeviceNavigator).deviceMemory ?? 8;
    const lowPower =
      coarsePointer || navigator.hardwareConcurrency <= 4 || deviceMemory <= 4;

    const scene = new Scene();
    const camera = new PerspectiveCamera(34, 1, 0.1, 80);
    camera.position.set(0, 0.48, 10.85);

    const renderer = new WebGLRenderer({
      alpha: true,
      antialias: !lowPower,
      powerPreference: "high-performance",
    });
    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, lowPower ? 1.2 : 1.7),
    );
    renderer.outputColorSpace = SRGBColorSpace;
    mount.appendChild(renderer.domElement);

    const character = new Group();
    const landingEffects = new Group();
    scene.add(character, landingEffects);

    const ambientCount = lowPower ? 18 : 56;
    const ambientPositions = new Float32Array(ambientCount * 3);
    for (let index = 0; index < ambientCount; index += 1) {
      ambientPositions[index * 3] = (Math.random() - 0.5) * 18;
      ambientPositions[index * 3 + 1] = (Math.random() - 0.5) * 12;
      ambientPositions[index * 3 + 2] = -1 - Math.random() * 10;
    }

    const ambientGeometry = new BufferGeometry();
    ambientGeometry.setAttribute(
      "position",
      new BufferAttribute(ambientPositions, 3),
    );
    const ambientMaterial = new PointsMaterial({
      color: 0x9ad0ff,
      size: lowPower ? 0.016 : 0.024,
      transparent: true,
      opacity: 0.22,
      depthWrite: false,
    });
    const ambientParticles = new Points(ambientGeometry, ambientMaterial);
    scene.add(ambientParticles);

    const createGlowTexture = () => {
      const canvas = document.createElement("canvas");
      canvas.width = 256;
      canvas.height = 128;
      const context = canvas.getContext("2d");
      if (!context) return null;

      const gradient = context.createRadialGradient(128, 64, 2, 128, 64, 120);
      gradient.addColorStop(0, "rgba(160, 220, 255, 0.7)");
      gradient.addColorStop(0.28, "rgba(94, 179, 255, 0.28)");
      gradient.addColorStop(1, "rgba(94, 179, 255, 0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 256, 128);
      const texture = new CanvasTexture(canvas);
      texture.colorSpace = SRGBColorSpace;
      return texture;
    };

    const glowTexture = createGlowTexture();
    const shadowMaterial = new MeshBasicMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const shadow = new Mesh(new PlaneGeometry(3.6, 1.05), shadowMaterial);
    shadow.position.set(0, -2.78, -0.25);
    shadow.scale.set(0.15, 0.15, 1);
    landingEffects.add(shadow);

    const burstCount = lowPower ? 10 : 28;
    const burstPositions = new Float32Array(burstCount * 3);
    for (let index = 0; index < burstCount; index += 1) {
      const angle = Math.random() * Math.PI * 2;
      const radius = 0.2 + Math.random() * 1.7;
      burstPositions[index * 3] = Math.cos(angle) * radius;
      burstPositions[index * 3 + 1] =
        -2.58 + Math.sin(angle) * radius * 0.18;
      burstPositions[index * 3 + 2] = Math.random() * 0.6;
    }
    const burstGeometry = new BufferGeometry();
    burstGeometry.setAttribute(
      "position",
      new BufferAttribute(burstPositions, 3),
    );
    const burstMaterial = new PointsMaterial({
      color: 0xc8e7ff,
      size: lowPower ? 0.024 : 0.036,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const burst = new Points(burstGeometry, burstMaterial);
    landingEffects.add(burst);

    const haloMaterial = new MeshBasicMaterial({
      map: glowTexture,
      transparent: true,
      opacity: 0.1,
      depthWrite: false,
      blending: AdditiveBlending,
    });
    const halo = new Mesh(new PlaneGeometry(7.4, 6.4), haloMaterial);
    halo.position.set(0, -0.2, -0.8);
    scene.add(halo);

    let characterTexture: Texture | null = null;
    let characterMaterial: MeshBasicMaterial | null = null;
    let rimMaterial: MeshBasicMaterial | null = null;
    let characterMesh: Mesh | null = null;
    let rimMesh: Mesh | null = null;
    let fallTimeline: gsap.core.Timeline | null = null;
    let landed = false;
    let frame = 0;
    let elapsed = 0;
    let lastFrame = performance.now();
    let targetPointerX = 0;
    let targetPointerY = 0;
    let pointerX = 0;
    let pointerY = 0;
    let baseCameraZ = 11.2;
    let settledScale = 1;
    const cameraMotion = {
      y: 0.46,
      zOffset: -0.32,
      focusY: 0.4,
      parallax: 0.25,
    };

    const getCharacterScale = () => {
      const width = window.innerWidth;
      const height = window.innerHeight;
      if (height < 560) return 0.69;
      if (width <= 390) return 0.74;
      if (width <= 600) return 0.82;
      if (width <= 1024) return 0.94;
      return 1.08;
    };

    const resize = () => {
      const width = mount.clientWidth || window.innerWidth;
      const height = mount.clientHeight || window.innerHeight;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      baseCameraZ = width < 600 ? 11.6 : width < 1025 ? 11 : 11.2;
      camera.updateProjectionMatrix();
      settledScale = getCharacterScale();
      character.scale.setScalar(settledScale);
    };

    const playLanding = () => {
      if (reducedMotion) {
        character.position.set(0, -0.13, 0);
        character.rotation.set(0, 0, 0);
        character.scale.setScalar(settledScale);
        shadowMaterial.opacity = 0.36;
        shadow.scale.set(1, 1, 1);
        haloMaterial.opacity = 0.12;
        cameraMotion.y = 0.1;
        cameraMotion.zOffset = 0;
        cameraMotion.focusY = -0.16;
        cameraMotion.parallax = 1;
        landed = true;
        onLanded();
        return;
      }

      const baseScale = settledScale;
      character.position.set(-0.18, 12.6, -1.7);
      character.rotation.set(-0.1, -0.32, -0.17);
      character.scale.setScalar(baseScale * 0.68);
      if (characterMaterial) characterMaterial.opacity = 0;
      if (rimMaterial) rimMaterial.opacity = 0;

      fallTimeline = gsap.timeline({
        defaults: { overwrite: "auto" },
        onComplete: () => {
          landed = true;
          onLanded();
        },
      });

      const timeScale = lowPower ? 0.82 : 1;
      const suspensionDuration = 0.68 * timeScale;
      const descentDuration = 1.02 * timeScale;
      const brakingDuration = 0.46 * timeScale;
      const impactAt =
        suspensionDuration + descentDuration + brakingDuration - 0.08;

      fallTimeline
        .to(
          characterMaterial,
          {
            opacity: 1,
            duration: 0.55 * timeScale,
            ease: "power1.out",
          },
          0,
        )
        .to(
          rimMaterial,
          {
            opacity: 0.1,
            duration: 0.75 * timeScale,
            ease: "power1.out",
          },
          0.08,
        )
        .to(
          character.position,
          {
            x: -0.1,
            y: 7.5,
            z: -1.05,
            duration: suspensionDuration,
            ease: "power1.in",
          },
          0,
        )
        .to(
          character.rotation,
          {
            x: -0.045,
            y: -0.2,
            z: -0.105,
            duration: suspensionDuration,
            ease: "sine.inOut",
          },
          0,
        )
        .to(
          character.scale,
          {
            x: baseScale * 0.79,
            y: baseScale * 0.79,
            z: baseScale * 0.79,
            duration: suspensionDuration,
            ease: "sine.inOut",
          },
          0,
        )
        .to(
          cameraMotion,
          {
            y: 0.28,
            zOffset: -0.12,
            focusY: 0.1,
            duration: suspensionDuration,
            ease: "sine.inOut",
          },
          0,
        )
        .to(
          character.position,
          {
            x: 0.035,
            y: 1.05,
            z: -0.08,
            duration: descentDuration,
            ease: "power2.in",
          },
          suspensionDuration,
        )
        .to(
          character.rotation,
          {
            x: 0.02,
            y: 0.075,
            z: 0.035,
            duration: descentDuration,
            ease: "power2.inOut",
          },
          "<",
        )
        .to(
          character.scale,
          {
            x: baseScale * 0.96,
            y: baseScale * 0.96,
            z: baseScale * 0.96,
            duration: descentDuration,
            ease: "power2.in",
          },
          "<",
        )
        .to(
          cameraMotion,
          {
            y: 0.12,
            zOffset: 0.14,
            focusY: -0.12,
            parallax: 0.7,
            duration: descentDuration,
            ease: "power2.inOut",
          },
          "<",
        )
        .to(character.position, {
          x: 0,
          y: -0.24,
          z: 0,
          duration: brakingDuration,
          ease: "power3.out",
        })
        .to(
          character.rotation,
          {
            x: 0.012,
            y: 0.018,
            z: 0.006,
            duration: brakingDuration,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          character.scale,
          {
            x: baseScale * 1.008,
            y: baseScale * 0.985,
            z: baseScale,
            duration: brakingDuration,
            ease: "power3.out",
          },
          "<",
        )
        .to(
          shadowMaterial,
          { opacity: 0.4, duration: 0.72, ease: "power2.out" },
          impactAt - 0.5,
        )
        .to(
          shadow.scale,
          { x: 1, y: 1, duration: 0.72, ease: "power3.out" },
          impactAt - 0.5,
        )
        .to(
          haloMaterial,
          { opacity: 0.14, duration: 0.9, ease: "sine.out" },
          impactAt - 0.22,
        )
        .to(
          burstMaterial,
          { opacity: 0.32, duration: 0.1, ease: "none" },
          impactAt,
        )
        .fromTo(
          burst.scale,
          { x: 0.72, y: 0.72, z: 0.72 },
          { x: 1.24, y: 1.24, z: 1.24, duration: 0.8, ease: "power2.out" },
          "<",
        )
        .to(burstMaterial, { opacity: 0, duration: 0.68 }, "<0.1")
        .to(
          character.position,
          { y: -0.13, duration: 0.52, ease: "expo.out" },
          impactAt + 0.08,
        )
        .to(
          character.scale,
          {
            x: baseScale,
            y: baseScale,
            z: baseScale,
            duration: 0.6,
            ease: "expo.out",
          },
          impactAt + 0.08,
        )
        .to(
          character.rotation,
          { x: 0, y: 0.012, z: 0, duration: 0.62, ease: "expo.out" },
          impactAt + 0.08,
        )
        .to(
          cameraMotion,
          {
            y: 0.1,
            zOffset: 0,
            focusY: -0.16,
            parallax: 1,
            duration: 0.85,
            ease: "power3.out",
          },
          impactAt + 0.02,
        );
    };

    const textureLoader = new TextureLoader();
    textureLoader.load(
      CHARACTER_TEXTURE,
      (texture) => {
        characterTexture = texture;
        texture.colorSpace = SRGBColorSpace;
        texture.minFilter = LinearFilter;
        texture.magFilter = LinearFilter;
        texture.anisotropy = Math.min(
          4,
          renderer.capabilities.getMaxAnisotropy(),
        );

        const aspect =
          texture.image instanceof HTMLImageElement
            ? texture.image.width / texture.image.height
            : 0.67;
        const characterHeight = aspect > 0.85 ? 4.55 : 5.75;

        rimMaterial = new MeshBasicMaterial({
          map: texture,
          transparent: true,
          opacity: 0.1,
          alphaTest: 0.02,
          depthWrite: false,
          toneMapped: false,
          color: 0x7ec8ff,
        });
        rimMesh = new Mesh(
          new PlaneGeometry(
            characterHeight * aspect * 1.04,
            characterHeight * 1.04,
          ),
          rimMaterial,
        );
        rimMesh.position.set(0.08, -0.04, -0.12);
        character.add(rimMesh);

        characterMaterial = new MeshBasicMaterial({
          map: texture,
          transparent: true,
          alphaTest: 0.02,
          depthWrite: true,
          toneMapped: false,
        });
        characterMesh = new Mesh(
          new PlaneGeometry(characterHeight * aspect, characterHeight),
          characterMaterial,
        );
        character.add(characterMesh);

        resize();
        onSceneReady();
        playLanding();
      },
      undefined,
      () => {
        onSceneReady();
        landed = true;
        onLanded();
      },
    );

    const onPointerMove = (event: PointerEvent) => {
      if (coarsePointer || reducedMotion) return;
      targetPointerX = (event.clientX / window.innerWidth - 0.5) * 0.34;
      targetPointerY = (event.clientY / window.innerHeight - 0.5) * 0.22;
    };

    const render = (now: number) => {
      const delta = Math.min((now - lastFrame) / 1000, 0.05);
      lastFrame = now;
      elapsed += delta;

      pointerX += (targetPointerX - pointerX) * 0.04;
      pointerY += (targetPointerY - pointerY) * 0.04;
      camera.position.x = pointerX * cameraMotion.parallax;
      camera.position.y =
        cameraMotion.y - pointerY * cameraMotion.parallax;
      camera.position.z = baseCameraZ + cameraMotion.zOffset;
      camera.lookAt(0, cameraMotion.focusY, 0);

      ambientParticles.rotation.y += delta * 0.02;
      ambientParticles.rotation.x = Math.sin(elapsed * 0.12) * 0.03;

      if (landed && !reducedMotion) {
        character.position.y = -0.13 + Math.sin(elapsed * 0.66) * 0.018;
        character.scale.y =
          settledScale * (1 + Math.sin(elapsed * 0.66) * 0.0014);
        character.rotation.y =
          0.012 + Math.sin(elapsed * 0.38) * 0.009;
        character.rotation.z = Math.sin(elapsed * 0.32) * 0.003;
        if (rimMesh) {
          rimMesh.position.x = 0.08 + Math.sin(elapsed * 0.48) * 0.008;
        }
        haloMaterial.opacity = 0.12 + Math.sin(elapsed * 0.32) * 0.012;
      }

      renderer.render(scene, camera);
      frame = requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    frame = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(frame);
      fallTimeline?.kill();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      characterTexture?.dispose();
      characterMaterial?.dispose();
      rimMaterial?.dispose();
      characterMesh?.geometry.dispose();
      rimMesh?.geometry.dispose();
      glowTexture?.dispose();
      halo.geometry.dispose();
      haloMaterial.dispose();
      shadow.geometry.dispose();
      shadowMaterial.dispose();
      ambientGeometry.dispose();
      ambientMaterial.dispose();
      burstGeometry.dispose();
      burstMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
      scene.clear();
    };
  }, [onLanded, onSceneReady]);

  return <div className="intro-character-scene" ref={mountRef} />;
};

export default CharacterScene;
