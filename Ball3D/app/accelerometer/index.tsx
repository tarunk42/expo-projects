import React, { useEffect, useRef } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Canvas, useFrame } from '@react-three/fiber';
import { Accelerometer } from 'expo-sensors';
import * as THREE from 'three';

// ---------- helpers ----------
const GRAVITY = 9.81;
const DAMPING = 0.92;
const ROOM_SIZE = 4;
const BALL_RADIUS = 0.2;

const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(max, v));

// ---------- 3D Ball ----------
function Ball() {
  const ref = useRef<THREE.Mesh>(null!);
  const vel = useRef(new THREE.Vector3());
  const acc = useRef(new THREE.Vector3());

  useEffect(() => {
    Accelerometer.setUpdateInterval(16); // ~60 Hz
    const sub = Accelerometer.addListener(({ x, y, z }) => {
      acc.current.set(-x, -y, -z);
    });
    return () => sub.remove();
  }, []);

  useFrame((_, delta) => {
    if (!ref.current) return;
    vel.current.addScaledVector(acc.current, delta);
    vel.current.multiplyScalar(DAMPING);
    ref.current.position.addScaledVector(vel.current, delta);

    const lim = ROOM_SIZE / 2 - BALL_RADIUS;
    ref.current.position.x = clamp(ref.current.position.x, -lim, lim);
    ref.current.position.y = clamp(ref.current.position.y, -lim, lim);
    ref.current.position.z = clamp(ref.current.position.z, -lim, lim);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[BALL_RADIUS, 32, 32]} />
      <meshStandardMaterial color="#ff0055" />
    </mesh>
  );
}

// ---------- Room ----------
function Room() {
  return (
    <>
      <mesh position={[0, 0, -ROOM_SIZE / 2]}>
        <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
        <meshStandardMaterial color="#222" />
      </mesh>

      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -ROOM_SIZE / 2, 0]}
      >
        <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
        <meshStandardMaterial color="#444" />
      </mesh>

      <mesh rotation={[0, Math.PI / 2, 0]} position={[-ROOM_SIZE / 2, 0, 0]}>
        <planeGeometry args={[ROOM_SIZE, ROOM_SIZE]} />
        <meshStandardMaterial color="#333" />
      </mesh>

      <ambientLight intensity={0.6} />
      <pointLight position={[0, ROOM_SIZE, 0]} intensity={0.8} />
    </>
  );
}

// ---------- Screen ----------
export default function AccelerometerScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <Room />
        <Ball />
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});