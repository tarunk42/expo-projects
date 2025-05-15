import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Canvas } from '@react-three/fiber/native';
import { OrbitControls } from '@react-three/drei/native';
import { Box } from '@react-three/drei/native';

export default function App() {
  return (
    <View style={styles.container}>
      <Canvas camera={{ position: [0, 0, 0], fov: 100 }}>
        {/* lights */}
        <ambientLight intensity={0.5} />
        <directionalLight position={[5, 10, 5]} intensity={1} />

        {/* interactive controls */}
        <OrbitControls
          enablePan={true}   // ← swipe with one finger to pan
          enableZoom={true}  // ← pinch to zoom
          enableRotate={true} // already on by default
        />

        {/* the cube */}
        <Box args={[1, 1, 1]}>
          <meshStandardMaterial color="pink" />
        </Box>
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});