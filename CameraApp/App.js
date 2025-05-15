import React, { useState } from 'react';
import { View, Text, Button, TouchableOpacity, StyleSheet } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');      // 'back' | 'front'

  if (!permission) return <View />;
  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>We need camera permission</Text>
        <Button title="Grant" onPress={requestPermission} />
      </View>
    );
  }

  return (
    <CameraView style={StyleSheet.absoluteFill} facing={facing}>
      <TouchableOpacity
        style={styles.flip}
        onPress={() => setFacing(prev => (prev === 'back' ? 'front' : 'back'))}
      >
        <Text style={styles.txt}>Flip</Text>
      </TouchableOpacity>
    </CameraView>
  );
}

const styles = StyleSheet.create({
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  flip:   { position: 'absolute', bottom: 40, alignSelf: 'center' },
  txt:    { color: '#fff', fontSize: 18 },
});
