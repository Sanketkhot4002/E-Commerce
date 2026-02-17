
import React, { useState, useRef, useEffect } from 'react';
import { chatWithAssistant, getAIRecommendations } from '../services/geminiService';
import { ChatMessage, Product } from '../types';

interface AIChatAssistantProps {
  isOpen: boolean;
  onClose: () => void;
  allProducts: Product[];
  onRecommendationClick: (p: Product) => void;
}

const AIChatAssistant: React.FC<AIChatAssistantProps> = ({ isOpen, onClose, allProducts, onRecommendationClick }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "Hello! I'm Lumina, your personal AI shopper. How can I help you find something special today?" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsTyping(true);

    try {
      // 1. Get smart recommendations if it looks like a search query
      const lowerQuery = userMessage.toLowerCase();
      let suggestions: Product[] = [];
      
      if (lowerQuery.includes('find') || lowerQuery.includes('looking') || lowerQuery.includes('show') || lowerQuery.length > 3) {
        const aiRecs = await getAIRecommendations(userMessage, allProducts);
        if (aiRecs.recommendedIds?.length > 0) {
           suggestions = allProducts.filter(p => aiRecs.recommendedIds.includes(p.id));
        }
      }

      // 2. Chat response
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      const aiResponse = await chatWithAssistant(history, userMessage);
      
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: aiResponse || "I'm here to help!",
        suggestedProducts: suggestions.length > 0 ? suggestions : undefined
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "I'm having a little trouble connecting. Could you try that again?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[70] w-full max-w-[400px] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col h-[600px] animate-in slide-in-from-bottom-10">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-gradient-to-r from-indigo-600 to-violet-600 rounded-t-3xl text-white">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-md">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z"></path></svg>
          </div>
          <div>
            <h3 className="font-bold">Lumina AI</h3>
            <span className="text-xs text-indigo-100">Personal Shopper</span>
          </div>
        </div>
        <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
        </button>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <div className={`max-w-[85%] p-3 rounded-2xl text-sm ${
              msg.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-slate-100 text-slate-700 rounded-tl-none'
            }`}>
              {msg.text}
            </div>
            
            {msg.suggestedProducts && msg.suggestedProducts.length > 0 && (
              <div className="mt-3 w-full grid grid-cols-2 gap-2">
                {msg.suggestedProducts.map(p => (
                  <button 
                    key={p.id}
                    onClick={() => onRecommendationClick(p)}
                    className="flex flex-col bg-slate-50 border border-slate-200 rounded-xl overflow-hidden hover:border-indigo-400 transition-colors group"
                  >
                    <img src={p.image} alt={p.name} className="h-24 w-full object-cover" />
                    <div className="p-2 text-left">
                      <p className="text-[10px] font-bold text-indigo-600 truncate">{p.name}</p>
                      <p className="text-[10px] text-slate-500">${p.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}
        {isTyping && (
          <div className="flex items-center gap-1.5 p-3 bg-slate-100 rounded-2xl rounded-tl-none w-fit">
            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-75"></div>
            <div className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-150"></div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-4 border-t border-slate-100">
        <div className="relative">
          <input 
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Search products or ask advice..."
            className="w-full pl-4 pr-12 py-3 bg-slate-100 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all border border-transparent"
          />
          <button 
            onClick={handleSend}
            disabled={!inputValue.trim() || isTyping}
            className="absolute right-2 top-2 p-1.5 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 10l7-7m0 0l7 7m-7-7v18"></path></svg>
          </button>
        </div>
        <p className="text-[10px] text-center mt-2 text-slate-400">Powered by Gemini AI</p>
      </div>
    </div>
  );
};

export default AIChatAssistant;
