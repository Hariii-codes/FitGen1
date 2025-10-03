import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

interface ChatbotProps {
  darkMode: boolean;
}

export default function Chatbot({ darkMode }: ChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hey there! I'm your FitGen AI assistant. I can help you with workout tips, nutrition advice, motivation, and even curate the perfect playlist for your training session. What would you like to know?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();

    if (lower.includes('workout') || lower.includes('exercise')) {
      return "Great question! For muscle building, I recommend focusing on compound movements like squats, deadlifts, and bench press. Aim for 3-4 sets of 8-12 reps with progressive overload. Would you like me to generate a personalized workout plan?";
    }

    if (lower.includes('diet') || lower.includes('nutrition') || lower.includes('meal')) {
      return "Nutrition is key! For muscle gain, aim for 1.6-2.2g of protein per kg of body weight. Your current plan looks solid with 2800 calories and 180g protein. Focus on whole foods, stay hydrated, and time your carbs around workouts. Need meal suggestions?";
    }

    if (lower.includes('music') || lower.includes('playlist') || lower.includes('spotify')) {
      return "Let's get you pumped! I can create high-energy playlists based on your workout intensity. For strength training, I'd suggest heavy beats (120-140 BPM). For cardio, faster tempo works great (140-180 BPM). Want me to queue up a playlist?";
    }

    if (lower.includes('motivation') || lower.includes('tired') || lower.includes('lazy')) {
      return "You've got this! Remember why you started. You've already completed 47 workouts and burned 8,750 calories. That's incredible progress! Every rep brings you closer to your goal. The only bad workout is the one that didn't happen. Let's crush it today!";
    }

    if (lower.includes('form') || lower.includes('technique')) {
      return "Form is crucial for both results and injury prevention! I can analyze your form in real-time during workouts using your webcam. For now, remember: control the weight, focus on the muscle you're working, and never sacrifice form for heavier weights. Which exercise needs help?";
    }

    return "I'm here to help with workouts, nutrition, motivation, and music! Feel free to ask me anything about your fitness journey. What's on your mind?";
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(input),
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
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
              <p className="text-xs text-white/80">Always here to help</p>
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
                    <Bot className="w-5 h-5 text-white" />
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
                className={`flex-1 px-4 py-2 rounded-lg transition-all ${
                  darkMode
                    ? 'bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:border-emerald-500'
                    : 'bg-slate-100 border border-slate-200 text-slate-900 placeholder-slate-500 focus:border-emerald-500'
                } outline-none`}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim()}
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
