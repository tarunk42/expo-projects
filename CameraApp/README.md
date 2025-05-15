# CameraApp 📷 🔄

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript"/>
</div>

## 📋 Overview

CameraApp is a simple, clean implementation of a camera application using Expo's camera API. It demonstrates the fundamentals of accessing device camera hardware and implementing basic camera controls in a React Native application.

<p align="center">
  <i>A minimalist camera app with front/back camera switching</i>
</p>

## ✨ Features

- **Camera Permission Handling**: Demonstrates proper permission request flow
- **Camera Preview**: Full-screen camera view
- **Camera Switching**: Toggle between front and back cameras
- **Clean UI**: Minimalist interface focused on the camera experience
- **Cross-platform**: Works on both iOS and Android devices

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: JavaScript
- **Camera Access**: expo-camera
- **UI Components**: React Native's core components

## 📱 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- iOS Simulator, Android Emulator, or physical device (with camera)

### Installation

1. Navigate to the project directory:
   ```bash
   cd CameraApp
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npx expo start
   ```

4. Run on device:
   - For best experience, use a physical device with a camera
   - Scan the QR code with the Expo Go app

## 🧩 How It Works

The application follows a simple flow:

1. Request camera permissions from the user
2. If granted, display the camera preview
3. Provide a button to toggle between front and rear cameras

```javascript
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
```

## 🔄 Core Files

- `App.js` - Main component containing the camera implementation
- `app.json` - Expo configuration file

## 📖 Usage

1. Launch the app on a device with a camera
2. Grant camera permissions when prompted
3. The camera preview will display automatically
4. Tap the "Flip" button at the bottom to switch cameras

## 🔍 Learning Points

- Handling device permissions in React Native
- Using the Expo Camera API
- Managing component state for camera controls
- Creating a simple and intuitive camera UI

## 📚 Additional Resources

- [Expo Camera Documentation](https://docs.expo.dev/versions/latest/sdk/camera/): Learn more about camera capabilities
- [React Native Permissions](https://reactnative.dev/docs/permissionsandroid): Understanding permission handling in React Native

## 📄 License

This project is part of the Expo Sensor Showcase and is licensed under the MIT License.
