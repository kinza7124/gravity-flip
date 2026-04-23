# Gravity Switch

A fast-paced 2D runner where you flip gravity to dodge neon obstacles in a dark cyberpunk world.

[![GitHub release](https://img.shields.io/github/v/release/kinza7124/gravity-flip)](https://github.com/kinza7124/gravity-flip/releases)
[![Platform](https://img.shields.io/badge/platform-Android-green)](https://github.com/kinza7124/gravity-flip/releases)
[![Tech](https://img.shields.io/badge/built%20with-React%20Native-blue)](https://reactnative.dev/)

## Download

Get the latest APK from the [Releases page](https://github.com/kinza7124/gravity-flip/releases).

## Game Overview

Gravity Switch is a hyper-casual mobile game inspired by **Geometry Dash** and **Neon Drive**. Control a glowing cube that defies gravity - tap to flip between floor and ceiling while dodging neon obstacles.

### Design
- Clean minimalist shapes
- Glowing neon accents (Electric cyan #00FFFF, Hot magenta #FF00FF)
- Deep void backgrounds with parallax grid
- Particle effects on gravity flips

## Screenshots

| Start Screen | Gameplay | Game Over |
|-------------|----------|-----------|
| Dark void with animated grid, glowing title | Auto-runner with score, obstacles, particles | Final score with retry option |

## Gameplay Features

- **Auto-runner**: Character moves right continuously
- **Gravity flip**: Single tap anywhere reverses gravity
- **Obstacles**: Spikes, floating blocks, narrow passages
- **Progressive difficulty**: Speed increases over time
- **Score**: Distance-based with multiplier for near-misses
- **Haptic feedback** on gravity flip (mobile)
- **Sound effects**: Synth flip sound, crash impact

## Run Locally

### Prerequisites
- Node.js 18+
- npm or yarn
- [Expo Go](https://expo.dev/go) app on your phone (optional)

### Setup

```bash
cd expo
npm install
```

### Start Development

```bash
# Start with QR code (tunnel mode)
npm run start

# Or web preview
npm run start-web
```

Scan the QR code with Expo Go (iOS/Android) to test on device.

## Build APK

```bash
cd expo
eas build --platform android --profile apk
```

Builds are handled by [EAS Build](https://docs.expo.dev/build/introduction/).

## Tech Stack

- **Framework**: React Native with Expo
- **Routing**: Expo Router
- **Language**: TypeScript
- **Animation**: React Native Animated API
- **Build**: EAS (Expo Application Services)
- **State**: Zustand

## Project Structure

```
.
├── expo/                  # Main app code
│   ├── app/              # Screens & routes
│   ├── assets/           # Images, icons
│   ├── constants/        # Colors, config
│   └── package.json      # Dependencies
├── PLAN.md               # Game design document
└── README.md             # This file
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing`)
5. Open a Pull Request

## License

MIT License - feel free to use this code for your own projects.

---

Built with React Native + Expo
