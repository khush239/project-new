# AI Expense Tracker

A full-stack expense tracking app that uses AI to parse natural language input.

Built by: **[Your Name]**
Time to build: **< 2 hours** (with AI assistance)

## 🎥 Demo

*(Add your screen recording link here)*

## 🛠️ Tech Stack

- **Mobile:** React Native, Expo, TypeScript
- **Backend:** Node.js, Express, TypeScript
- **Database:** SQLite
- **AI:** Google Gemini API (gemini-1.5-flash)

## 🚀 Setup Instructions

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI
- Google Gemini API Key

### Backend
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your AI_API_KEY
npm run dev
```

### Mobile
```bash
cd mobile
npm install
npx expo start
# Press 'a' for Android, 'i' for iOS, or scan QR code
```

## 📁 Project Structure

- `backend/src/services/aiService.ts`: Core AI integration logic using Groq API.
- `backend/src/database/db.ts`: SQLite database connection and schema.
- `mobile/src/screens/ExpenseTrackerScreen.tsx`: Main UI screen.
- `mobile/src/services/api.ts`: API client for communicating with backend.

## 🤖 AI Prompt Design

I used a system prompt that enforces strict JSON output and handles categorization rules.

**System Prompt Used:**
```text
You are an expense parser. Extract expense information from natural language input.
RULES:
1. Extract the amount as a number (no currency symbols)
Default currency is INR unless explicitly mentioned.
Categorize into EXACTLY one of: Food & Dining, Transport, Shopping, Entertainment, Bills & Utilities, Health, Travel, Other.
...
RESPOND ONLY WITH VALID JSON.
```

**Why this approach:**
I used a strict "Role-based" system prompt to ensure the AI acts purely as a parser. By explicitly defining the categories and the JSON format in the system rules, I minimized the risk of hallucinations and ensured the response could be directly `JSON.parse`'d by the backend.

## ⏱️ Time Breakdown

| Task | Time |
|------|------|
| Setup | 10 min |
| Backend & DB | 25 min |
| AI Integration | 10 min |
| Mobile App | 30 min |
| Testing & Polish | 20 min |
| **Total** | **~1 hour 35 min** |

## 🔮 What I'd Add With More Time

- [ ] Edit expense functionality
- [ ] Monthly spending charts/visualization
- [ ] Authentication (Login/Signup)

## 📝 AI Tools Used

- **Google Deepmind Agent**: Used for generating boilerplate code, debugging errors, and implementing the full-stack architecture.

## 📜 License

MIT - Feel free to use this for your own projects!
