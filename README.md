# NoFakeDeal

**Real-time Deal Intelligence Platform**

NoFakeDeal is a minimal, privacy-focused tool that analyzes e-commerce product pages on-demand to determine if a deal is genuine or manipulative. It combines a deterministic scoring engine with a high-end, cinematic 3D web experience.

## Features

*   **Real-time Analysis:** Instantly scrapes and analyzes product pages (currently Amazon).
*   **Immersive 3D Experience:** Interactive WebGL background powered by **Three.js** and **React Three Fiber**.
    *   *System Boot Sequence:* Cinematic preloader.
    *   *Intelligence Core:* A procedural, refractive crystal that reacts to analysis states (Safe/Caution/Risk).
    *   *Cinematic Noise:* Film-grain overlay for texture.
*   **Confidence Score:** Deterministic scoring (0-100) based on price, MRP, seller rating, and urgency tactics.
*   **Privacy First:** Zero retention of user data or history.
*   **Modern UI:** Dark mode, glassmorphism, floating HUD interfaces, and smooth scrolling (Lenis).

## Tech Stack

*   **Framework:** Next.js 14/15 (App Router)
*   **Language:** TypeScript 5.x
*   **3D Engine:** Three.js, React Three Fiber, React Three Drei
*   **Styling:** Tailwind CSS 4.x (Glassmorphism & Neon)
*   **Animation:** Framer Motion, Lenis (Smooth Scroll)
*   **Scraping:** Cheerio (Server-side parsing)
*   **Testing:** Jest, ts-jest

## Getting Started

### Prerequisites

*   Node.js 18+
*   npm

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/your-username/nofakedeal.git
    cd nofakedeal
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Run the development server:
    ```bash
    npm run dev
    ```

4.  Open [http://localhost:3000](http://localhost:3000) with your browser.

## Testing

Run the test suite to verify the Scoring Engine logic:

```bash
npm test
```

## Deployment

### Docker (Recommended)

The project includes a production-ready `Dockerfile` optimized for Next.js standalone output.

1.  Build the image:
    ```bash
    docker build -t nofakedeal .
    ```

2.  Run the container:
    ```bash
    docker run -p 3000:3000 nofakedeal
    ```

### Vercel

The project is optimized for Vercel deployment. Simply connect your repository and deploy. The build settings are standard Next.js defaults.

## Architecture

*   `src/core`: Pure business logic (ScoringEngine).
*   `src/infrastructure`: External adapters (Scrapers).
*   `src/app`: Next.js framework layer (API Routes & Pages).
*   `src/components`: UI components (3D Scene, HUD, Forms).

## License

ISC
