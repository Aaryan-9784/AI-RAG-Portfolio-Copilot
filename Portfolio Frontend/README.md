# 🖥️ Portfolio Frontend — React 19 Client

<div align="center">

[![React 19](https://img.shields.io/badge/React-19.2.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite 7](https://img.shields.io/badge/Vite-7.2.4-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS 4](https://img.shields.io/badge/Tailwind_CSS-v4.1.17-38B2AC?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion 12](https://img.shields.io/badge/Framer_Motion-12.23.24-FF0055?style=for-the-badge&logo=framer&logoColor=white)](https://www.framer.com/motion/)

<br/>

**Live Deployment**: [https://aryan-patel-portfolio-eosin.vercel.app](https://aryan-patel-portfolio-eosin.vercel.app)

</div>

---

## 📖 Overview

The **Portfolio Frontend** is a luxury dark-mode Single Page Application (SPA) built for Aryan Patel. It combines high-performance rendering with fluid micro-interactions and an integrated conversational AI copilot capable of streaming responses in real-time over Server-Sent Events (SSE).

---

## ⚡ Tech Stack & Libraries

- **Framework**: React 19 (`react`, `react-dom`)
- **Bundler & Dev Server**: Vite 7 (`vite`, `@vitejs/plugin-react`)
- **Styling**: Tailwind CSS 4 (`@tailwindcss/postcss`, `postcss`, `autoprefixer`)
- **Animations**: Framer Motion 12 (`framer-motion`)
- **Icons**: React Icons (`react-icons`)
- **Markdown Parsing**: `react-markdown` & `remark-gfm`
- **Linting**: ESLint 9 (`eslint`, `@eslint/js`)

---

## 📂 Component & Directory Structure

```text
src/
├── assets/                  # Brand logos and imagery
├── components/              # Modular React UI components
│   ├── Navbar.jsx           # Responsive top navigation with backdrop blur
│   ├── Hero.jsx             # Hero section with introduction & action buttons
│   ├── About.jsx            # Bio, skill tags, & competitive programming metrics
│   ├── Projects.jsx         # Project showcase grid container
│   ├── ProjectCard.jsx      # Individual project card with hover animations
│   ├── ProjectDetails.jsx   # Modal overlay displaying project deep dive & screenshots
│   ├── Certifications.jsx   # Credly-verified AWS certification badge showcase
│   ├── Chatbot.jsx          # Streaming AI copilot interface with SSE client
│   ├── Contact.jsx          # Contact CTA and inquiries section
│   ├── Logo.jsx             # Custom AP. monogram vector logo
│   └── Footer.jsx           # Site footer with copyright & social links
├── data/                    # Structured JSON data sources
│   ├── projects.json        # Main project list & tag metadata
│   ├── project_details.json # In-depth architectural descriptions & galleries
│   ├── skills.json          # Grouped technical proficiencies
│   ├── certifications.json  # Credential IDs, issuers, and verification URLs
│   └── socials.json         # Social handles & direct resume links
├── App.jsx                  # Main page assembly & modal state management
├── index.css                # Global Tailwind CSS styles and custom scrollbars
└── main.jsx                 # React root DOM mount
```

---

## 💻 Local Development

### Prerequisites
- Node.js v18.0.0 or higher
- Running instance of the `Portfolio RAG` backend (or using the default cloud API)

### Installation & Run
```bash
# 1. Install dependencies
npm install

# 2. Run local development server
npm run dev
```

The application will be accessible at `http://localhost:5173`.

### Production Build
```bash
# Build production bundle to dist/
npm run build

# Preview production build locally
npm run preview
```

---

## ⚙️ Environment Configuration

Create a `.env` or `.env.local` file in the root of `Portfolio Frontend/`:

```env
# Optional in local dev (defaults to http://127.0.0.1:8000)
# Set to your production backend URL on Vercel:
VITE_BACKEND_URL=https://aryan-patel-portfolio.onrender.com
```

---

## 🤖 Chatbot Integration Details

The `<Chatbot />` component communicates with the FastAPI backend:
1. Dispatches `POST /api/chat/stream` with the user query and recent history payload.
2. Consumes incoming `ReadableStream` chunks via standard `TextDecoder`.
3. Sequentially parses Server-Sent Events (`data: {"content": "..."}`) and updates message state in real-time.
4. Handles keyboard accessibility (`Escape` key close, Enter to submit) and mobile responsiveness.

