# Sarvam-M Chat App 🇮🇳🤖

A full-stack, ChatGPT-style web interface for interacting with **Sarvam-M**, a 2B parameter large language model developed by Sarvam AI. 

This application provides a clean, responsive UI with persistent chat history, markdown support (tables & code blocks), and a toggle for Sarvam-M's "reasoning" capabilities.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-61DAFB.svg)
![Node](https://img.shields.io/badge/Backend-Node.js%20%2B%20Express-339933.svg)

## ✨ Features

- **💬 Chat Interface**: Clean, dark-mode UI inspired by standard AI chat apps.
- **🧠 Thinking Mode**: Toggle "Reasoning" on/off. When enabled, it sets `reasoning_effort: "medium"`, allowing the model to solve complex logic and math problems better.
- **📜 Chat History**: Automatically saves conversations to browser `localStorage`. Sidebar includes "New Chat" and "Delete" functionality.
- **📝 Markdown Support**: Renders bold text, code blocks, lists, and **tables** correctly using `react-markdown` and `remark-gfm`.
- **📱 Responsive**: Works on desktop and mobile (with a collapsible sidebar).

## 🛠️ Tech Stack

### Frontend
- **React** (Vite)
- **Axios** (API requests)
- **React Markdown** & **Remark GFM** (Text rendering)
- **CSS3** (Custom responsive styling)

### Backend
- **Node.js** & **Express**
- **Cors** (Cross-Origin Resource Sharing)
- **Dotenv** (Environment variable management)

## 🚀 Getting Started

### Prerequisites
1. **Node.js** installed on your machine.
2. A **Sarvam AI API Key**. Get one [here](https://dashboard.sarvam.ai/).

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/sarvam-m-chat-app.git
cd sarvam-m-chat-app
```

### 2. Backend Setup
Navigate to the server folder, install dependencies, and configure your API key.

```bash
cd server
npm install
```

Create a `.env` file in the `server` directory:
```bash
# server/.env
SARVAM_API_KEY=your_actual_api_key_here
PORT=5000
```

Start the backend server:
```bash
npm start
# Output: Server running on http://localhost:5000
```

### 3. Frontend Setup
Open a new terminal, navigate to the client folder, and start the React app.

```bash
cd client
npm install
npm run dev
```

Click the link provided in the terminal (usually `http://localhost:5173`) to open the app.

## 📂 Project Structure

```
sarvam-m-chat-app/
├── server/             # Backend (Express)
│   ├── server.js       # API proxy to Sarvam AI
│   ├── package.json
│   └── .env            # Store your API Key here
└── client/             # Frontend (React + Vite)
    ├── src/
    │   ├── App.jsx     # Main chat logic & UI
    │   ├── App.css     # Styling
    │   └── main.jsx
    └── package.json
```

## 🧩 Usage Guide

1. **Standard Chat**: Just type and hit Enter. Good for general queries and translations (Sarvam-M excels at Indian languages).
2. **Thinking Mode**: Check the box at the top right. Use this for math riddles, logical puzzles, or step-by-step planning.
3. **Manage History**: Click a chat in the sidebar to switch context. Click the **×** to delete a specific conversation.

## 🤝 Contributing

Contributions are welcome! Feel free to open an issue or submit a pull request if you want to add features like:
- Voice input/output (TTS/STT).
- Syntax highlighting for code blocks.
- User authentication.