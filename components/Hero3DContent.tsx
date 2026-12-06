'use client';

import { useEffect, useMemo, useRef, type ReactNode } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Environment, Float, Lightformer, RoundedBox, Trail } from '@react-three/drei';
import * as THREE from 'three';

/*
 * "Orbital engine": the portrait sits at the centre of a slowly turning system.
 * A network lattice sphere, three tilted metal orbits with satellites that leave
 * light trails, and a spiral galaxy of particles. Everything is real geometry
 * and light; nothing is a flat picture.
 */

const C = {
  deep: '#0B211E',
  cream: '#F5DDC5',
  copper: '#C0835A',
  copperLight: '#D9A27A',
  mint: '#7FC8B0',
  emerald: '#1F6B5C',
};

const INTRO_START = 2.1;
const ease = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
const progress = (t: number, delay: number, length: number) => ease((t - INTRO_START - delay) / length);

type V3 = [number, number, number];

// ------------------------------------------------------------------ galaxy ---

function Galaxy({ count, radius, instant }: { count: number; radius: number; instant: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const mat = useRef<THREE.PointsMaterial>(null);

  const geometry = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const inner = new THREE.Color(C.cream);
    const mid = new THREE.Color(C.copperLight);
    const outer = new THREE.Color(C.mint);
    const arms = 3;
    for (let i = 0; i < count; i++) {
      const r = radius * (0.38 + Math.pow(Math.random(), 0.8) * 0.62);
      const arm = ((i % arms) / arms) * Math.PI * 2;
      const twist = r * 0.55;
      // Scatter grows towards the rim, like a real spiral disc.
      const spread = (Math.random() - 0.5) * 0.6 * (r / radius);
      const a = arm + twist + spread * 2;
      pos[i * 3] = Math.cos(a) * r + (Math.random() - 0.5) * 0.25;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.18 * (1 - r / radius + 0.3);
      pos[i * 3 + 2] = Math.sin(a) * r + (Math.random() - 0.5) * 0.25;
      const k = r / radius;
      const c = k < 0.6 ? inner.clone().lerp(mid, k / 0.6) : mid.clone().lerp(outer, (k - 0.6) / 0.4);
      col[i * 3] = c.r;
      col[i * 3 + 1] = c.g;
      col[i * 3 + 2] = c.b;
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('color', new THREE.BufferAttribute(col, 3));
    return g;
  }, [count, radius]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.05;
    if (mat.current) mat.current.opacity = 0.85 * (instant ? 1 : progress(state.clock.getElapsedTime(), 0.4, 2));
  });

  return (
    <points ref={ref} geometry={geometry} rotation={[0.42, 0, 0.18]} frustumCulled={false}>
      <pointsMaterial
        ref={mat}
        vertexColors
        size={0.035}
        sizeAttenuation
        transparent
        opacity={0}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

// ---------------------------------------------------------------- lattice ---

/** A network sphere: wire lattice, glowing nodes and pulses travelling along arcs. */
function Lattice({ radius, instant }: { radius: number; instant: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pulses = useRef<Array<THREE.Mesh | null>>([]);

  const { wire, nodes, arcs } = useMemo(() => {
    const ico = new THREE.IcosahedronGeometry(radius, 2);
    const wire = new THREE.WireframeGeometry(ico);
    // Unique vertices become the network's nodes.
    const p = ico.getAttribute('position');
    const seen = new Map<string, THREE.Vector3>();
    for (let i = 0; i < p.count; i++) {
      const v = new THREE.Vector3().fromBufferAttribute(p, i);
      seen.set(`${v.x.toFixed(3)},${v.y.toFixed(3)},${v.z.toFixed(3)}`, v);
    }
    const nodes = Array.from(seen.values());
    ico.dispose();
    // Great-circle arcs between a few far-apart nodes, lifted off the surface.
    const arcs: THREE.CatmullRomCurve3[] = [];
    for (let i = 0; i < 7; i++) {
      const a = nodes[(i * 13) % nodes.length];
      const b = nodes[(i * 29 + 7) % nodes.length];
      const pts: THREE.Vector3[] = [];
      for (let s = 0; s <= 24; s++) {
        const v = a.clone().lerp(b, s / 24).normalize();
        pts.push(v.multiplyScalar(radius * (1 + Math.sin((s / 24) * Math.PI) * 0.28)));
      }
      arcs.push(new THREE.CatmullRomCurve3(pts));
    }
    return { wire, nodes, arcs };
  }, [radius]);

  const arcGeos = useMemo(() => arcs.map((c) => new THREE.TubeGeometry(c, 48, 0.008, 6, false)), [arcs]);
  useEffect(
    () => () => {
      wire.dispose();
      arcGeos.forEach((g) => g.dispose());
    },
    [wire, arcGeos],
  );

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (group.current) {
      group.current.rotation.y += delta * 0.12;
      group.current.rotation.x = Math.sin(t * 0.15) * 0.15;
      const p = instant ? 1 : progress(t, 0, 1.6);
      group.current.scale.setScalar(0.4 + 0.6 * p);
    }
    pulses.current.forEach((m, i) => {
      if (!m) return;
      const u = (t * 0.22 + i * 0.37) % 1;
      m.position.copy(arcs[i].getPointAt(u));
    });
  });

  return (
    <group ref={group}>
      <lineSegments geometry={wire}>
        <lineBasicMaterial color={C.cream} transparent opacity={0.14} depthWrite={false} />
      </lineSegments>
      {nodes.map((v, i) => (
        <mesh key={i} position={v}>
          <sphereGeometry args={[i % 5 === 0 ? 0.045 : 0.025, 10, 10]} />
          <meshBasicMaterial color={i % 5 === 0 ? C.copperLight : C.cream} toneMapped={false} />
        </mesh>
      ))}
      {arcGeos.map((g, i) => (
        <mesh key={`arc-${i}`} geometry={g}>
          <meshBasicMaterial color={C.copper} transparent opacity={0.45} toneMapped={false} />
        </mesh>
      ))}
      {arcs.map((_, i) => (
        <mesh
          key={`pulse-${i}`}
          ref={(m) => {
            pulses.current[i] = m;
          }}
        >
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshBasicMaterial color={C.cream} toneMapped={false} />
        </mesh>
      ))}
    </group>
  );
}

