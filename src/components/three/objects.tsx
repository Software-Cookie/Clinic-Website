"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import type { VerticalId } from "@/config/verticals";
import { story } from "./story";

const { damp, lerp, smoothstep } = THREE.MathUtils;

/* ---------- Dental: a molar with enamel, dentine and pulp ---------- */
/* Inner layers shrink around each root's own axis, so they stay inside the roots. */
function toothGeometry(detail: number, inset = 1, yScale = 1) {
  const g = new THREE.SphereGeometry(1, detail, detail);
  g.deleteAttribute("uv");
  g.deleteAttribute("normal");
  const merged = mergeVertices(g, 1e-4);
  const pos = merged.attributes.position;
  const v = new THREE.Vector3();

  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i).normalize();
    const ring = Math.hypot(v.x, v.z) || 1e-4;
    const cx = v.x / ring;
    const cz = v.z / ring;
    const angle = Math.atan2(v.z, v.x);
    let x: number, y: number, z: number;

    if (v.y >= 0) {
      const a = v.y;
      const r = 0.98 * Math.pow(Math.max(0, 1 - Math.pow(a, 3.1)), 0.52);
      const edge = r / 0.98;
      const cusps = 0.17 * Math.cos(4 * angle + Math.PI / 4) * Math.sin(Math.PI * Math.min(edge, 1)) * a;
      const fissure = 0.26 * Math.exp(-Math.pow(r / 0.3, 2));
      const lobes = 1 + 0.045 * Math.cos(4 * angle + Math.PI / 4) * (1 - a);
      x = cx * r * lobes * 1.06 * inset;
      z = cz * r * lobes * 0.94 * inset;
      y = 0.12 + 0.92 * a + cusps - fissure;
    } else {
      const t = -v.y;
      const waist = 1 - 0.24 * smoothstep(t, 0, 0.3);
      const taper = Math.pow(1 - t, 0.62);
      const split = smoothstep(t, 0.14, 0.62);
      const radius = lerp(0.98 * waist, 0.44 * taper + 0.012, split) * inset;
      // tanh keeps the two roots joined by a continuous surface, which forms the arch between them.
      const center = Math.tanh(cx * 6) * (0.5 + 0.08 * t) * split;
      const h = 0.12 - 2.05 * t;
      const arch = smoothstep(Math.abs(cx), 0.02, 0.42);
      const lobes = 1 + 0.045 * Math.cos(4 * angle + Math.PI / 4);
      x = center + cx * radius * lerp(1.06 * lobes, 1, split);
      z = cz * radius * lerp(0.94 * lobes, 0.84, split);
      y = lerp(h, lerp(Math.max(h, -0.62), h, arch), split);
    }
    pos.setXYZ(i, x, (y + 0.42) * yScale, z);
  }
  merged.computeVertexNormals();
  return merged;
}

