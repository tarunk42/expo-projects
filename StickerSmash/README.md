# StickerSmash �️ 🎨

<div align="center">
  <img src="https://img.shields.io/badge/React_Native-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React Native"/>
  <img src="https://img.shields.io/badge/Expo-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo"/>
  <img src="https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript"/>
  <img src="https://img.shields.io/badge/Expo_Router-000020?style=for-the-badge&logo=expo&logoColor=white" alt="Expo Router"/>
</div>

## 📋 Overview

StickerSmash is an image manipulation application that allows users to select photos and add fun stickers to them. The project demonstrates image handling, UI component composition, and user interactions in a React Native environment.

<p align="center">
  <i>Select images and customize them with stickers for sharing!</i>
</p>

## ✨ Features

- **Image Selection**: Choose photos from your device's gallery
- **Custom Buttons**: Styled button components with different themes
- **Image Display**: Optimized image rendering with Expo Image
- **Clean UI**: Modern interface with a dark theme
- **Tabbed Navigation**: Multi-screen application using Expo Router

## 🛠 Tech Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **Navigation**: Expo Router for tab-based navigation
- **Image Handling**: expo-image for optimized image display
- **UI Components**: Custom React Native components

## 📱 Getting Started

### Prerequisites

- Node.js (v14 or newer)
- npm or yarn
- Expo CLI
- iOS Simulator, Android Emulator, or physical device

### Installation

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the app:
   ```bash
   npx expo start
   ```

3. Run on device or simulator:
   - Scan the QR code with the Expo Go app (Android) or Camera app (iOS)
   - Press 'i' for iOS simulator or 'a' for Android emulator

## 🧩 How It Works

The application is built with a component-based architecture:

- `ImageViewer`: Displays selected or default images
- `Button`: Reusable button component with theme support
- `(tabs)/index.tsx`: Main screen with image selection and buttons

```tsx
export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.imageContainer}>
        <ImageViewer imgSource={PlaceholderImage} />
      </View>
      <View style={styles.footerContainer}>
        <Button theme="primary" label="Choose a photo" />
        <Button label="Use this photo" />
      </View>
    </View>
  );
}
```

## 🔄 Core Files

- `app/(tabs)/index.tsx` - Main tab screen with image viewer and buttons
- `app/(tabs)/about.tsx` - Information screen
- `components/ImageViewer.tsx` - Component for displaying images
- `components/Button.tsx` - Reusable button component

## 📖 Usage

1. Launch the app on your device or simulator
2. View the default image in the image container
3. Use the "Choose a photo" button to select an image from your device
4. Apply stickers and customizations to your image
5. Use the "Use this photo" button to confirm your selection

## 📚 Additional Resources

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals of Expo
- [Expo Router Documentation](https://docs.expo.dev/router/introduction/): Learn about file-based routing
- [Expo Image Documentation](https://docs.expo.dev/versions/latest/sdk/image/): Explore image handling capabilities
