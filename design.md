# Festive Joy Design System

A vibrant, playful, and modern design system crafted for celebratory experiences, specifically birthday greetings. It emphasizes joy through soft gradients, rounded forms, and interactive 3D elements.

## Design Philosophy
- **Festive & Joyful**: Uses a warm pink-centric palette to evoke celebration and happiness.
- **Minimalist Focus**: Removes unnecessary navigation and clutter to keep the user's attention on the central interactive content.
- **Immersive Interactivity**: Integrates 3D animations (Three.js) and motion effects (confetti, falling animations) to create a "living" digital card experience.

## Visual Identity

### Color Palette
- **Primary**: `#ff4d94` (Vibrant Pink) - Used for primary actions, titles, and key branding elements.
- **Secondary**: `#FFD700` (Gold/Yellow) - Used for highlights, stars, and accents.
- **Surface**: `#f8f9fa` (Off-white) - Main background to keep the interface light and airy.
- **Surface-Bright**: `#ffffff` (Pure White) - Used for containers and cards to provide depth.
- **Gradients**: Soft radial and linear pink-to-white gradients for background depth.

### Typography
- **Primary Font**: `Quicksand` - A rounded sans-serif that feels friendly and approachable.
- **Headings**: Extra-bold weights with tight tracking for a modern, high-impact look.
- **Body**: Medium weights for readability against soft backgrounds.

### Iconography & Shapes
- **Roundness**: `ROUND_FULL` - Buttons, containers, and cards use high corner radius for a "soft" and "friendly" feel.
- **Interactive Icons**: Minimalist line-art icons for gifts, music controls, and replay actions.

## Component Patterns

### 1. Mystery Teaser Card
- A centered, glowing container featuring a prominent gift icon.
- Uses a subtle pulse animation to invite interaction.
- Title: "Ada Sesuatu Menunggumu..."

### 2. Interactive 3D Stage
- A clean, borderless container (often centered) that hosts Three.js animations.
- Designed to support physics-based animations (e.g., falling cake layers with bounce effects).

### 3. Action Controls
- **Floating Music Toggle**: Located in the bottom-right corner for non-intrusive sound management.
- **Replay Button**: A secondary-styled button (often ghost or light-filled) to trigger animation restarts without page reloads.

## Motion & Interactivity
- **Three.js Integration**: Used for layered 3D cake animations with gravity and bounce.
- **Canvas Confetti**: Triggered upon major interactions (e.g., opening the gift).
- **Fade Transitions**: Soft opacity changes when transitioning between the teaser and the main celebration stage.

## Implementation Notes (Next.js)
- **Three.js**: Should be implemented within `useEffect` hooks as Client Components.
- **Tailwind**: Utility-first styling following the `Festive Joy` token set.
- **Assets**: Audio files stored in `/public` for stable access.
