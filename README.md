# 🧠 NeuralNest

*NeuralNest maps your mind — turning daily emotions, habits, and triggers into a living knowledge graph that helps you understand and improve your mental wellbeing.*

## 🎯 Problem Statement
Mental health apps today are **flat and forgettable** — they log your mood but never connect the dots. They can't tell you that your anxiety spikes every Monday after poor sleep, or that your productivity crashes when you skip exercise. People journal without insight. Therapy is expensive. The pattern recognition that would actually help never happens.

## 💡 Solution
NeuralNest is a **personal cognitive health companion** that:
- Accepts **voice or text check-ins** in Indian regional languages (powered by Sarvam AI)
- Builds a **living knowledge graph** of your moods, events, habits, sleep, and triggers (powered by Neo4j AuraDB)
- Surfaces **pattern insights** like *"You feel anxious 80% of the time after less than 6hrs of sleep"*
- Delivers a **beautiful mobile-first web experience** with a "tech-grimoire" aesthetic

## 🛠️ Tech Stack

| Layer | Tool | Purpose |
|---|---|---|
| Frontend | **React / Vite** | Mobile-first web app, Force-directed graph visualizations |
| AI + Voice | **Sarvam AI** | Regional language voice journaling & NLP entity extraction |
| Database | **Neo4j AuraDB** | Knowledge graph of moods, triggers, habits, and relationships |
| Backend | **Node.js / Express** | REST API layer handling audio processing and Neo4j queries |

## 🔗 Graph Data Model (Neo4j Schema)

```
(User)-[:EXPERIENCED]->(MoodEvent {emotion, intensity, timestamp})
(MoodEvent)-[:TRIGGERED_BY]->(Habit {name, category})
(MoodEvent)-[:OCCURRED_AFTER]->(SleepLog {hours, quality})
(MoodEvent)-[:TAGGED]->(Emotion {label})
(Emotion)-[:LEADS_TO]->(Emotion)
```

## 🚀 Running the Project

### Prerequisites
- Node.js
- Neo4j AuraDB instance
- Sarvam AI API Key

### Setup
1. Clone the repository and navigate into the `backend` directory.
2. Install dependencies: `npm install`
3. Copy `.env.example` or create a `.env` file with your credentials:
   ```
   NEO4J_URI=neo4j+s://...
   NEO4J_USER=...
   NEO4J_PASSWORD=...
   SARVAM_API_KEY=...
   ```
4. Seed the database with 2 weeks of demo data: `node seed.js`
5. Start the backend: `npm start`
6. In a new terminal, navigate to `frontend`.
7. Install dependencies: `npm install`
8. Start the frontend: `npm run dev`
9. Open `http://localhost:5173` in a mobile emulator or browser (sized to a phone screen).

## 🌟 Core Features
1. **🎙️ Voice Check-in**: Record your voice and let Sarvam AI extract the entities.
2. **🕸️ Live Mind Map**: Visual graph of your emotional world that updates in real-time.
3. **📊 Pattern Insights**: Actionable summaries based on Neo4j graph traversal.

## 👥 Hackathon Team
- Frontend Dev & Design
- Backend Dev & Graph Architect
- AI & NLP Specialist
