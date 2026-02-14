# UI Design Architecture (Top Ranked 3D)

**Design Direction:** "Dark Mode Luxury" / "Cyber-Security"
**Core Aesthetic:** 3D Interactive, Glassmorphism, Neon Accents, Cinematic.

---

## 1. Visual Language

### 1.1 Typography (The Voice)
*   **Primary Font:** `Inter` (Sans-serif) & `Monospace`.
*   **Usage:** Clean, readable text with technical metadata in mono.
*   **Style:** Uppercase for labels, Tracking for headers.

### 1.2 Color System (Dark Mode)
*   **Background:** `#050505` (Deep Space Black).
*   **Foreground:** `#FFFFFF` (Pure White).
*   **Accents (Neon):**
    *   **Safe:** `#00ff9d` (Neon Green)
    *   **Caution:** `#ffaa00` (Neon Amber)
    *   **Risk:** `#ff003c` (Neon Red)
*   **Glass:** `rgba(255, 255, 255, 0.05)` with `backdrop-filter: blur(16px)`.

### 1.3 3D Intelligence Core
*   **Object:** Icosahedron (Crystal shape).
*   **Material:** `MeshTransmissionMaterial` (Glass/Refractive).
*   **Behavior:**
    *   **Idle:** Slow rotation, grey/white glow.
    *   **Scanning:** Fast rotation, white pulse.
    *   **Result:** Color shift to Green/Red based on verdict.

---

## 2. Component Architecture

### 2.1 Global Overlay
*   **Noise:** Static grain overlay (`opacity: 0.05`) for texture.
*   **Vignette:** Darkened edges to focus attention on the center.

### 2.2 The "Command Bar" (Input)
*   **Style:** Floating glass capsule.
*   **Interaction:** Glows on focus.
*   **Button:** Integrated inside the bar ("SCAN").

### 2.3 The "HUD" (Result Display)
*   **Style:** Floating glass panel.
*   **Verdict:** Large typography with neon glow shadow.
*   **List:** Monospace breakdown of risk factors.

---

## 3. Motion Design
*   **Preloader:** "System Boot" sequence counting to 100%.
*   **Scroll:** `Lenis` smooth scrolling for a weighted feel.
*   **Transitions:** `Framer Motion` for smooth entry/exit of UI elements.