// ----------------------------------------------------------------- orbits ---

type Satellite = { kind: 'cube' | 'octa' | 'knot' | 'glass'; speed: number; phase: number; trail: string };

function SatelliteBody({ kind }: { kind: Satellite['kind'] }) {
  switch (kind) {
    case 'cube':
      return (
        <RoundedBox args={[0.22, 0.22, 0.22]} radius={0.04} smoothness={3}>
          <meshStandardMaterial color={C.copper} metalness={1} roughness={0.22} />
        </RoundedBox>
      );
    case 'octa':
      return (
        <mesh>
          <octahedronGeometry args={[0.16, 0]} />
          <meshStandardMaterial color={C.cream} metalness={0.9} roughness={0.2} flatShading />
        </mesh>
      );
    case 'knot':
      return (
        <mesh>
          <torusKnotGeometry args={[0.1, 0.032, 96, 12]} />
          <meshStandardMaterial color={C.copperLight} metalness={1} roughness={0.18} />
        </mesh>
      );
    default:
      return (
        <mesh>
          <sphereGeometry args={[0.13, 32, 32]} />
          <meshPhysicalMaterial color='#DFF3EA' transmission={1} thickness={0.3} roughness={0.08} ior={1.5} clearcoat={1} />
        </mesh>
      );
  }
}

function Orbit({
  radius,
  tilt,
  spin,
  satellites,
  delay,
  instant,
  trails,
}: {
  radius: number;
  tilt: V3;
  spin: number;
  satellites: Satellite[];
  delay: number;
  instant: boolean;
  trails: boolean;
}) {
  const plane = useRef<THREE.Group>(null);
  const bodies = useRef<Array<THREE.Group | null>>([]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const p = instant ? 1 : progress(t, delay, 1.4);
    if (plane.current) {
      plane.current.scale.setScalar(Math.max(p, 0.001));
      plane.current.rotation.y += delta * spin;
    }
    satellites.forEach((s, i) => {
      const b = bodies.current[i];
      if (!b) return;
      const a = s.phase + t * s.speed;
      b.position.set(Math.cos(a) * radius, 0, Math.sin(a) * radius);
      b.rotation.x += delta * 0.8;
      b.rotation.y += delta * 1.1;
    });
  });

  return (
    <group rotation={tilt}>
      <group ref={plane}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[radius, 0.012, 12, 220]} />
          <meshStandardMaterial color={C.copperLight} metalness={1} roughness={0.25} transparent opacity={0.75} />
        </mesh>
        {satellites.map((s, i) => {
          const body = (
            <group
              ref={(g) => {
                bodies.current[i] = g;
              }}
            >
              <SatelliteBody kind={s.kind} />
            </group>
          );
          return trails ? (
            <Trail key={i} width={0.9} length={5} color={s.trail} attenuation={(w) => w * w} decay={1.2}>
              {body}
            </Trail>
          ) : (
            <group key={i}>{body}</group>
          );
        })}
      </group>
    </group>
  );
}

// ----------------------------------------------------------------- camera ---

