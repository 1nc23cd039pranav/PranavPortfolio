"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function fibonacciSphere(count: number, radius: number) {
  const points: THREE.Vector3[] = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i += 1) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(Math.max(0, 1 - y * y));
    const theta = golden * i;
    points.push(
      new THREE.Vector3(Math.cos(theta) * r * radius, y * radius, Math.sin(theta) * r * radius)
    );
  }
  return points;
}

function Network({ nodeCount, animate }: { nodeCount: number; animate: boolean }) {
  const spin = useRef<THREE.Group>(null);
  const tilt = useRef<THREE.Group>(null);

  const { nodePositions, linePositions, links } = useMemo(() => {
    const nodes = fibonacciSphere(nodeCount, 2.3);
    const lineVerts: number[] = [];
    const pairs: [number, number][] = [];

    for (let i = 0; i < nodes.length; i += 1) {
      for (let j = i + 1; j < nodes.length; j += 1) {
        const a = nodes[i];
        const b = nodes[j];
        if (a.distanceTo(b) < 0.95) {
          lineVerts.push(a.x, a.y, a.z, b.x, b.y, b.z);
          pairs.push([i, j]);
        }
      }
    }

    const positions = new Float32Array(nodes.length * 3);
    nodes.forEach((node, index) => {
      positions[index * 3] = node.x;
      positions[index * 3 + 1] = node.y;
      positions[index * 3 + 2] = node.z;
    });

    return {
      nodePositions: positions,
      linePositions: new Float32Array(lineVerts),
      links: pairs.length,
    };
  }, [nodeCount]);

  useFrame((state, delta) => {
    if (!animate) return;
    const t = state.clock.elapsedTime;
    if (spin.current) {
      spin.current.rotation.y += delta * 0.07;
      spin.current.rotation.z = Math.sin(t * 0.18) * 0.06;
    }
    if (tilt.current) {
      tilt.current.rotation.x = THREE.MathUtils.lerp(
        tilt.current.rotation.x,
        state.pointer.y * 0.2,
        0.035
      );
      tilt.current.rotation.y = THREE.MathUtils.lerp(
        tilt.current.rotation.y,
        state.pointer.x * 0.32,
        0.035
      );
    }
  });

  return (
    <group ref={tilt}>
      <group ref={spin}>
        <points>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[nodePositions, 3]} />
          </bufferGeometry>
          <pointsMaterial
            color="#8ef4ff"
            size={0.055}
            sizeAttenuation
            transparent
            opacity={0.95}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </points>

        <lineSegments>
          <bufferGeometry>
            <bufferAttribute attach="attributes-position" args={[linePositions, 3]} />
          </bufferGeometry>
          <lineBasicMaterial
            color="#3f8cff"
            transparent
            opacity={0.24}
            depthWrite={false}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>

        <mesh>
          <icosahedronGeometry args={[1.02, 1]} />
          <meshBasicMaterial
            color="#1e5cff"
            wireframe
            transparent
            opacity={0.45}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh>
          <icosahedronGeometry args={[0.62, 2]} />
          <meshBasicMaterial color="#0a1a33" transparent opacity={0.85} />
        </mesh>

        <mesh>
          <sphereGeometry args={[0.5, 24, 24]} />
          <meshBasicMaterial
            color="#2ee6d6"
            transparent
            opacity={0.16}
            blending={THREE.AdditiveBlending}
          />
        </mesh>

        <mesh rotation={[Math.PI / 2.35, 0, 0]}>
          <torusGeometry args={[2.75, 0.0045, 8, 160]} />
          <meshBasicMaterial color="#2ee6d6" transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 1.7, 0.6, 0]}>
          <torusGeometry args={[3.05, 0.0035, 8, 160]} />
          <meshBasicMaterial color="#2f7bff" transparent opacity={0.35} />
        </mesh>
      </group>
      {/* decorative count, kept out of the render tree but useful for debugging scenes */}
      <group visible={false} userData={{ links: links }} />
    </group>
  );
}

export default function NeuralScene({
  animate,
  lowPower,
}: {
  animate: boolean;
  lowPower: boolean;
}) {
  return (
    <Canvas
      dpr={[1, lowPower ? 1.3 : 1.8]}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 6.4], fov: 42 }}
      frameloop={animate ? "always" : "demand"}
      aria-hidden
    >
      <group position={[lowPower ? 0 : 0.9, 0, 0]} scale={lowPower ? 0.78 : 1}>
        <Network nodeCount={lowPower ? 44 : 84} animate={animate} />
      </group>
    </Canvas>
  );
}
