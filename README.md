<div align="center">
  <img src="https://raw.githubusercontent.com/Vignesh-P1207/NeuralNest/main/frontend/public/favicon.svg" alt="NeuralNest Logo" width="120" />
  
  # 🧠 NeuralNest
  
  **The Future of Cognitive Cartography**

  [![Hackathon Submission](https://img.shields.io/badge/Hackathon-Submission-blueviolet?style=for-the-badge)](https://github.com/Vignesh-P1207/NeuralNest)
  [![Neo4j](https://img.shields.io/badge/Neo4j-Graph_DB-blue?style=for-the-badge&logo=neo4j)](https://neo4j.com/)
  [![Sarvam AI](https://img.shields.io/badge/Sarvam-Voice_AI-FF9900?style=for-the-badge)](https://www.sarvam.ai/)
  [![React](https://img.shields.io/badge/React-Frontend-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
  [![License: MIT](https://img.shields.io/badge/License-MIT-success?style=for-the-badge)](https://opensource.org/licenses/MIT)

  *NeuralNest maps your mind — transforming ephemeral emotions, habitual behaviors, and hidden triggers into a living, interconnected knowledge graph that unlocks deep cognitive insights.*

</div>

<hr />

## 🌌 The Vision

In the era of hyper-connectivity, our internal states remain fragmented across static journals and disconnected health apps. Traditional mental health tracking is flat, retrospective, and devoid of context. 

**NeuralNest** revolutionizes this space by acting as a **Personal Cognitive Health Companion**. It doesn't just log data; it connects the dots. By leveraging multi-modal inputs—including **regional language voice processing** and **real-time facial expression analysis**—NeuralNest builds a dynamic topological map of your psyche. 

We reveal the invisible patterns of your life: *“Your cognitive load spikes 85% of the time when sleep drops below 6 hours, primarily on Tuesdays.”*

---

## ⚡ Core Innovations

| Feature | Description | Underlying Technology |
| :--- | :--- | :--- |
| **🎙️ Voice Check-in (Indic Languages)** | Express yourself naturally in local dialects. | **Sarvam AI** (NLP & Entity Extraction) |
| **👁️ Real-time Biometric Scanning** | Passively detects micro-expressions and emotion states. | **Face-API.js** (Edge-based Neural Nets) |
| **🕸️ Living Mind Map** | A beautiful, force-directed graph visualizing your emotional landscape. | **React / Force Graph** |
| **🧠 Cognitive Pattern Recognition** | Deep traversal algorithms uncover hidden behavioral triggers. | **Neo4j AuraDB** (Graph Database) |
| **📱 Omni-Channel Experience** | Seamlessly integrated across web and native mobile interfaces. | **Vite + React / React Native** |

---

## 🧬 System Architecture & Graph Topology

NeuralNest abandons relational tables for a native **Graph Data Model**, which perfectly mimics the associative nature of human memory and cognition.

### The Neural Ontology
```cypher
(User)-[:EXPERIENCED]->(MoodEvent {emotion, intensity, timestamp})
(MoodEvent)-[:TRIGGERED_BY]->(Habit {name, category})
(MoodEvent)-[:OCCURRED_AFTER]->(SleepLog {hours, quality})
(MoodEvent)-[:TAGGED]->(Emotion {label})
(Emotion)-[:LEADS_TO]->(Emotion)
```

### High-Level Flow
1. **Input Layer**: Web/Mobile interfaces capture Voice (Sarvam API) and Facial Micro-expressions (Face-API.js).
2. **Processing Node**: Node.js backend sanitizes and extracts entities (Triggers, Habits, Sleep).
3. **Graph Engine**: Neo4j dynamically links new nodes to historical data, adjusting relationship weights.
4. **Visualization Layer**: The frontend pulls Cypher queries to render the ever-evolving mind map.

---

## 🚀 Deployment Protocol

To instantiate NeuralNest in your local environment, follow the initiation sequence below.

### Prerequisites
- [Node.js](https://nodejs.org/en/) (v18+ recommended)
- [Neo4j AuraDB](https://neo4j.com/cloud/platform/aura-graph-database/) Instance
- [Sarvam AI](https://sarvam.ai/) API Key

### 1. Backend Ignition
```bash
# Clone the nexus
git clone https://github.com/Vignesh-P1207/NeuralNest.git
cd NeuralNest/backend

# Install dependencies
npm install

# Configure environment (Create a .env file based on .env.example)
# NEO4J_URI=neo4j+s://...
# NEO4J_USER=...
# NEO4J_PASSWORD=...
# SARVAM_API_KEY=...

# Synthesize initial cognitive data
node seed.js

# Launch the core
npm start
```

### 2. Frontend Interface
```bash
# In a new terminal, initialize the Web Interface
cd ../frontend
npm install
npm run dev
# The interface will be broadcasted to http://localhost:5173
```

### 3. Mobile Subsystem (Optional)
```bash
# Initialize the Native Application
cd ../neuralnest-mobile
npm install
npx expo start
```

---

## 🛡️ Hackathon Directives

This repository is submitted as a demonstration of **Next-Generation Consumer AI & Graph Technology**. 

**Focus Areas:**
- **AI/ML Integration:** Real-time edge inference for face scanning + cloud-based NLP for voice.
- **Data Engineering:** Utilizing Graph Databases (Neo4j) for complex pattern matching rather than traditional SQL/NoSQL.
- **UX/UI Design:** "Tech-Grimoire" aesthetic with glassmorphism and fluid physics-based graph animations.

<br />

<div align="center">
  <i>"Understand your mind. Master your reality."</i>
  <br><br>
  <b>Built by Team NeuralNest</b>
</div>