function Tooth({ detail }: { detail: number }) {
  const geometry = useMemo(() => toothGeometry(detail), [detail]);
  const dentine = useMemo(() => toothGeometry(detail, 0.8, 0.9), [detail]);
  const pulp = useMemo(() => toothGeometry(Math.round(detail / 2), 0.38, 0.74), [detail]);
  const inner = useRef<THREE.Group>(null);
  const enamelPlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 3), []);
  const dentinePlane = useMemo(() => new THREE.Plane(new THREE.Vector3(0, 0, -1), 3), []);
  const flaw = useRef<THREE.Mesh>(null);
  const flawMat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(() => {
    const open = story.reveal * (1 - smoothstep(story.exit, 0.4, 1));
    enamelPlane.constant = lerp(1.5, 0.18, open);
    dentinePlane.constant = lerp(1.5, 0.02, open);
    if (inner.current) inner.current.visible = open > 0.01;
    if (flaw.current && flawMat.current) {
      const visible = story.flaw * (1 - smoothstep(story.reveal, 0.05, 0.5));
      const s = Math.max(0.001, visible);
      flaw.current.scale.set(0.11 * s, 0.035 * s, 0.09 * s);
      flawMat.current.opacity = visible;
    }
  });

  return (
    <group rotation={[0.18, -0.5, 0.06]} scale={1.02}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color="#fbf7ee" roughness={0.2} clearcoat={1} clearcoatRoughness={0.12} sheen={0.5} sheenColor="#dcecf2" side={THREE.DoubleSide} clippingPlanes={[enamelPlane]} />
      </mesh>
      <group ref={inner} visible={false}>
        <mesh geometry={dentine} position={[0, 0.04, 0]}>
          <meshPhysicalMaterial color="#efd9ac" roughness={0.46} clearcoat={0.3} side={THREE.DoubleSide} clippingPlanes={[dentinePlane]} />
        </mesh>
        <mesh geometry={pulp} position={[0, 0.16, -0.04]}>
          <meshStandardMaterial color="#c9605e" roughness={0.38} emissive="#7d2830" emissiveIntensity={0.4} />
        </mesh>
      </group>
      <mesh ref={flaw} position={[0.25, 1.25, 0.68]} rotation={[0.95, 0, -0.2]}>
        <sphereGeometry args={[1, 24, 16]} />
        <meshStandardMaterial ref={flawMat} color="#4a3524" roughness={0.75} transparent opacity={0} />
      </mesh>
    </group>
  );
}

