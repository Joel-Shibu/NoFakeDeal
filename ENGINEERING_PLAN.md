# NoFakeDeal Engineering & Deployment Plan

**Version:** 2.0.0
**Status:** Production Ready
**Objective:** Deploy a high-end, zero-budget, real-time deal intelligence platform with immersive 3D visuals.

---

## 1. Project Overview
NoFakeDeal is a real-time "fake discount" detector. It analyzes e-commerce product pages on-demand to determine if a deal is genuine or manipulative. It uses a deterministic scoring engine (not AI) to provide explainable verdicts, wrapped in a "Top Ranked" cinematic web experience.

**Key Features:**
*   **Input:** URL (Amazon/Flipkart).
*   **Output:** Confidence Score (0-100), Verdict (Safe/Avoid), Risk Factors.
*   **Constraint:** Zero storage, zero recurring cost, stateless.
*   **Visuals:** 3D Interactive "Intelligence Core", Dark Glassmorphism, Cinematic Noise.

---

## 2. Architecture (Clean Architecture)
The project follows a strict separation of concerns to ensure testability and scalability.

```
src/
├── core/               # PURE BUSINESS LOGIC (No external dependencies)
│   ├── domain/         # Types and Interfaces (Entities)
│   └── services/       # Scoring Engine & Rules (Use Cases)
│
├── infrastructure/     # EXTERNAL ADAPTERS
│   └── scrapers/       # Cheerio/Fetch implementations (The "Hands")
│
├── app/                # FRAMEWORK LAYER (Next.js)
│   ├── api/            # Serverless Function Entry Points
│   ├── layout.tsx      # Global 3D Canvas & Preloader
│   └── page.tsx        # UI Layer (Z-Indexed above 3D)
│
├── components/         # UI LIBRARY
│   ├── scene/          # Three.js/R3F Components (Experience, IntelligenceCore)
│   ├── ui/             # Atomic components (Preloader, SmoothScroll)
│   └── features/       # Complex widgets (ResultCard, AnalysisForm)
```

---

## 3. Technology Stack
*   **Framework:** Next.js 14/15 (App Router)
*   **Language:** TypeScript 5.x
*   **Styling:** Tailwind CSS 4.x (Glassmorphism, Neon)
*   **3D Engine:** Three.js / React Three Fiber / Drei
*   **Motion:** Framer Motion & Lenis (Smooth Scroll)
*   **Parser:** Cheerio (Lightweight HTML parsing)
*   **Hosting:** Vercel / Docker

---

## 4. Core Logic Documentation (The "Brain")
The `ScoringEngine` (located in `src/core/services/ScoringEngine.ts`) is the heart of the application.

**Algorithm:**
1.  **Base Score:** Starts at 100.
2.  **Deductions:**
    *   **Fake Discount:** If discount > 60% -> `-10 to -20 points`.
    *   **Inflated MRP:** If MRP > 4x Price -> `-25 points`.
    *   **Seller Risk:** Low rating (<3.5) or New Seller (<20 ratings) -> `-15 points`.
    *   **Pressure Tactics:** Keywords like "Hurry", "Only X left" -> `-5 points`.
3.  **Verdict:**
    *   80-100: **Safe** (Green)
    *   50-79: **Caution** (Amber)
    *   0-49: **Avoid** (Red)

---

## 5. API Documentation
The backend exposes a single serverless endpoint.

### `POST /api/analyze`

**Request:**
```json
{
  "url": "https://www.amazon.in/dp/B00..."
}
```

**Response (Success):**
```json
{
  "success": true,
  "data": {
    "score": 45,
    "verdict": "avoid",
    "risks": [
      {
        "id": "inflated_mrp",
        "description": "List Price (MRP) appears artificially inflated...",
        "severity": "high"
      }
    ],
    "meta": { ... }
  }
}
```

---

## 6. Implementation Strategy (The "Stealth Scraper")
To avoid immediate blocking by Amazon/Flipkart:

1.  **User-Agent Rotation:** We must rotate `User-Agent` headers in the `infrastructure/scrapers` layer.
2.  **Referer Spoofing:** Set the `Referer` header to `google.com`.
3.  **Timeout Handling:** Set strict 5-second timeouts.
4.  **Graceful Failure:** Return specific error codes if blocked.

---

## 7. UI/UX Strategy ("Top Ranked")
1.  **System Boot:** A cinematic preloader initializes the 3D engine.
2.  **Intelligence Core:** A 3D crystal (Icosahedron) with refractive glass materials floats in the background. It spins and changes color (Green/Red) based on the analysis verdict.
3.  **Glassmorphism:** All UI elements use backdrop-blur and semi-transparent borders to blend with the 3D scene.
4.  **Noise Overlay:** A subtle static grain is applied globally for texture.

---

## 8. Deployment Guide (Docker)

1.  **Build:**
    ```bash
    docker build -t nofakedeal .
    ```
2.  **Run:**
    ```bash
    docker run -p 3000:3000 nofakedeal
    ```
