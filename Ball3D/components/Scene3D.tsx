// components/Scene3D.tsx
import React, { useEffect, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Accelerometer } from 'expo-sensors';
import * as THREE from 'three';

const ROOM_SIZE = 4;
const BALL_RADIUS = 0.2;
const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

/* ---------- Ball ---------- */
function Ball() {
  const ref = useRef<THREE.Mesh>(null);
  const vel = useRef(new THREE.Vector3());
  const acc = useRef(new THREE.Vector3());

  useEffect(() => {
    Accelerometer.setUpdateInterval(16);
    const sub = Accelerometer.addListener(({ x, y, z }) =>
      acc.current.set(-x, -y, -z)
    );
    return () => sub.remove();
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    vel.current.addScaledVector(acc.current, delta);
    ref.current.position.addScaledVector(vel.current, delta);

    const lim = ROOM_SIZE / 2 - BALL_RADIUS;
    (['x', 'y', 'z'] as const).forEach((axis) => {
      const pos = ref.current!.position;
      if (pos[axis] > lim) {
        pos[axis] = lim;
        vel.current[axis] *= -1;
      }
      if (pos[axis] < -lim) {
        pos[axis] = -lim;
        vel.current[axis] *= -1;
      }
    });
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[BALL_RADIUS, 32, 32]} />
      <meshStandardMaterial color="#ff0055" />
    </mesh>
  );
}

/* ---------- Boundary ---------- */
function Boundary({ rotation }: { rotation: THREE.Euler }) {
  return (
    <group rotation={[rotation.x, rotation.y, 0]}>
      <mesh>
        <boxGeometry args={[ROOM_SIZE, ROOM_SIZE, ROOM_SIZE]} />
        <meshBasicMaterial color="#00ffff" wireframe transparent opacity={0.25} />
      </mesh>
    </group>
  );
}

/* ---------- Scene with touch rotation ---------- */
export function Scene3D() {
  const rotation = useRef(new THREE.Euler(0, 0, 0));

  // pointer-move handler inside Canvas
  const onPointerMove = (event: any) => {
    rotation.current.y -= event.movementX * 0.007;
    rotation.current.x -= event.movementY * 0.007;
  };

  // make Canvas listen to pointer events
  return (
    <>
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 4, 0]} intensity={0.8} />
      <Boundary rotation={rotation.current} />
      <Ball />
    </>
  );
}