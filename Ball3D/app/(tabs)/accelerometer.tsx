import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View } from 'react-native';
import { Canvas } from '@react-three/fiber';          // ← missing import
import { Scene3D } from '@/components/Scene3D';

export default function AccelerometerScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Canvas camera={{ position: [0, 0, 6], fov: 60 }}>
        <Scene3D />
      </Canvas>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
});