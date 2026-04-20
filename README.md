🚀 AI Career Advisor

AI Career Advisor is a product-style web application that simulates an intelligent assistant for career-related queries.
It provides structured, explainable, and actionable responses instead of simple chatbot replies.

---

🌟 Features

- 💬 Ask Career Questions
  Example:
  
  - “Should I learn React or Java?”
  - “What is the roadmap for frontend development?”

- ⚙️ Realistic Response States
  
  - ⏳ Processing (Analyzing…)
  - ✅ Completed Response
  - ❌ Error Handling

- 📊 Structured Results
  
  - Summary
  - Key Insights
  - Recommendation

- 🎯 Confidence Indicator
  
  - Shows how reliable the response is
  - Lower confidence for AI-only fallback

- 🔍 Explanation Layer
  
  - Explains how the result was generated
  - Improves transparency and trust

- 📂 Data Transparency
  
  - Displays internal dataset used for reasoning

- ⚡ Next Actions
  
  - Compare Skills
  - View Roadmap
  - Ask Follow-up Questions

---

🧠 How It Works

User Query
   ↓
Topic Detection
   ↓
If data exists → JSON Dataset + AI Logic
Else → AI-only fallback
   ↓
Structured Response
   ↓
User can take next actions

---

🏗️ Tech Stack

- Frontend: React (Vite)
- State Management: React Hooks
- HTTP / Logic: Custom Mock AI Service
- Styling: Basic CSS / Inline styles

---

🤖 AI Simulation

Due to API limitations, this project uses a mock AI service to simulate real AI behavior.

The system:

- Combines structured JSON data with simulated AI reasoning
- Returns:
  - Summary
  - Insights
  - Confidence score
  - Explanation

This approach demonstrates how real-world AI systems provide explainable and reliable outputs.

---

📦 Sample Dataset

react: {
  demand: "High",
  salary: "6-12 LPA",
  growth: "Fast"
}

---

⚡ Actions Explained

- Compare Skills
  Allows users to compare technologies (e.g., React vs Angular)

- View Roadmap
  Provides a step-by-step learning path

- Ask Follow-up
  Enables users to continue the conversation with contextual queries

---

🚀 Getting Started

1. Install dependencies

npm install

2. Run the project

npm run dev

---

🎯 Key Highlights

- Designed as a real product experience, not a demo
- Combines data + AI logic
- Handles uncertainty with confidence scores
- Provides clear explanations and next steps
- Supports dynamic interaction through follow-ups

---

🔮 Future Improvements

- Integrate real AI APIs (Gemini / OpenAI)
- Add real-time job market data
- Improve UI with charts and analytics
- Add conversation history

---

👨‍💻 Author

Raj Tiwari
Frontend Developer | Aspiring Full Stack Engineer

---

📌 Note

This project focuses on user experience, explainability, and system design by simulating how modern AI-powered applications work in real-world scenarios.

---