/* ---------- Cosmetic: glass serum bottle and droplets ---------- */
function Serum() {
  const cap = useRef<THREE.Group>(null);
  const drops = useRef<THREE.Group>(null);
  const body = useMemo(() => {
    const p = [[0, -1.3], [0.68, -1.3], [0.76, -1.18], [0.76, 0.42], [0.62, 0.66], [0.25, 0.8], [0.23, 1.02], [0, 1.02]].map(([x, y]) => new THREE.Vector2(x, y));
    return new THREE.LatheGeometry(new THREE.SplineCurve(p).getPoints(72), 64);
  }, []);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    if (cap.current) cap.current.position.y = damp(cap.current.position.y, 1.28 + story.reveal * 0.72, 5, dt);
    drops.current?.children.forEach((d, i) => {
      const a = i * 1.26 + t * 0.14;
      const r = lerp(1.18, 1.02 - i * 0.03, story.reveal);
      d.position.set(Math.cos(a) * r, 0.65 + Math.sin(t * 0.5 + i) * 0.12 + (i - 2) * 0.32, Math.sin(a) * r);
      d.scale.setScalar(0.07 + (i % 3) * 0.035);
    });
  });

  return (
    <group position={[0, -0.05, 0]}>
      <mesh geometry={body}>
        <meshPhysicalMaterial color="#e9c994" transparent opacity={0.48} roughness={0.06} metalness={0.05} clearcoat={1} side={THREE.DoubleSide} depthWrite={false} />
      </mesh>
      <mesh position={[0, -0.42, 0]}>
        <cylinderGeometry args={[0.66, 0.66, 1.62, 56]} />
        <meshPhysicalMaterial color="#c48d3f" transparent opacity={0.62} roughness={0.16} clearcoat={1} />
      </mesh>
      <group ref={cap} position={[0, 1.28, 0]}>
        <mesh>
          <cylinderGeometry args={[0.29, 0.29, 0.5, 48]} />
          <meshStandardMaterial color="#c7a15a" metalness={1} roughness={0.2} />
        </mesh>
      </group>
      <group ref={drops}>
        {Array.from({ length: 5 }, (_, i) => (
          <mesh key={i}>
            <sphereGeometry args={[1, 28, 20]} />
            <meshPhysicalMaterial color="#fff2d8" roughness={0.03} metalness={0.1} clearcoat={1} transparent opacity={0.82} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

/* ---------- Physio: a knee joint that regains its bend ---------- */
function Knee() {
  const lower = useRef<THREE.Group>(null);
  const glow = useRef<THREE.MeshStandardMaterial>(null);
  useFrame(({ clock }, dt) => {
    const flex = story.reveal * (0.62 + Math.sin(clock.elapsedTime * 0.8) * 0.3);
    if (lower.current) lower.current.rotation.z = damp(lower.current.rotation.z, -0.08 + story.flaw * 0.05 - flex, 5, dt);
    if (glow.current) {
      glow.current.emissive.set(story.reveal > 0.5 ? "#55d38e" : "#ff6b5e");
      glow.current.emissiveIntensity = Math.max(story.flaw * (1 - story.reveal), story.reveal) * 1.1;
    }
  });
  const { femur, tibia, fibula } = useMemo(() => {
    const lathe = (pts: number[][]) =>
      new THREE.LatheGeometry(new THREE.SplineCurve(pts.map(([x, y]) => new THREE.Vector2(x, y))).getPoints(90), 56);
    return {
      femur: lathe([[0, 1.92], [0.13, 1.9], [0.17, 1.75], [0.15, 1.2], [0.145, 0.8], [0.19, 0.52], [0.34, 0.32], [0.43, 0.16], [0.36, 0.06], [0, 0.03]]),
      tibia: lathe([[0, 0], [0.4, -0.015], [0.47, -0.07], [0.37, -0.22], [0.2, -0.46], [0.145, -0.85], [0.125, -1.4], [0.15, -1.68], [0.19, -1.78], [0.1, -1.84], [0, -1.85]]),
      fibula: lathe([[0, -0.2], [0.06, -0.23], [0.042, -0.45], [0.036, -1.2], [0.05, -1.7], [0.065, -1.8], [0, -1.86]]),
    };
  }, []);
  const bone = <meshPhysicalMaterial color="#f1eee2" roughness={0.5} clearcoat={0.35} clearcoatRoughness={0.4} sheen={0.4} sheenColor="#ffe9c9" />;
  return (
    <group rotation={[0.08, -0.5, 0.04]} scale={0.86}>
      <mesh geometry={femur}>{bone}</mesh>
      <mesh position={[-0.21, 0.13, 0.03]} scale={[0.25, 0.2, 0.34]}><sphereGeometry args={[1, 40, 30]} />{bone}</mesh>
      <mesh position={[0.21, 0.13, 0.03]} scale={[0.25, 0.2, 0.34]}><sphereGeometry args={[1, 40, 30]} />{bone}</mesh>
      <mesh position={[0, 0.27, 0.36]} scale={[0.17, 0.21, 0.08]}><sphereGeometry args={[1, 32, 24]} />{bone}</mesh>
      <mesh position={[0, -0.045, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.86, 0.55]}>
        <torusGeometry args={[0.28, 0.095, 20, 64]} />
        <meshStandardMaterial ref={glow} color="#4d9bff" roughness={0.28} emissive="#ff6b5e" emissiveIntensity={0} />
      </mesh>
      <group ref={lower} position={[0, -0.12, 0]}>
        <mesh geometry={tibia}>{bone}</mesh>
        <mesh geometry={fibula} position={[0.31, 0, -0.1]}>{bone}</mesh>
      </group>
    </group>
  );
}

/* ---------- Law: a bronze scale that settles into balance ---------- */
function Scale() {
  const beam = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  useFrame(({ clock }, dt) => {
    const sway = Math.sin(clock.elapsedTime * 0.7) * 0.012;
    const target = story.flaw * (1 - story.reveal) * 0.3 + sway * (1 - story.reveal * 0.7);
    if (!beam.current) return;
    beam.current.rotation.z = damp(beam.current.rotation.z, target, 3.2, dt);
    const r = beam.current.rotation.z;
    if (left.current) { left.current.position.y = Math.sin(-r) * 1.42; left.current.rotation.z = -r; }
    if (right.current) { right.current.position.y = Math.sin(r) * 1.42; right.current.rotation.z = -r; }
  });
  const bronze = <meshStandardMaterial color="#c08d4e" metalness={1} roughness={0.24} />;
  const Pan = ({ x, g }: { x: number; g: React.RefObject<THREE.Group | null> }) => (
    <group position={[x, 0.82, 0]}>
      <group ref={g}>
        {[0, 2.09, 4.19].map((a) => (
          <mesh key={a} position={[Math.cos(a) * 0.23, -0.42, Math.sin(a) * 0.23]} rotation={[Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5]}>
            <cylinderGeometry args={[0.006, 0.006, 0.96, 6]} />{bronze}
          </mesh>
        ))}
        <mesh position={[0, -0.92, 0]} scale={[1, 0.28, 1]}>
          <sphereGeometry args={[0.52, 44, 20, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2]} />
          <meshStandardMaterial color="#c08d4e" metalness={1} roughness={0.24} side={THREE.DoubleSide} />
        </mesh>
      </group>
    </group>
  );
  return (
    <group rotation={[0.04, -0.34, 0]} position={[0, -0.02, 0]} scale={0.82}>
      <mesh position={[0, -1.45, 0]}><cylinderGeometry args={[0.66, 0.78, 0.12, 64]} />{bronze}</mesh>
      <mesh position={[0, -1.32, 0]}><cylinderGeometry args={[0.32, 0.46, 0.16, 56]} />{bronze}</mesh>
      <mesh position={[0, -0.28, 0]}><cylinderGeometry args={[0.045, 0.075, 2.05, 28]} />{bronze}</mesh>
      <mesh position={[0, 0.83, 0]}><sphereGeometry args={[0.105, 28, 22]} />{bronze}</mesh>
      <group ref={beam} position={[0, 0.82, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.022, 0.022, 2.92, 16]} />{bronze}</mesh>
        {[-1.46, 1.46].map((x) => <mesh key={x} position={[x, 0, 0]}><sphereGeometry args={[0.052, 18, 14]} />{bronze}</mesh>)}
      </group>
      <Pan x={-1.42} g={left} />
      <Pan x={1.42} g={right} />
    </group>
  );
}

/* ---------- Accounting: abstract glass columns (no real data implied) ---------- */
function Ledger() {
  const group = useRef<THREE.Group>(null);
  const cells = useMemo(() => Array.from({ length: 16 }, (_, i) => ({
    x: (i % 4) - 1.5,
    z: Math.floor(i / 4) - 1.5,
    wild: 0.35 + Math.abs(Math.sin(i * 7.31)) * 1.9,
    tidy: 0.45 + ((i % 4) + Math.floor(i / 4)) * 0.27,
  })), []);
  useFrame((_, dt) => {
    group.current?.children.forEach((m, i) => {
      const c = cells[i];
      const h = lerp(lerp(0.5, c.wild, story.flaw), c.tidy, story.reveal);
      m.scale.y = damp(m.scale.y, h, 5, dt);
      m.position.y = m.scale.y / 2 - 1.05;
    });
  });
  return (
    <group ref={group} rotation={[0.42, -0.72, 0]} position={[0, 0.3, 0]} scale={0.86}>
      {cells.map((c, i) => (
        <mesh key={i} position={[c.x * 0.74, 0, c.z * 0.74]}>
          <boxGeometry args={[0.56, 1, 0.56]} />
          <meshPhysicalMaterial color={i % 3 === 0 ? "#3f73b8" : "#c4d0e0"} metalness={0.28} roughness={0.14} clearcoat={1} transparent opacity={0.8} />
        </mesh>
      ))}
    </group>
  );
}

export function SceneObject({ id, detail }: { id: VerticalId; detail: number }) {
  if (id === "dental") return <Tooth detail={detail} />;
  if (id === "cosmetic") return <Serum />;
  if (id === "physio") return <Knee />;
  if (id === "law") return <Scale />;
  return <Ledger />;
}
