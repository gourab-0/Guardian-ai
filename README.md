<div align="center">
  <img src="https://img.shields.io/badge/GUARDIAN-AI-081526?style=for-the-badge&logo=shield&logoColor=10b981" alt="Guardian AI Logo" />

  # Guardian AI
  **Next-Generation Threat & Crisis Response Dashboard**

  <p align="center">
    <a href="#about-the-project">About</a> •
    <a href="#features">Features</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#architecture">Architecture</a>
  </p>

  [![Next.js](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-18-61DAFB?style=flat-square&logo=react&logoColor=black)](https://reactjs.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
</div>

---

## 🛡️ About The Project

**Guardian AI** is a state-of-the-art frontend command center designed for monitoring, forecasting, and neutralizing systemic cyber threats. Built with a premium "glassmorphism" aesthetic, it provides distinct, customized interfaces tailored for **Individual Creators**, **Enterprise Corporations**, and **Federal Government Agencies**.

Whether you're tracking everyday anomalies or activating National Crisis Protocols, Guardian AI delivers data with clarity, speed, and authority.

### Design Philosophy
The UI is driven by a deep, technical aesthetic combining frosted glass overlays (`backdrop-blur-xl`), vibrant neon accents (green for nominal, red for critical), and smooth micro-interactions. It's built to look not just like a dashboard, but like a high-tech cinematic interface.

---

## ✨ Key Features

- 🎭 **Segment-Based Routing:** Seamlessly switches context between Standard and Government modes based on the user's selected subscription tier.
- 🔮 **Neural Anomaly Detection (NAD):** Real-time visualization of systemic baseline deviations and zero-day threat velocity.
- ⚡ **AI-Recommended Playbooks:** Actionable, automated response protocols allowing operators to approve, reject, or auto-execute mitigation strategies.
- 🚨 **Crisis Command Activation:** A dedicated "Priority Zero" modal that shifts the entire system state into high-alert mode, syncing with national databases.
- 💎 **Premium Glassmorphism UI:** Floating navbars, dynamic island-style indicators, and highly readable high-contrast elements even over complex charts.
- 📊 **Temporal Threat Projections:** Predictive modeling visualizations that forecast incident escalation risk over the next 60 minutes.

---

## 🛠️ Tech Stack

This project is built using modern web development standards for maximum performance and type safety:

* **Framework:** [Next.js 14](https://nextjs.org/) (App Router)
* **Library:** [React](https://reactjs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/)
* **State Management:** [Zustand](https://zustand-demo.pmnd.rs/) (Lightweight, un-opinionated state management)
* **Styling:** [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS framework)
* **Animations:** [Framer Motion](https://www.framer.com/motion/)
* **Data Visualization:** [Recharts](https://recharts.org/)
* **Icons:** [Lucide React](https://lucide.dev/)

---

## 🚀 Getting Started

To get a local copy up and running, follow these simple steps.

### Prerequisites

You need Node.js (v18 or higher) and npm (or pnpm/yarn) installed.

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/guardian-ai.git
   ```

2. **Navigate to the project directory**
   ```bash
   cd guardian-ai-dashboard
   ```

3. **Install NPM packages**
   ```bash
   npm install
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open the application**
   Open [http://localhost:3000](http://localhost:3000) in your browser. 

*Note: The application is entirely frontend-driven. No external databases or backend services are required to experience the UI and simulated state.*

---

## 🏗️ Architecture

* `app/page.tsx`: The root Landing & Pricing Page. Handles plan selection and initialization.
* `app/dashboard/page.tsx`: The main Dashboard layout container, lazily loading heavy visualization components.
* `lib/store.ts`: The central Zustand store managing global UI state (`dashboardMode`, `activeTab`, `crisisModeActive`).
* `components/dashboard/`: Core visualization and interaction components for the standard tier.
* `components/government/`: High-clearance components specific to the Government tier (e.g., Audit Logs, Role Access Bar).
* `components/layout/`: Shared structural components like the floating Glassmorphism Navbar and Sidebar.

---

## 🔒 License

Distributed under the MIT License. See `LICENSE` for more information.

---

<div align="center">
  <sub>Built with precision for the next generation of security operations.</sub>
</div>
