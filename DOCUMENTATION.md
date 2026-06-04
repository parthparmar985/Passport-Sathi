# Passport-Sathi: Technical Documentation

This document outlines the technical implementation, technology stack, and working flow of the **Passport-Sathi** application.

## 1. Technology Stack

The application is built using a modern, fast, and entirely client-side frontend stack.

- **Core Framework**: React 18
- **Build Tool**: Vite (Lightning fast HMR and optimized builds)
- **Styling**: Tailwind CSS (Utility-first CSS framework with custom glassmorphism components)
- **Animations**: Framer Motion (Smooth page and component transitions)
- **Icons**: React Icons (`react-icons/fa`)
- **Image Processing & AI**:
  - `react-dropzone`: Handling drag-and-drop file uploads.
  - `react-easy-crop`: Interactive image cropping, zooming, and rotation.
  - `@imgly/background-removal`: Running AI-powered background removal locally entirely inside the browser using WebAssembly.
- **Export & PDF Generation**:
  - `html2canvas`: Capturing the final DOM node/canvas as an image.
  - `jspdf`: Generating standard A4 size print-ready PDF layouts containing multiple copies of the passport photo.

## 2. Working Flow (User Journey)

The entire application runs **100% locally in the browser**, ensuring maximum privacy as no images are ever sent to an external server. The workflow is divided into modular components managed by the main `Home.jsx` page.

### Step 1: Upload (`UploadSection.jsx`)
- The user drags and drops a portrait photo or clicks to upload.
- Uses HTML5 File API and `react-dropzone` to read the file as an object URL and pass it to the state.

### Step 2: Edit & Crop (`PhotoEditor.jsx`)
- The uploaded photo is loaded into the `react-easy-crop` component.
- The user manually adjusts the crop area, zoom level, and rotation to align their face perfectly.
- Brightness and contrast filters are applied using HTML5 Canvas APIs.
- Once confirmed, a new edited image blob is generated.

### Step 3: Pro Settings & AI (`PassportGenerator.jsx`)
- The user can select standard passport formats (e.g., 35x45 mm for Europe, 2x2 inch for US/India).
- **Background Removal**: By clicking the AI Magic button, the `@imgly/background-removal` package downloads a lightweight AI model (on first run) and strips the background using local compute power.
- The user selects a professional studio background color (White, Blue, Gray, or Custom).
- A final composite image is rendered onto a hidden `<canvas>` element.

### Step 4: Preview & Export (`PreviewSection.jsx` & `ExportSection.jsx`)
- A side-by-side comparison of the original and final image is displayed.
- The user has two export options:
  1. **Download Image**: Downloads the single finalized passport-sized JPEG.
  2. **Download Print-Ready PDF**: Uses `jspdf` to create an A4 document and tiles the generated passport photo into a grid, allowing the user to print it out perfectly scaled.

## 3. Project Architecture

- **`/src/pages/Home.jsx`**: The orchestrator component that holds the global state (`originalImage`, `editedImage`, `finalImage`) and passes them down to child components.
- **`/src/components/`**: Modular UI pieces (Navbar, Footer, Hero, Features, UploadSection, PhotoEditor, PassportGenerator, PreviewSection, ExportSection).
- **`/src/index.css`**: Contains global Tailwind configurations and custom CSS for the premium glassmorphism styling (`.glass`, `.glass-card`, `.glow-effect`).
