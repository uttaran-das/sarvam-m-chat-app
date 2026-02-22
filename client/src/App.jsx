import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import './App.css';

function App() {
  // --- State Management ---
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem('sarvam_chats');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [thinkingMode, setThinkingMode] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // For mobile/toggle
  const bottomRef = useRef(null);

  // --- Effects ---

  // Save to LocalStorage whenever chats change
  useEffect(() => {
    localStorage.setItem('sarvam_chats', JSON.stringify(chats));
  }, [chats]);

  // Create a new chat on first load if none exist
  useEffect(() => {
    if (chats.length === 0) {
      createNewChat();
    } else if (!activeChatId) {
      setActiveChatId(chats[0].id);
    }
  }, []);

  // Scroll to bottom when messages change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chats, activeChatId]);

  // --- Helper Functions ---

  const generateId = () => Date.now().toString(36) + Math.random().toString(36).substr(2);

  const createNewChat = () => {
    const newChat = {
      id: generateId(),
      title: 'New Chat',
      messages: [{ role: 'system', content: 'You are a helpful assistant powered by Sarvam-M.' }],
      createdAt: new Date().toISOString()
    };
    setChats([newChat, ...chats]); // Add to top
    setActiveChatId(newChat.id);
    setIsSidebarOpen(false); // On mobile, close sidebar after picking new chat
  };

  const deleteChat = (e, id) => {
    e.stopPropagation(); // Prevent triggering chat selection
    const updatedChats = chats.filter(chat => chat.id !== id);
    setChats(updatedChats);
    if (activeChatId === id) {
      setActiveChatId(updatedChats.length > 0 ? updatedChats[0].id : null);
      if (updatedChats.length === 0) createNewChat();
    }
  };

  const getActiveChat = () => chats.find(c => c.id === activeChatId) || chats[0];

  const sendMessage = async () => {
    if (!input.trim()) return;

    const currentChat = getActiveChat();
    const userMessage = { role: 'user', content: input };
    
    // 1. Update UI immediately with user message
    const updatedMessages = [...currentChat.messages, userMessage];
    
    // 2. Update specific chat in state
    const updatedChats = chats.map(chat => {
      if (chat.id === activeChatId) {
        // If it's the first user message, update the title
        const title = chat.messages.length === 1 ? input.slice(0, 30) + '...' : chat.title;
        return { ...chat, title, messages: updatedMessages };
      }
      return chat;
    });
    
    setChats(updatedChats);
    setInput('');
    setLoading(true);

    try {
      const response = await axios.post('http://localhost:5000/api/chat', {
        messages: updatedMessages.map(({ role, content }) => ({ role, content })),
        thinkingMode
      });

      const botMessage = response.data.choices[0].message;

      // 3. Add bot response to state
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, botMessage] };
        }
        return chat;
      }));

    } catch (error) {
      console.error("Error:", error);
      const errorMsg = { role: 'assistant', content: "Error: Could not connect to Sarvam AI." };
      setChats(prevChats => prevChats.map(chat => {
        if (chat.id === activeChatId) {
          return { ...chat, messages: [...chat.messages, errorMsg] };
        }
        return chat;
      }));
    } finally {
      setLoading(false);
    }
  };

  const activeMessages = getActiveChat()?.messages || [];

  return (
    <div className="app-container">
      {/* --- Sidebar --- */}
      <div className={`sidebar ${isSidebarOpen ? 'open' : 'closed'}`}>
        <div className="sidebar-header">
            <button className="new-chat-btn" onClick={createNewChat}>
                + New Chat
            </button>
        </div>
        <div className="history-list">
            {chats.map(chat => (
                <div 
                    key={chat.id} 
                    className={`history-item ${chat.id === activeChatId ? 'active' : ''}`}
                    onClick={() => {
                        setActiveChatId(chat.id);
                        // On mobile, auto-close sidebar when selecting
                        if (window.innerWidth < 768) setIsSidebarOpen(false);
                    }}
                >
                    <span className="chat-title">{chat.title}</span>
                    <button 
                        className="delete-btn"
                        onClick={(e) => deleteChat(e, chat.id)}
                        title="Delete Chat"
                    >
                        ×
                    </button>
                </div>
            ))}
        </div>
      </div>

      {/* --- Main Chat Area --- */}
      <div className="main-content">
        <header className="chat-header">
            <div className="header-left">
                <button className="menu-toggle" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
                    ☰
                </button>
                <h2>{getActiveChat()?.title || 'Sarvam-M'}</h2>
            </div>
            <div className="toggle-container">
                <label>
                    <input 
                        type="checkbox" 
                        checked={thinkingMode} 
                        onChange={(e) => setThinkingMode(e.target.checked)} 
                    />
                    Thinking Mode
                </label>
            </div>
        </header>

        <div className="chat-window">
            {activeMessages.filter(m => m.role !== 'system').map((msg, index) => (
            <div key={index} className={`message ${msg.role}`}>
                <div className="message-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{msg.content}</ReactMarkdown>
                </div>
            </div>
            ))}
            {loading && <div className="message assistant"><div className="typing-indicator">Sarvam is thinking...</div></div>}
            <div ref={bottomRef} />
        </div>

        <div className="input-area">
            <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
            placeholder="Type a message..."
            disabled={loading}
            />
            <button className="send-btn" onClick={sendMessage} disabled={loading || !input.trim()}>
            ➤
            </button>
        </div>
      </div>
    </div>
  );
}

export default App;