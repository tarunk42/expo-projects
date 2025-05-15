# TestApp 📱 📹

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
</div>

<p align="center">
  <a href="https://itunes.apple.com/app/apple-store/id982107779">
    <img alt="Supports Expo iOS" longdesc="Supports Expo iOS" src="https://img.shields.io/badge/iOS-4630EB.svg?style=flat-square&logo=APPLE&labelColor=999999&logoColor=fff" />
  </a>
  <a href="https://play.google.com/store/apps/details?id=host.exp.exponent&referrer=blankexample">
    <img alt="Supports Expo Android" longdesc="Supports Expo Android" src="https://img.shields.io/badge/Android-4630EB.svg?style=flat-square&logo=ANDROID&labelColor=A4C639&logoColor=fff" />
  </a>
  <a href="https://docs.expo.dev/workflow/web/">
    <img alt="Supports Expo Web" longdesc="Supports Expo Web" src="https://img.shields.io/badge/web-4630EB.svg?style=flat-square&logo=GOOGLE-CHROME&labelColor=4285F4&logoColor=fff" />
  </a>
</p>

## 📋 Overview

TestApp is an advanced camera application that demonstrates comprehensive usage of Expo's camera capabilities, including both photo capture and video recording. This project serves as an excellent reference for implementing camera functionality in React Native applications.

<p align="center">
  <i>Capture photos and record videos with an elegant, feature-rich camera interface!</i>
</p>

## ✨ Features

- **Advanced Camera Controls**: Take photos and record videos
- **Camera Type Switching**: Toggle between front and back cameras
- **Camera Mode Switching**: Switch between photo and video modes
- **Permission Handling**: Proper camera permission request flow
- **Media Preview**: View captured photos and recorded videos
- **Custom UI Controls**: Intuitive camera interface with icon buttons

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Camera Access**: expo-camera with advanced features
- **UI Icons**: Expo Vector Icons (AntDesign, Feather, FontAwesome6)
- **Image Display**: expo-image for optimized rendering

## 📱 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- iOS Simulator, Android Emulator, or physical device (with camera)

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```
   - If you have native iOS code run `npx pod-install`

2. Start the development server:
   ```bash
   npm start
   ```

3. Run on device:
   - For iOS: [Client iOS](https://itunes.apple.com/app/apple-store/id982107779)
   - For Android: [Client Android](https://play.google.com/store/apps/details?id=host.exp.exponent&referrer=blankexample)
   - For best experience, use a physical device with a camera

## 🧩 How It Works

The application provides a full-featured camera experience:

1. Request camera permissions from the user
2. Display the camera preview with mode and camera type options
3. Provide buttons to take photos or record videos
4. Display the captured media

```tsx
const takePicture = async () => {
  const photo = await ref.current?.takePictureAsync();
  setUri(photo?.uri);
};

const recordVideo = async () => {
  if (recording) {
    setRecording(false);
    ref.current?.stopRecording();
    return;
  }
  setRecording(true);
  const video = await ref.current?.recordAsync();
  console.log({ video });
};
```

## 📚 Additional Resources

- [Expo Camera Documentation](https://docs.expo.dev/versions/latest/sdk/camera/): Comprehensive camera API reference
- [Expo Vector Icons](https://docs.expo.dev/guides/icons/): Information about available icon sets
