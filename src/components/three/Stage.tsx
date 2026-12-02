"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import * as THREE from "three";
import type { VerticalId } from "@/config/verticals";
import { SceneObject } from "./objects";
import { story } from "./story";

gsap.registerPlugin(ScrollTrigger);
const { damp, lerp } = THREE.MathUtils;

const particleColor: Record<VerticalId, string> = {
  dental: "#4f9aa1", cosmetic: "#b98c3d", physio: "#7fbcff", law: "#d6a86c", accounting: "#5c86bd",
};

const vertex = /* glsl */ `
  uniform float uTime; uniform float uPixel; attribute float aSeed; varying float vFade;
  void main() {
    vec3 p = position;
    p.x += sin(uTime * .12 + aSeed * 6.28) * .2;
    p.y += mod(uTime * (.025 + aSeed * .04) + aSeed * 7., 7.) - 3.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.);
    gl_PointSize = (2.6 + aSeed * 4.2) * uPixel * (6. / -mv.z);
    vFade = smoothstep(3.5, 2.2, abs(p.y)) * (.1 + aSeed * .28);
    gl_Position = projectionMatrix * mv;
  }`;
const fragment = /* glsl */ `
  uniform vec3 uColor; varying float vFade;
  void main() { float d = length(gl_PointCoord - .5); if (d > .5) discard; gl_FragColor = vec4(uColor, smoothstep(.5, .1, d) * vFade); }`;

function Particles({ id, count }: { id: VerticalId; count: number }) {
  const material = useRef<THREE.ShaderMaterial>(null);
  const dpr = useThree((s) => s.viewport.dpr);
  const { positions, seeds } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const seeds = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const s = (i * 0.61803398875) % 1;
      positions.set([Math.sin(i * 12.9898) * 5, Math.sin(i * 4.1414) * 0.5, Math.cos(i * 78.233) * 2.6 - 0.8], i * 3);
      seeds[i] = s;
    }
    return { positions, seeds };
  }, [count]);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPixel: { value: dpr }, uColor: { value: new THREE.Color(particleColor[id]) } }), [id, dpr]);
  useFrame(({ clock }) => { if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime; });
  return (
    <points frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} />
      </bufferGeometry>
      <shaderMaterial ref={material} vertexShader={vertex} fragmentShader={fragment} uniforms={uniforms} transparent depthWrite={false} />
    </points>
  );
}

function Rig({ id, detail, still }: { id: VerticalId; detail: number; still: boolean }) {
  const group = useRef<THREE.Group>(null);
  const spin = useRef(0);
  useFrame(({ camera, size }, dt) => {
    const g = group.current;
    if (!g) return;
    const wide = size.width >= 900;
    if (!still) spin.current += dt * 0.09 * (1 - story.reveal * 0.86);

    const halfWidth = Math.tan(THREE.MathUtils.degToRad(15)) * 8.6 * (size.width / size.height);
    const baseX = wide ? halfWidth * 0.56 : 0;
    const baseY = wide ? 0 : 1.08;
    const baseScale = wide ? 0.94 : 0.37;
    const targetX = baseX + (wide ? story.reveal * 0.12 : 0);
    const targetY = baseY + (wide ? 0 : story.flaw * 0.1);

    g.position.x = damp(g.position.x, targetX, 4, dt);
    g.position.y = damp(g.position.y, targetY, 4, dt);
    g.scale.setScalar(damp(g.scale.x, baseScale * (1 + story.dolly * 0.08), 4, dt));

    // During the problem scene the object turns to face the viewer, so the flaw is visible.
    const settled = Math.max(story.flaw, story.reveal);
    const scrollTurn = story.dolly * 0.9 * (1 - settled) + story.flaw * 0.15 * (1 - story.reveal);
    // Dental opens square to the camera so both roots read in the cross-section.
    const faceOn = id === "dental" ? 0.5 * story.reveal : 0;
    const pose = faceOn + story.focus * (id === "dental" ? 0.14 : Math.PI / 2.6) * story.reveal;
    const turn = scrollTurn + pose + spin.current * (1 - settled) + story.px * 0.16;
    g.rotation.y = damp(g.rotation.y, turn, 3.6, dt);
    g.rotation.x = damp(g.rotation.x, story.py * 0.1 + story.flaw * 0.34 * (1 - story.reveal), 3.6, dt);

    camera.position.z = damp(camera.position.z, lerp(8.6, 8, story.dolly) - story.flaw * 0.3 + story.reveal * 0.5, 3.2, dt);
    camera.position.x = damp(camera.position.x, story.px * 0.1, 3, dt);
    camera.position.y = damp(camera.position.y, -story.py * 0.08, 3, dt);
    camera.lookAt(0, 0, 0);
  });
  return <group ref={group}><SceneObject id={id} detail={detail} /></group>;
}