/** Subtle pointer parallax on the camera only, plus the entrance dolly and scroll pull-back. */
function CameraRig({ reduceMotion, look }: { reduceMotion: boolean; look: V3 }) {
  const { camera } = useThree();
  const pointer = useRef({ x: 0, y: 0 });
  const target = useMemo(() => new THREE.Vector3(...look), [look]);

  useEffect(() => {
    if (reduceMotion) return;
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => window.removeEventListener('pointermove', onMove);
  }, [reduceMotion]);

  useFrame((state, delta) => {
    const intro = reduceMotion ? 1 : progress(state.clock.getElapsedTime(), -0.3, 2.4);
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    const k = reduceMotion ? 1 : 1 - Math.exp(-delta * 2.5);
    const tx = pointer.current.x * 0.6;
    const ty = pointer.current.y * 0.35 - scroll * 0.8;
    const tz = 9 + (1 - intro) * 4 + scroll * 1.5;
    camera.position.x += (tx - camera.position.x) * k;
    camera.position.y += (ty - camera.position.y) * k;
    camera.position.z += (tz - camera.position.z) * k;
    camera.lookAt(target);
  });
  return null;
}

/** Turns the whole system with scroll so it responds to the page as you leave the hero. */
function ScrollSpin({ children, position, scale }: { children: ReactNode; position: V3; scale: number }) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    if (!ref.current) return;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.2);
    ref.current.rotation.z = -scroll * 0.6;
    ref.current.rotation.x = scroll * 0.3;
  });
  return (
    <group ref={ref} position={position} scale={scale}>
      {children}
    </group>
  );
}

function Scene({ compact, reduceMotion }: { compact: boolean; reduceMotion: boolean }) {
  const instant = reduceMotion;
  // Desktop: centred on the portrait so the orbits wrap around its frame.
  // Mobile: higher and smaller, behind the headline (the overlay keeps text readable).
  const centre: V3 = compact ? [0, 1.6, -3] : [2.45, -0.05, -1.2];
  const scale = compact ? 0.72 : 1;

  return (
    <>
      <fog attach='fog' args={[C.deep, 9, 22]} />
      <ambientLight intensity={0.3} />
      <directionalLight position={[5, 6, 5]} intensity={2} color='#FFE9D2' />
      <pointLight position={[-4, 2, 3]} intensity={16} color={C.emerald} distance={18} />
      <pointLight position={[6, -2, 2]} intensity={14} color={C.copper} distance={16} />

      {/* Reflections come from local light panels, so nothing is downloaded. */}
      <Environment resolution={256} frames={1}>
        <Lightformer form='rect' intensity={2.5} color={C.cream} position={[0, 5, -6]} scale={[14, 3, 1]} />
        <Lightformer form='rect' intensity={1.4} color='#2E8C76' position={[-7, 0, 2]} rotation-y={Math.PI / 2} scale={[8, 4, 1]} />
        <Lightformer form='ring' intensity={2} color={C.copper} position={[6, 2, 3]} scale={2.5} />
      </Environment>

      <CameraRig reduceMotion={reduceMotion} look={compact ? [0, 0.6, -3] : [0.6, 0, -2]} />

      <ScrollSpin position={centre} scale={scale}>
        <Float speed={1} rotationIntensity={0.15} floatIntensity={0.25}>
          <Lattice radius={2.15} instant={instant} />
          <Orbit
            radius={2.85}
            tilt={[0.35, 0, 0.5]}
            spin={0.05}
            delay={0.3}
            instant={instant}
            trails={!compact}
            satellites={[
              { kind: 'cube', speed: 0.55, phase: 0, trail: C.copperLight },
              { kind: 'glass', speed: 0.55, phase: Math.PI, trail: C.cream },
            ]}
          />
          <Orbit
            radius={3.35}
            tilt={[-0.55, 0.3, -0.35]}
            spin={-0.04}
            delay={0.5}
            instant={instant}
            trails={!compact}
            satellites={[{ kind: 'octa', speed: -0.4, phase: 1.2, trail: C.cream }]}
          />
          <Orbit
            radius={3.85}
            tilt={[1.15, -0.2, 0.15]}
            spin={0.03}
            delay={0.7}
            instant={instant}
            trails={!compact}
            satellites={[
              { kind: 'knot', speed: 0.3, phase: 2.4, trail: C.copper },
              { kind: 'cube', speed: 0.3, phase: 5.1, trail: C.mint },
            ]}
          />
        </Float>
        <Galaxy count={compact ? 1800 : 5200} radius={6.2} instant={instant} />
      </ScrollSpin>
    </>
  );
}

export default function Hero3DContent({
  active,
  reduceMotion,
  compact,
}: {
  active: boolean;
  reduceMotion: boolean;
  compact: boolean;
}) {
  return (
    <Canvas
      dpr={compact ? [1, 1.25] : [1, 1.6]}
      camera={{ position: [0, 0, 13], fov: 40, near: 0.1, far: 60 }}
      // Rendering stops when the hero is off screen; reduced motion renders a still frame.
      frameloop={!active ? 'never' : reduceMotion ? 'demand' : 'always'}
      // Transparent canvas: the static backdrop behind it shows through until the scene assembles.
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      {/* Keyed so a breakpoint change rebuilds the scene instead of resizing buffers in place. */}
      <Scene key={compact ? 'm' : 'd'} compact={compact} reduceMotion={reduceMotion} />
    </Canvas>
  );
}
