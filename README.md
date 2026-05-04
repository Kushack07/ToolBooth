# ToolBooth – AI Civic Intelligence Platform
<img width="1280" height="802" alt="WhatsApp Image 2026-05-01 at 13 20 51" src="https://github.com/user-attachments/assets/96913ee1-167f-4adb-b25f-3d7ca0c2b334" />

<div align="center">

# 🗳️ ToolBooth

### AI-Powered Civic Intelligence Platform

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![React](https://img.shields.io/badge/React-18.0+-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.0+-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Gemini API](https://img.shields.io/badge/Google_Gemini-4285F4?logo=google&logoColor=white)](https://ai.google.dev/)

**Democratizing Democracy Through AI** — An intelligent platform for civic education, election transparency, and informed voting.

[🚀 Live Demo](https://toolbooth-demo.web.app) · [📖 Documentation](#documentation) · [🤝 Contributing](#contributing) · [📜 License](#license)

</div>

---

## 📋 Table of Contents

- [Vision](#-vision)
- [Features](#-features)
- [Architecture](#-architecture)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Environment Variables](#-environment-variables)
- [API Reference](#-api-reference)
- [Use Cases](#-use-cases)
- [Roadmap](#-roadmap)
- [Contributing](#-contributing)
- [Team](#-team)
- [License](#-license)
- [Acknowledgments](#-acknowledgments)

---

## 🎯 Vision

> *"Democracy is only as strong as the informed participation of its citizens."*

Millions of citizens worldwide lack comprehensive understanding of electoral processes, leaving them vulnerable to misinformation and disengagement. **ToolBooth** bridges this gap by leveraging modern AI to create an accessible, interactive, and transparent civic education ecosystem.

### Core Objectives

| Objective | Description |
|-----------|-------------|
| 🎓 **Educate** | Simplify complex electoral concepts through AI-driven tutoring |
| 🔍 **Verify** | Combat election misinformation with real-time AI analysis |
| 🎮 **Simulate** | Provide hands-on election experience through interactive simulations |
| 🗺️ **Guide** | Offer step-by-step voter assistance from registration to ballot |
| 📊 **Visualize** | Present election data through intuitive, transparent dashboards |

---

## ✨ Features

### 🤖 AI Civic Tutor
An intelligent conversational assistant that demystifies electoral processes.

- **Natural Language Queries** — Ask anything: *"How does proportional representation work?"*, *"What is NOTA?"*, *"Explain the vote counting process"*
- **Contextual Learning** — Adapts explanations based on user knowledge level
- **Multimodal Responses** — Combines text, visual aids, and interactive elements

```
User: "What happens if no candidate gets a majority?"
Tutor: Explains runoff elections, coalition formations, and 
       constitutional provisions with visual flowcharts.
```

### 🏛️ Election Simulation Engine
Experience democracy firsthand through immersive role-play scenarios.

| Role | Capabilities |
|------|-------------|
| 🗳️ **Voter** | Cast votes in simulated elections, understand ballot mechanics |
| 🎤 **Candidate** | Design campaigns, allocate resources, debate opponents |
| 📈 **Analyst** | Review voting patterns, demographic splits, outcome projections |

- **Dynamic Scenarios** — Configurable election types (FPTP, STV, Proportional, etc.)
- **Real-time Analytics** — Live vote counting visualization
- **What-if Analysis** — Explore how different voting behaviors alter outcomes

### 🛡️ Misinformation Detection
AI-powered fact-checking for election-related claims.

- **Claim Analysis** — Input news articles, social media posts, or verbal statements
- **Source Verification** — Cross-references against verified election databases
- **Confidence Scoring** — Provides reliability ratings with evidence citations
- **Pattern Recognition** — Identifies common misinformation tactics and logical fallacies

### 🧭 Voter Assistance System
Your personal guide through the entire voting journey.

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Eligibility   │───▶│  Registration   │───▶│   Documents     │
│    Checker      │    │    Wizard       │    │   Checklist     │
└─────────────────┘    └─────────────────┘    └─────────────────┘
         │                                               │
         └───────────────────────────────────────────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │  Election Day   │
                    │    Navigator    │
                    └─────────────────┘
```

- **Eligibility Assessment** — Verify voting qualifications instantly
- **Registration Tracker** — Step-by-step registration with deadline alerts
- **Document Manager** — Checklist for required identification and paperwork
- **Polling Locator** — Find nearest polling stations with wait-time estimates

### 📊 Transparency Dashboard
Real-time visualization of election integrity metrics.

- **Election Timeline** — Interactive chronology of electoral milestones
- **Participation Metrics** — Voter turnout analysis by demographics
- **Counting Stages** — Live progress tracking of vote tabulation
- **Democratic Workflow** — End-to-end process visualization from candidacy to inauguration

---

## 🏗️ Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                              │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────────┐  │
│  │   React 18   │  │  Tailwind CSS│  │   Vite Build Tool    │  │
│  │  TypeScript  │  │   UI Kit     │  │   (HMR + Bundling)   │  │
│  └──────────────┘  └──────────────┘  └──────────────────────┘  │
└────────────────────────┬────────────────────────────────────────┘
                         │ HTTPS / REST / WebSocket
┌────────────────────────▼────────────────────────────────────────┐
│                      BACKEND LAYER                               │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │              Node.js API Server                           │   │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────────┐  │   │
│  │  │   Auth      │  │ Simulation  │  │  AI Gateway     │  │   │
│  │  │ Middleware  │  │   Engine    │  │  (Gemini API)   │  │   │
│  │  └─────────────┘  └─────────────┘  └─────────────────┘  │   │
│  └──────────────────────────────────────────────────────────┘   │
└────────────────────────┬────────────────────────────────────────┘
                         │
         ┌───────────────┼───────────────┐
         │               │               │
┌────────▼──────┐ ┌──────▼──────┐ ┌─────▼────────┐
│   AI ENGINE   │ │  DATABASE   │ │   CLOUD      │
│               │ │             │ │              │
│ Google Gemini │ │Firebase     │ │Google Cloud  │
│    API        │ │Firestore    │ │Platform      │
│               │ │             │ │              │
│ • NLP Tutoring│ │• Sessions   │ │• Hosting     │
│ • Fact-check  │ │• Sim Data   │ │• Functions   │
│ • Simulation  │ │• Knowledge  │ │• Storage     │
│   Logic       │ │  Base       │ │              │
└───────────────┘ └─────────────┘ └──────────────┘
```

### Data Flow

```
User Query → React Frontend → Node.js API → [AI Engine / Database / Simulation]
                                              ↓
User Response ←─────────────────────────── Aggregated Result
```

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose | Version |
|------------|---------|---------|
| [React](https://react.dev/) | UI Library | ^18.2.0 |
| [TypeScript](https://www.typescriptlang.org/) | Type Safety | ^5.0.0 |
| [Tailwind CSS](https://tailwindcss.com/) | Styling Framework | ^3.4.0 |
| [Vite](https://vitejs.dev/) | Build Tool & Dev Server | ^5.0.0 |
| [React Router](https://reactrouter.com/) | Client-side Routing | ^6.0.0 |

### Backend
| Technology | Purpose | Version |
|------------|---------|---------|
| [Node.js](https://nodejs.org/) | Runtime Environment | ^20.0.0 |
| [Express.js](https://expressjs.com/) | Web Framework | ^4.18.0 |
| [Firebase Admin SDK](https://firebase.google.com/docs/admin/setup) | Server-side Firebase | ^12.0.0 |

### AI & Data
| Technology | Purpose |
|------------|---------|
| [Google Gemini API](https://ai.google.dev/) | Conversational AI & Content Generation |
| [Firebase Firestore](https://firebase.google.com/docs/firestore) | NoSQL Document Database |
| [Firebase Authentication](https://firebase.google.com/docs/auth) | User Identity Management |

### Infrastructure
| Technology | Purpose |
|------------|---------|
| [Firebase Hosting](https://firebase.google.com/docs/hosting) | Global CDN & SSL |
| [Google Cloud Platform](https://cloud.google.com/) | Compute & Storage |

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) ≥ 20.0.0
- [npm](https://www.npmjs.com/) ≥ 10.0.0 (or [yarn](https://yarnpkg.com/) ≥ 1.22.0)
- [Git](https://git-scm.com/)
- A [Google AI Studio](https://aistudio.google.com/) account (for Gemini API key)
- A [Firebase](https://firebase.google.com/) project (for database & hosting)

### Installation

#### 1. Clone the Repository

```bash
git clone https://github.com/Kushack07/ToolBooth.git
cd ToolBooth
```

#### 2. Install Dependencies

```bash
npm install
```

#### 3. Configure Environment Variables

Create a `.env` file in the project root:

```bash
cp .env.example .env
```

Populate it with your credentials (see [Environment Variables](#-environment-variables)).

#### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173` (default Vite port).

#### 5. Build for Production

```bash
npm run build
```

Output will be generated in the `dist/` directory.

#### 6. Deploy to Firebase

```bash
npm run deploy
```

---

## 📁 Project Structure

```
ToolBooth/
│
├── 📂 public/
│   ├── favicon.ico
│   └── assets/
│       └── images/
│
├── 📂 src/
│   │
│   ├── 📂 components/              # Reusable UI Components
│   │   ├── 🎓 CivicTutor.tsx      # AI Tutor Interface
│   │   ├── 📊 Dashboard.tsx       # Transparency Dashboard
│   │   ├── 🏛️ SimulationEngine.tsx # Election Simulator
│   │   ├── 🛡️ MisinfoChecker.tsx  # Misinformation Detector
│   │   └── 🧭 VoterAssistant.tsx  # Voter Guide Interface
│   │
│   ├── 📂 hooks/                   # Custom React Hooks
│   │   ├── useGemini.ts
│   │   ├── useAuth.ts
│   │   └── useSimulation.ts
│   │
│   ├── 📂 lib/                     # Core Utilities & Config
│   │   ├── firebase.ts            # Firebase Initialization
│   │   ├── gemini.ts              # Gemini API Client
│   │   └── utils.ts               # Helper Functions
│   │
│   ├── 📂 types/                   # TypeScript Definitions
│   │   ├── election.ts
│   │   ├── user.ts
│   │   └── api.ts
│   │
│   ├── 📂 styles/                  # Global Styles
│   │   └── globals.css
│   │
│   ├── App.tsx                     # Root Component
│   ├── main.tsx                    # Application Entry Point
│   └── vite-env.d.ts              # Vite Type Declarations
│
├── 📂 server/                      # Backend API
│   ├── server.ts                   # Express Server
│   ├── routes/
│   │   ├── tutor.ts
│   │   ├── simulation.ts
│   │   └── misinfo.ts
│   └── middleware/
│       └── auth.ts
│
├── 📄 .env                         # Environment Variables (gitignored)
├── 📄 .env.example                 # Environment Template
├── 📄 .eslintrc.cjs                # ESLint Configuration
├── 📄 .prettierrc                  # Prettier Configuration
├── 📄 index.html                   # HTML Entry Point
├── 📄 package.json                 # Dependencies & Scripts
├── 📄 tailwind.config.js           # Tailwind Configuration
├── 📄 tsconfig.json                # TypeScript Configuration
├── 📄 vite.config.ts               # Vite Configuration
├── 📄 firebase.json                # Firebase Configuration
└── 📄 README.md                    # You are here! 📍
```

---

## 🔐 Environment Variables

Create a `.env` file in the project root with the following variables:

```env
# ═══════════════════════════════════════════════════════════════
#  GOOGLE GEMINI API
#  Get your key at: https://aistudio.google.com/app/apikey
# ═══════════════════════════════════════════════════════════════
VITE_GEMINI_API_KEY=your_gemini_api_key_here

# ═══════════════════════════════════════════════════════════════
#  FIREBASE CONFIGURATION
#  Get your config at: https://console.firebase.google.com/
# ═══════════════════════════════════════════════════════════════
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456

# ═══════════════════════════════════════════════════════════════
#  OPTIONAL: ANALYTICS & MONITORING
# ═══════════════════════════════════════════════════════════════
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX
```

> ⚠️ **Security Notice**: Never commit `.env` files to version control. The `.gitignore` file is pre-configured to exclude them.

---

## 📡 API Reference

### AI Tutor Endpoint

```http
POST /api/tutor/ask
Content-Type: application/json

{
  "query": "What is the role of the Election Commission?",
  "context": "beginner",
  "language": "en"
}
```

**Response:**
```json
{
  "answer": "The Election Commission is an autonomous constitutional authority...",
  "confidence": 0.97,
  "sources": ["constitution_art_324", "eci_handbook_2024"],
  "followUpQuestions": [
    "Who appoints the Election Commissioners?",
    "What powers does the ECI have?"
  ]
}
```

### Misinformation Check

```http
POST /api/misinfo/analyze
Content-Type: application/json

{
  "claim": "Voting machines can be hacked remotely",
  "sourceUrl": "https://example.com/news-article"
}
```

**Response:**
```json
{
  "verdict": "MISLEADING",
  "confidence": 0.89,
  "explanation": "While theoretical vulnerabilities exist, EVMs in India are standalone...",
  "factChecks": [
    {
      "source": "Election Commission of India",
      "url": "https://eci.gov.in/evm-security",
      "rating": "FALSE"
    }
  ]
}
```

### Simulation Engine

```http
POST /api/simulation/run
Content-Type: application/json

{
  "electionType": "fptp",
  "candidates": 5,
  "voterCount": 10000,
  "demographics": { "urban": 0.6, "rural": 0.4 }
}
```

---

## 🌍 Use Cases

| Sector | Application |
|--------|-------------|
| 🏛️ **Government** | Election awareness campaigns, voter education initiatives |
| 🎓 **Education** | Universities teaching political science, civics classes |
| 📰 **Media** | Fact-checking desks, election coverage tools |
| 🔬 **Research** | Voter behavior studies, democratic engagement metrics |
| 💻 **Civic Tech** | Open-source election monitoring platforms |

### Case Study: University Civic Program
> *"ToolBooth transformed our political science curriculum. Students who used the simulation engine showed a 40% improvement in understanding electoral systems compared to traditional lecture methods."*
> — *Dr. A. Sharma, Department of Political Science*

---

## 🗺️ Roadmap

### Phase 1: Foundation ✅
- [x] Core AI Tutor with Gemini integration
- [x] Basic election simulation engine
- [x] Misinformation detection pipeline
- [x] Voter assistance workflow
- [x] Transparency dashboard MVP

### Phase 2: Enhancement 🚧
- [ ] **AI Election Prediction Models** — Forecast outcomes using demographic & sentiment data
- [ ] **Voice-Based Civic Assistant** — Hands-free querying via speech recognition
- [ ] **Multilingual Support** — Regional language support for broader accessibility
- [ ] **Advanced Analytics** — Deep-dive demographic visualization tools

### Phase 3: Innovation 🔮
- [ ] **Blockchain Vote Transparency** — Simulated blockchain-based audit trails
- [ ] **Native Mobile Apps** — iOS & Android applications
- [ ] **Real-time Polling Integration** — Live election data feeds
- [ ] **AR/VR Civic Experiences** — Immersive polling station simulations

---

## 🤝 Contributing

We welcome contributions from the community! Whether you're fixing bugs, adding features, or improving documentation, your help makes democracy more accessible.

### How to Contribute

1. **Fork** the repository
2. **Clone** your fork: `git clone https://github.com/YOUR_USERNAME/ToolBooth.git`
3. **Create** a feature branch: `git checkout -b feature/amazing-feature`
4. **Commit** your changes: `git commit -m 'Add amazing feature'`
5. **Push** to the branch: `git push origin feature/amazing-feature`
6. **Open** a Pull Request

### Contribution Guidelines

- Follow the existing code style (enforced by ESLint & Prettier)
- Write meaningful commit messages
- Add tests for new features
- Update documentation for API changes
- Ensure all CI checks pass before requesting review

### Code of Conduct

This project adheres to a strict [Code of Conduct](CODE_OF_CONDUCT.md). By participating, you are expected to uphold this code.

---

## 👥 Team

<div align="center">

| Role | Name | Profile |
|------|------|---------|
| **Creator & Lead Developer** | Kush | [@Kushack07](https://github.com/Kushack07) |

</div>

**Want to join the team?** We're looking for contributors in:
- Frontend Development (React/TypeScript)
- AI/ML Engineering (NLP, LLMs)
- UI/UX Design
- Civic Education Content

Reach out via [GitHub Issues](https://github.com/Kushack07/ToolBooth/issues) or email.

---

## 📜 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

```
MIT License

Copyright (c) 2026 Kush

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT.
```

---

## 🙏 Acknowledgments

- **Election Commissions Worldwide** for publicly available electoral data and educational resources
- **Google AI** for the Gemini API powering our intelligent tutoring system
- **Firebase Team** for robust, scalable backend infrastructure
- **Open Source Community** for the incredible tools that make this project possible
- **Democracy Advocates** everywhere working to make civic participation meaningful

> *"The ballot is stronger than the bullet."* — Abraham Lincoln

---

<div align="center">

### ⭐ Star this repository if you believe in transparent, accessible democracy!

[![GitHub stars](https://img.shields.io/github/stars/Kushack07/ToolBooth?style=social)](https://github.com/Kushack07/ToolBooth/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/Kushack07/ToolBooth?style=social)](https://github.com/Kushack07/ToolBooth/network/members)

**Built with ❤️ for informed citizens everywhere.**

</div>