export default function Stage({ id }: { id: VerticalId }) {
  const shell = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const [failed, setFailed] = useState(false);
  const [env] = useState(() => {
    const small = window.innerWidth < 900;
    return {
      small,
      still: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
      detail: small ? 96 : 180,
      particles: small ? 40 : 110,
    };
  });

  useEffect(() => {
    Object.assign(story, { dolly: 0, flaw: 0, reveal: 0, focus: 0, exit: 0, px: 0, py: 0 });
    if (env.still) return;

    const onPointer = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      story.px = (e.clientX / window.innerWidth - 0.5) * 2;
      story.py = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    const scrub = (trigger: string, start: string, end: string, onUpdate: (p: number) => void) =>
      ScrollTrigger.create({ trigger, start, end, scrub: true, onUpdate: (s) => onUpdate(s.progress) });

    const triggers = [
      scrub("#hero", "top top", "bottom top", (p) => { story.dolly = p; }),
      scrub("#problem", "top 70%", "top top", (p) => { story.flaw = p; }),
      scrub("#solution", "top 85%", "top 15%", (p) => { story.reveal = p; }),
      scrub("#solution", "bottom bottom", "bottom top", (p) => {
        story.exit = p;
        if (shell.current) shell.current.style.opacity = String(1 - p);
      }),
      ScrollTrigger.create({ trigger: "#story", start: "top bottom", end: "bottom top", onToggle: (s) => setActive(s.isActive) }),
    ];
    ScrollTrigger.refresh();
    return () => {
      window.removeEventListener("pointermove", onPointer);
      triggers.forEach((t) => t.kill());
    };
  }, [env.still]);

  if (failed) return null;

  return (
    <div ref={shell} aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={env.small ? [1, 1.5] : [1, 1.8]}
        frameloop={env.still ? "demand" : active ? "always" : "never"}
        camera={{ fov: 30, position: [0, 0, 8.6] }}
        gl={{ antialias: !env.small, alpha: true, powerPreference: "high-performance" }}
        onCreated={({ gl }) => {
          gl.localClippingEnabled = true;
          gl.toneMapping = THREE.ACESFilmicToneMapping;
          gl.toneMappingExposure = 1.04;
          gl.domElement.addEventListener("webglcontextlost", () => setFailed(true));
        }}
        fallback={null}
      >
        <ambientLight intensity={0.28} />
        <directionalLight position={[4, 6, 5]} intensity={2.1} color="#fff6e8" />
        <directionalLight position={[-5, 1, -3]} intensity={1.1} color="#b9dcff" />
        <Environment resolution={128} frames={1}>
          <Lightformer form="rect" intensity={3.2} position={[0, 4, 3]} scale={[8, 3, 1]} />
          <Lightformer form="rect" intensity={1.6} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[5, 6, 1]} color="#dcefff" />
          <Lightformer form="rect" intensity={1.2} position={[5, -1, 1]} rotation-y={-Math.PI / 2} scale={[4, 6, 1]} color="#fff0d8" />
          <Lightformer form="ring" intensity={1.4} position={[0, -3, 4]} scale={3} />
        </Environment>
        <Rig id={id} detail={env.detail} still={env.still} />
        {!env.still && <Particles id={id} count={env.particles} />}
      </Canvas>
    </div>
  );
}
