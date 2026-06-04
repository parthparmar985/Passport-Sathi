# Passport-Sathi

Passport-Sathi is a modern, fast, and secure web application that allows users to generate professional passport, visa, and ID photos directly from their browser. It features a premium UI, local background removal using AI, advanced cropping tools, and print-ready PDF exports. All processing is done client-side, ensuring 100% privacy with no data uploaded to external servers.

## Features

- **Instant Processing:** Generate photos instantly with no delays.
- **Privacy Friendly:** Everything happens in your browser. Photos are never uploaded.
- **AI Background Removal:** Automatically detects and removes backgrounds using an in-browser AI model (`@imgly/background-removal`).
- **Multiple Formats:** Pre-configured sizes for European, US, Indian, and other standard passport/visa requirements.
- **Professional Editor:** Fine-tune zoom, rotation, brightness, contrast, and saturation.
- **Suit Overlay:** Easily upload and apply a formal clothing overlay to your photo.
- **Print-Ready Export:** Download as a single digital image or export a multi-photo print grid layout in PDF format.
- **Premium UI:** Built with React, Tailwind CSS, and Framer Motion for a stunning, glassmorphism-inspired dark mode aesthetic.

## Tech Stack

- **Framework:** React + Vite
- **Styling:** Tailwind CSS + custom glassmorphism utilities
- **Animations:** Framer Motion
- **Icons:** React Icons
- **Image Processing:** `react-easy-crop`, `html2canvas`, `jspdf`, `@imgly/background-removal`

## Getting Started

Follow these steps to run the project locally.

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository or download the source code.
2. Navigate to the project directory:
   ```bash
   cd Passport-Sathi
   ```
3. Install the dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the development server:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:5173` (or the URL provided in the terminal).

### Building for Production

To build the app for production deployment:

```bash
npm run build
```

The optimized files will be generated in the `dist` folder.

## License

© Passport-Sathi. Developed with ❤️ by Parth Parmar. All rights reserved.
