# RotatableCube 🧊 👆

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js"/>
</div>

## 📋 Overview

RotatableCube is a simple yet powerful demonstration of 3D interaction capabilities in React Native using Three.js. This project showcases how to implement touch-based 3D object manipulation in a mobile application.

<p align="center">
  <i>Touch, pinch, and swipe to interact with the 3D cube!</i>
</p>

## ✨ Features

- **Interactive 3D Cube**: Fully manipulable 3D object rendered with Three.js
- **Touch Gestures**: Supports rotation, zooming, and panning
- **Orbit Controls**: Utilizes React Three Fiber's OrbitControls for smooth interaction
- **3D Lighting**: Demonstrates proper lighting setup for 3D objects
- **Cross-platform**: Works on both iOS and Android devices

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **3D Rendering**: Three.js with React Three Fiber
- **3D Controls**: @react-three/drei OrbitControls
- **UI Components**: React Native components

## 📱 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- iOS Simulator, Android Emulator, or physical device

### Installation

1. Navigate to the project directory:
   ```bash
   cd RotatableCube
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run on device or simulator:
   - Scan the QR code with the Expo Go app (Android) or Camera app (iOS)
   - Press 'i' for iOS simulator or 'a' for Android emulator

## 🧩 How It Works

The application renders a 3D cube using React Three Fiber and adds interactive controls:

```tsx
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
```

## 🔄 Core Files

- `App.tsx` - Main component containing the 3D scene setup
- `index.ts` - Entry point for the application

## 📖 Usage

1. Launch the app on your device or simulator
2. Interact with the cube using these gestures:
   - Drag one finger to rotate the cube
   - Pinch with two fingers to zoom in/out
   - Swipe with one finger to pan the view

## 🔍 Learning Points

- Setting up Three.js in a React Native environment
- Implementing touch controls for 3D objects
- Creating proper lighting for 3D scenes
- Configuring camera position and field of view

## 📚 Additional Resources

- [React Three Fiber Documentation](https://docs.pmnd.rs/react-three-fiber): Learn more about the rendering library
- [Three.js Documentation](https://threejs.org/docs/): Explore the core 3D library
- [@react-three/drei Documentation](https://github.com/pmndrs/drei): Discover helpful Three.js components

## 📄 License

This project is part of the Expo Sensor Showcase and is licensed under the MIT License.
