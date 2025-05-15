# Ball3D 🎮 �

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Three.js-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js"/>
</div>

## 📋 Overview

Ball3D is an interactive 3D application that leverages device accelerometer data to control a ball within a 3D environment. The project demonstrates how to integrate device motion sensors with 3D rendering for a physics-based user experience.

<p align="center">
  <i>Move your device to control the ball! The ball will bounce off the walls of the 3D container.</i>
</p>

## ✨ Features

- **Accelerometer Integration**: Uses the device's accelerometer to control ball movement
- **Realistic Physics**: Implements velocity, acceleration, and collision detection
- **3D Visualization**: Renders a 3D environment with Three.js
- **Interactive Controls**: Responds to device movement in real-time
- **Boundary Detection**: Ball bounces off the walls of the 3D container

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **3D Rendering**: Three.js with React Three Fiber
- **Sensors**: Expo Sensors (Accelerometer)
- **Navigation**: Expo Router
- **UI Components**: Custom 3D components

## 📱 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- Physical device with accelerometer (for the full experience)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the app:
   ```bash
   npx expo start
   ```

3. Run on device:
   - Scan the QR code with the Expo Go app
   - For the best experience, use a physical device with an accelerometer

## 🧩 How It Works

The application uses the following key components:

- **Scene3D**: The main component that orchestrates the 3D scene
- **Ball**: A component that represents the interactive ball with physics
- **Boundary**: A component that creates the visual bounds of the 3D space

The accelerometer data is processed to update the ball's position:

```typescript
useEffect(() => {
  Accelerometer.setUpdateInterval(16);
  const sub = Accelerometer.addListener(({ x, y, z }) =>
    acc.current.set(-x, -y, -z)
  );
  return () => sub.remove();
}, []);
```

## 🔄 Core Files

- `app/(tabs)/accelerometer.tsx` - Main screen for the accelerometer demo
- `components/Scene3D.tsx` - 3D scene renderer with physics logic
- `app/(tabs)/explore.tsx` - Documentation and exploration screen

## 📖 Usage

1. Launch the app on a device with an accelerometer
2. Hold your device flat initially
3. Tilt your device to move the ball in different directions
4. Observe how the ball responds to gravity and bounces off the walls

## 📚 Additional Resources

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals of Expo
- [React Three Fiber documentation](https://docs.pmnd.rs/react-three-fiber): Documentation for the 3D rendering library
- [Expo Sensors documentation](https://docs.expo.dev/versions/latest/sdk/sensors/): Learn about using device sensors
