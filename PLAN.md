# Gravity Switch - Hyper-Casual Mobile Game

## Game Overview
A fast-paced 2D runner where you flip gravity to dodge neon obstacles in a dark cyberpunk world.

## Design Direction
Inspired by **Geometry Dash** and **Neon Drive** — clean minimalist shapes, glowing neon accents against deep void backgrounds. Electric cyan (#00FFFF) and hot magenta (#FF00FF) player/obstacles. Particle effects on gravity flips.

## Screens

### 1. Start Screen
- Dark void background with subtle animated grid
- "GRAVITY SWITCH" title in glowing neon text
- Pulsing "TAP TO PLAY" button
- Best score display

### 2. Game Screen  
- Full-screen game canvas (no header)
- Score counter in top-center with neon glow
- Player: glowing cube that sticks to floor/ceiling
- Obstacles: spiked triangles, floating blocks, gap indicators
- Background: parallax grid lines scrolling left
- Particle burst effect when flipping gravity

### 3. Game Over Screen
- "GAME OVER" in glitchy neon text
- Final score display
- Best score comparison
- "RETRY" button with pulse animation
- "MAIN MENU" option

## Gameplay Features
- **Auto-runner**: Character moves right continuously
- **Gravity flip**: Single tap anywhere reverses gravity
- **Obstacles**: Spikes, blocks, narrow passages
- **Progressive difficulty**: Speed increases every 10 seconds
- **Score**: Distance-based with multiplier for near-misses
- **Haptic feedback** on gravity flip
- **Sound effects**: Synth flip sound, crash impact

## Technical Highlights
- Built with React Native + Animated API for smooth 60fps gameplay
- Collision detection system
- Object pooling for obstacles
- Responsive to any screen size
- Works on iOS, Android, and Web