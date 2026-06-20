# 🤖 SupportSphere AI

An AI-powered customer support chatbot built with Next.js, NLP intent classification, and Google Gemini AI.

SupportSphere AI provides intelligent, context-aware customer support conversations with a modern responsive interface and real-time AI responses.

---

## 🚀 Live Demo

https://support-sphere-ai-zeta.vercel.app/

---

## ✨ Features

- 🤖 AI-powered customer support assistant
- 🧠 NLP Intent Classification using Natural.js
- 💬 Context-aware conversations
- 📦 Order Tracking Assistance
- ↩️ Returns & Refund Guidance
- 🚚 Shipping Information Support
- 💳 Payment Query Handling
- 📱 Fully Responsive Design
- 💾 Chat History Persistence (Local Storage)
- ⚡ Real-time Gemini AI Responses
- 🛡️ Graceful API Error Handling

---

## 🛠️ Tech Stack

### Frontend
- Next.js 15
- React
- TypeScript
- Tailwind CSS

### AI & NLP
- Google Gemini AI
- Natural.js (Naive Bayes Classifier)

### Deployment
- Vercel

---

## 📂 Project Structure

```bash
app/
├── api/
│   └── chat/
│       └── route.ts
├── page.tsx

components/
└── CustomerChatbot.tsx

lib/
├── classifier.ts
└── intents.ts
```

---

## 🧠 How It Works

1. User sends a message.
2. Natural.js classifies the intent.
3. Conversation history is passed to Gemini AI.
4. Gemini generates a context-aware response.
5. Response is displayed in the chat interface.
6. Chat history is saved locally for continuity.

---

## 🔮 Example Intents

- Order Tracking
- Returns & Refunds
- Shipping Information
- Payment Methods
- General Customer Support

---

## ⚠️ Fallback Handling

If the Gemini API becomes unavailable or usage limits are reached, the chatbot gracefully informs users instead of crashing.

Example:

```text
⚠️ AI responses are temporarily unavailable due to API limits. Please try again later.
```

---

## 💻 Local Setup

Clone the repository:

```bash
git clone https://github.com/Pragatigupta2508/SupportSphere-AI.git
```

Navigate to the project:

```bash
cd SupportSphere-AI
```

Install dependencies:

```bash
npm install
```

Create a `.env.local` file:

```env
GEMINI_API_KEY=your_api_key_here
```

Run the development server:

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

---

## 👩‍💻 Author

**Pragati Gupta**

B.Tech CSE (AI) Student  
KIET Deemed to be University

- GitHub: https://github.com/Pragatigupta2508
- LinkedIn: [https://linkedin.com/in/pragatigupta2508](https://www.linkedin.com/in/pragati-gupta-632b45335/)

---

## ⭐ Future Improvements

- Multi-language support
- Voice-based interactions
- CRM integration
- Authentication system
- Live agent handoff
- Analytics dashboard

---

✨ Crafted with Next.js, NLP, and Gemini AI by Pragati Gupta.
