# 🌐 Jankalyan AI

> ⚠️ This application is designed to **run locally only** and is **not intended for public deployment**.

**Jankalyan AI** is a privacy-first, AI-powered public welfare assistance system that helps citizens understand government schemes and welfare information using natural language.

The system does **not require login**, uses **no database**, and ensures that **no user data is stored permanently**.

---

## 📌 Problem Statement

Citizens often struggle to:
- Discover relevant government schemes
- Understand eligibility criteria and benefits
- Trust digital platforms that store personal data

Most existing platforms require authentication or store user information, creating privacy concerns.

---

## 💡 Solution

**Jankalyan AI** provides:
- AI-based guidance for welfare-related queries
- Complete anonymity for users
- Session-based interaction with instant data deletion

All processing happens locally, and data exists only for the active session.

---

## ✨ Key Features

- 🤖 AI chatbot powered by **Google Gemini API**
- 🏛 Guidance on government schemes & welfare programs
- 🧠 Session-based temporary data handling
- 🗑 One-click **End Session** to clear all data
- 🔒 No login, no database, no permanent storage
- 💻 Runs entirely on local machine

---

## 🛠 Tech Stack

### Frontend
- React (Vite)
- Tailwind CSS
- JavaScript (ES6+)

### Backend
- Node.js
- Express.js

### AI / NLP
- Google Gemini API

### Data Handling
- In-memory / session-based storage
- Data cleared on session termination

---

## 🔄 Application Workflow

1. User runs the application locally
2. User enters a welfare-related query
3. Frontend sends the request to backend API
4. Backend forwards the query to Gemini API
5. AI response is returned to the frontend
6. Response is stored temporarily in session memory
7. User clicks **End Session**
8. All session data is cleared immediately

---

## 🔐 Privacy & Data Policy

- ❌ No database
- ❌ No authentication
- ❌ No permanent data storage
- ✅ Session-only in-memory data
- 🗑 Manual session termination available

This ensures a **strict privacy-first experience**.

---

## ⚙️ Local Setup

### Clone Repository
```bash
git clone <repository-url>
cd project-root
