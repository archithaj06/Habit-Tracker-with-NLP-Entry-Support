# 📝 NLP Habit Tracker
A smart habit tracker that uses **Google Gemini AI** to turn natural language notes into structured daily logs, synced in real-time with **Firebase**.



## 🚀 Features
* **AI-Powered Logging**: Type "Ran 5km at 6am" and let Gemini extract the habit, amount, and time automatically.
* **Real-time Sync**: Instant updates across devices using Firebase Firestore listeners.
* **Smart Progress**: AI-generated summaries of your weekly consistency.

## 🛠️ Tech Stack
* **Frontend**: Next.js 16 (App Router), Tailwind CSS
* **AI Engine**: Google Gemini 3 Flash (Unified Gen AI SDK)
* **Backend**: Firebase (Firestore & Authentication)
* **Deployment**: Vercel

## ⚙️ Local Setup
1. Clone the repo: `git clone [your-repo-link]`
2. Install dependencies: `npm install`
3. Create a `.env.local` file with your keys:
   ```text
   GEMINI_API_KEY=your_key_here
   NEXT_PUBLIC_FIREBASE_API_KEY=your_key_here
   ...
