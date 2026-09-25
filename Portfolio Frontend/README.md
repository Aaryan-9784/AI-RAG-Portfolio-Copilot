# Portfolio Frontend — React 19 Client

Modern, responsive web portfolio for Aryan Patel built with **React 19**, **Vite 7**, **Tailwind CSS 4**, and **Framer Motion 12**, integrated with a streaming LangGraph AI Chatbot assistant.

---

## 🛠️ Tech Stack & Key Libraries

- **Framework**: [React 19](https://react.dev/)
- **Bundler & Dev Server**: [Vite 7](https://vitejs.dev/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) via `@tailwindcss/postcss`
- **Animations**: [Framer Motion 12](https://www.framer.com/motion/)
- **Icons**: `react-icons` (Heroicons, FontAwesome)
- **AI Streaming**: `@langchain/langgraph-sdk`
- **Markdown & Code Rendering**: `react-markdown` + `remark-gfm`

---

## 📁 Directory Structure

```text
Portfolio Frontend/
├── index.html                  # HTML entry point
├── package.json                # NPM packages & build scripts
├── vite.config.js              # Vite server & build configurations
├── tailwind.config.js          # Tailwind CSS settings
├── postcss.config.js           # PostCSS configuration
├── public/                     # Static badges and assets
│   └── aws-academy-cloud-foundations.png
└── src/
    ├── main.jsx                # Application root
    ├── App.jsx                 # Page layout & component assembly
    ├── index.css               # Global styles & Tailwind theme
    ├── assets/                 # Profile pictures and images
    ├── data/                   # Data JSON models
    │   ├── certifications.json # AWS certificates and credential links
    │   ├── project_details.json# Detailed project modals & galleries
    │   ├── projects.json       # Project list, tags, and repos
    │   ├── skills.json         # Languages, Frameworks, DBs, Cloud skills
    │   └── socials.json        # Social handles and resume link
    └── components/
        ├── Navbar.jsx          # Top navigation bar
        ├── Hero.jsx            # Typewriter greeting and portrait hero
        ├── Projects.jsx        # Project grid view
        ├── ProjectCard.jsx     # Individual project card
        ├── ProjectDetails.jsx  # Modal breakdown with galleries and specs
        ├── About.jsx           # Narrative bio, stats, education, and internship
        ├── Certifications.jsx  # AWS verification badge card
        ├── Contact.jsx         # Direct contact buttons and footer trigger
        ├── Footer.jsx          # Copyright and social links
        └── Chatbot.jsx         # Streaming LangGraph chat assistant
```

---

## 🚀 Quick Start Guide

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables (Optional)
By default, the client communicates with the LangGraph server at `http://127.0.0.1:2024`.
To change this for remote deployment or a different port, create a `.env` file in this directory:
```env
VITE_LANGGRAPH_URL=http://127.0.0.1:2024
```

### 3. Start the Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production
```bash
npm run build
```
Production assets are generated in `dist/`, ready for hosting on Vercel, Netlify, or AWS S3.
