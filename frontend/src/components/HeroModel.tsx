"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

const MODEL_PATH = "/3dmodel/Meshy_AI_Chatbot_Conversations_0925062731_texture.glb";

export default function HeroModel() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [progress, setProgress] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let animationFrameId: number | null = null;
    let isDisposed = false;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 4.35);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // 3-Point Studio Lighting + Electric Blue Rim Accent
    const hemiLight = new THREE.HemisphereLight(0xf4f6f8, 0x0b0f17, 1.35);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(3.5, 5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x93c5fd, 1.0);
    fillLight.position.set(-4, 2, 3);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0x356df3, 2.4);
    rimLight.position.set(0, 3, -5);
    scene.add(rimLight);

    // Interactive Controls (rotate only, never hijack page scroll)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.autoRotate = true;
    controls.autoRotateSpeed = 1.4;
    controls.minPolarAngle = Math.PI * 0.28;
    controls.maxPolarAngle = Math.PI * 0.68;

    const modelGroup = new THREE.Group();
    scene.add(modelGroup);

    const loader = new GLTFLoader();
    loader.load(
      MODEL_PATH,
      (gltf) => {
        if (isDisposed) return;

        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = box.getSize(new THREE.Vector3());
        const center = box.getCenter(new THREE.Vector3());

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const scale = 2.05 / maxDim;
        root.scale.setScalar(scale);

        // Center model cleanly around (0, 0, 0)
        root.position.set(-center.x * scale, -center.y * scale, -center.z * scale);

        modelGroup.add(root);
        setProgress(100);
        setLoaded(true);
      },
      (xhr) => {
        if (isDisposed) return;
        // Fallback byte estimate (~5.72 MB) when Content-Length header is absent
        const total = xhr.total > 0 ? xhr.total : 6000000;
        if (xhr.loaded > 0) {
          const pct = Math.min(99, Math.round((xhr.loaded / total) * 100));
          setProgress((prev) => (pct > prev ? pct : prev));
        }
      },
      () => {
        if (!isDisposed) {
          setHasError(true);
        }
      }
    );

    const clock = new THREE.Clock();
    const animate = () => {
      if (isDisposed) return;
      animationFrameId = window.requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      modelGroup.position.y = Math.sin(elapsed * 1.4) * 0.05 + 0.05;

      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container || isDisposed) return;
      const nextW = container.clientWidth || 360;
      const nextH = container.clientHeight || 420;
      camera.aspect = nextW / nextH;
      camera.updateProjectionMatrix();
      renderer.setSize(nextW, nextH);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      isDisposed = true;
      if (animationFrameId !== null) window.cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      controls.dispose();

      scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry?.dispose();
          const materials = Array.isArray(obj.material) ? obj.material : [obj.material];
          materials.forEach((mat) => mat?.dispose());
        }
      });

      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full max-w-md mx-auto h-[300px] sm:h-[360px] lg:h-[440px] flex items-center justify-center">
      {/* Subtle Ambient Blue Halo behind 3D Model */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full bg-[#356df3]/15 blur-3xl"
      />

      {/* Interactive WebGL Canvas */}
      <div
        ref={containerRef}
        className={`relative z-10 w-full h-full cursor-grab active:cursor-grabbing transition-opacity duration-500 ease-out ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Interactive 3D AI Model"
      />

      {/* Silhouette Progress Loader */}
      {!hasError && (
        <div
          aria-hidden={loaded}
          className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center transition-opacity duration-500 ease-out ${
            loaded ? "opacity-0" : "opacity-100"
          }`}
        >
          <div className="h-[82%] aspect-[204/228] flex items-center justify-center">
            <svg viewBox="18 8 204 228" className="w-full h-full overflow-visible" fill="none">
              <defs>
                <g id="heroBotSilhouette">
                  {/* Left Chat Bubble */}
                  <rect x="26" y="24" width="54" height="36" rx="14" />
                  <path d="M 48 58 L 58 68 L 62 56 Z" />
                  {/* Right Chat Bubble */}
                  <rect x="148" y="14" width="66" height="44" rx="16" />
                  <path d="M 162 56 L 154 68 L 172 56 Z" />
                  {/* Robot Head */}
                  <rect x="74" y="82" width="92" height="72" rx="34" />
                  {/* Ear Pods */}
                  <rect x="64" y="106" width="12" height="24" rx="6" />
                  <rect x="164" y="106" width="12" height="24" rx="6" />
                  {/* Floating Tapered Torso */}
                  <path d="M 88 164 C 88 158, 152 158, 152 164 C 152 198, 134 226, 120 228 C 106 226, 88 198, 88 164 Z" />
                </g>

                <clipPath id="heroBotFillClip">
                  <rect
                    x="0"
                    y={232 - ((232 - 12) * progress) / 100}
                    width="240"
                    height={((232 - 12) * progress) / 100 + 12}
                  />
                </clipPath>

                <linearGradient id="heroBotFillGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.92" />
                  <stop offset="55%" stopColor="#356df3" stopOpacity="0.85" />
                  <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.92" />
                </linearGradient>
              </defs>

              {/* Dim Base Silhouette */}
              <use
                href="#heroBotSilhouette"
                fill="#111827"
                fillOpacity="0.65"
                stroke="#356df3"
                strokeOpacity="0.3"
                strokeWidth="1.6"
              />

              {/* Rising Blue Progress Fill */}
              <g clipPath="url(#heroBotFillClip)">
                <use
                  href="#heroBotSilhouette"
                  fill="url(#heroBotFillGrad)"
                  stroke="#93c5fd"
                  strokeOpacity="0.85"
                  strokeWidth="1.6"
                />
                <rect x="88" y="96" width="64" height="44" rx="18" fill="#060d1f" fillOpacity="0.72" />
                <circle cx="107" cy="116" r="4.5" fill="#93c5fd" />
                <circle cx="133" cy="116" r="4.5" fill="#93c5fd" />
                <path
                  d="M 113 127 Q 120 133 127 127"
                  stroke="#93c5fd"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="43" cy="42" r="2.2" fill="#e0f2fe" />
                <circle cx="53" cy="42" r="2.2" fill="#e0f2fe" />
                <circle cx="63" cy="42" r="2.2" fill="#e0f2fe" />
                <circle cx="169" cy="36" r="2.6" fill="#e0f2fe" />
                <circle cx="181" cy="36" r="2.6" fill="#e0f2fe" />
                <circle cx="193" cy="36" r="2.6" fill="#e0f2fe" />
              </g>
            </svg>
          </div>

          <div className="mt-1 flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-[#0b1220]/80 backdrop-blur-sm text-xs font-mono tabular-nums text-[#F4F6F8]/85">
            <span className="h-1.5 w-1.5 rounded-full bg-[#356df3] animate-pulse" />
            <span>Loading 3D Model ({progress}%)</span>
          </div>
        </div>
      )}

      {/* 3D Orbital Rotation Ring + Drag Hint */}
      {loaded && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-1 left-1/2 -translate-x-1/2 z-20 w-[310px] sm:w-[370px] h-[88px] flex items-center justify-center"
        >
          <svg
            viewBox="0 0 380 100"
            className="w-full h-full overflow-visible"
            fill="none"
          >
            <defs>
              <linearGradient id="orbitRingGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.06" />
                <stop offset="55%" stopColor="#94a3b8" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="orbitFrontArc" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.25" />
                <stop offset="45%" stopColor="#e2e8f0" stopOpacity="0.75" />
                <stop offset="100%" stopColor="#94a3b8" stopOpacity="0.35" />
              </linearGradient>
            </defs>

            {/* Larger perspective ellipse fading smoothly at the back */}
            <ellipse
              cx="190"
              cy="44"
              rx="168"
              ry="30"
              stroke="url(#orbitRingGrad)"
              strokeWidth="1.25"
            />

            {/* Left-to-center directional orbital arc with arrowhead */}
            <path
              d="M 24 50 A 168 30 0 0 0 171 73.5"
              stroke="url(#orbitFrontArc)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M 165.5 69.2 L 172.5 73.6 L 165.5 77.6"
              stroke="#e2e8f0"
              strokeOpacity="0.88"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {/* Glowing 4-point star node at bottom center */}
            <g transform="translate(190 74)">
              <circle r="7.5" fill="#60a5fa" fillOpacity="0.25" />
              <path
                d="M 0 -5.5 L 1.4 -1.4 L 5.5 0 L 1.4 1.4 L 0 5.5 L -1.4 1.4 L -5.5 0 L -1.4 -1.4 Z"
                fill="#f8fafc"
              />
            </g>
          </svg>
        </div>
      )}
    </div>
  );
}
