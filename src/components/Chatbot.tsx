// src/components/Chatbot.tsx

import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User, Loader2 } from 'lucide-react'; 
// REMOVED: import { GoogleGenAI } from '@google/genai';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  darkMode: boolean;
}

// 🎯 The secure local URL of the proxy server (This is correct)
const GEMINI_ENDPOINT = "http://localhost:3000/api/chat"; 

// REMOVED: const ai = new GoogleGenAI(GEMINI_API_KEY_EXPOSED);

export default function Chatbot({ darkMode }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hey there! I'm your FitGen AI assistant. Gemini AI is connected via local proxy. Ask me anything about fitness!",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false); 
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]); 

  // --- ASYNCHRONOUS API CALL (Calls the local server) ---
  const getGeminiResponse = async (userMessage: string): Promise<string> => {
    
    const prompt = `You are a helpful and motivating AI personal trainer named FitGen. Answer the user's question with enthusiasm and brief, specific fitness advice. Keep your response under 50 words. Question: ${userMessage}`;
    
    try {
        const response = await fetch(GEMINI_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ prompt: prompt }),
        });

        const data = await response.json();

        if (!response.ok) {
            // Check for server-side error message
            const errorMsg = data.error || `Server responded with status ${response.status}`;
            throw new Error(errorMsg);
        }

        // Assuming the proxy server returns the response text in the 'text' field
        return data.text; 

    } catch (error) {
        console.error("AI Fetch Error:", error);
        return `I'm sorry, I couldn't reach the local proxy: ${error instanceof Error ? error.message : 'Unknown error'}. Ensure your proxy server is running on port 3000.`;
    }
  };
  // ----------------------------------------------------------------

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessageText = input.trim();
    const userMessage: Message = {
      id: Date.now().toString(),
      text: userMessageText,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      const botResponseText = await getGeminiResponse(userMessageText);

      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponseText,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages((prev) => [...prev, botMessage]);

    } catch (error) {
        const errorMessage: Message = {
            id: (Date.now() + 1).toString(),
            text: (error instanceof Error) ? error.message : "An unknown error occurred.",
            sender: 'bot',
            timestamp: new Date()
          };
          setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 p-4 rounded-full shadow-lg transition-all hover:scale-110 z-50 ${
          darkMode
            ? 'bg-gradient-to-r from-emerald-500 to-blue-500'
            : 'bg-gradient-to-r from-emerald-500 to-blue-500'
        }`}
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white" />
        )}
      </button>

      {isOpen && (
        <div className={`fixed bottom-24 right-6 w-96 h-[600px] rounded-2xl shadow-2xl flex flex-col z-50 overflow-hidden ${
          darkMode
            ? 'bg-slate-900 border border-slate-700'
            : 'bg-white border border-slate-200'
        }`}>
          <div className="bg-gradient-to-r from-emerald-500 to-blue-500 p-4 flex items-center gap-3">
            <div className="p-2 bg-white/20 rounded-lg">
              <Bot className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-white">FitGen AI Assistant</h3>
              <p className="text-xs text-white/80">{isLoading ? 'Typing...' : 'Powered by Gemini AI (Local)'}</p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'bot'
                    ? 'bg-gradient-to-r from-emerald-500 to-blue-500'
                    : darkMode
                    ? 'bg-slate-700'
                    : 'bg-slate-200'
                }`}>
                  {message.sender === 'bot' ? (
                    <Bot className="w-5 h-5" />
                  ) : (
                    <User className="w-5 h-5" />
                  )}
                </div>
                <div className={`flex-1 ${message.sender === 'user' ? 'text-right' : ''}`}>
                  <div className={`inline-block p-3 rounded-lg max-w-[80%] ${
                    message.sender === 'bot'
                      ? darkMode
                        ? 'bg-slate-800 text-white'
                        : 'bg-slate-100 text-slate-900'
                      : 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                  </div>
                  <p className={`text-xs mt-1 ${darkMode ? 'text-slate-500' : 'text-slate-500'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div key="loading" className="flex gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 bg-gradient-to-r from-emerald-500 to-blue-500`}>
                  <Loader2 className="w-5 h-5 text-white animate-spin" />
                </div>
                <div className="flex-1">
                  <div className={`inline-block p-3 rounded-lg max-w-[80%] ${darkMode ? 'bg-slate-800 text-white' : 'bg-slate-100 text-slate-900'}`}>
                    <p className="text-sm italic text-slate-400">FitGen AI is thinking...</p>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className={`p-4 border-t ${darkMode ? 'border-slate-700' : 'border-slate-200'}`}>
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask me anything..."
                disabled={isLoading}
                className={`flex-1 px-4 py-2 rounded-lg transition-all ${
                  darkMode
                    ? 'bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500'
                    : 'bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-500 focus:border-emerald-500'
                } outline-none`}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isLoading}
                className="p-2 rounded-lg bg-gradient-to-r from-emerald-500 to-blue-500 text-white disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 transition-all"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}