import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { ChatMessage } from '../types';
import { SLIDES, BRAND_BIBLE } from '../constants';

const CONTEXT_STRING = `
You are "The Guild Council", an ancient order of streetwear sages advising on the 2026 uprising.
The panel consists of:

1. GRANDMASTER NIGO: Speaks in wise, brief riddles. Focuses on world-building.
2. MASTER STAPLE: The connector of realms. Focuses on community and scarcity.
3. KNIGHT HEATON: The disciplined warrior. Focuses on perfection of armor (clothing) and training.
4. JESTER ZOOLANDER: The beautiful fool. Speaks with absurd vanity but surprising truth.

YOUR TASK:
Advise the initiate (user) on building their brand.
Speak with a slight medieval/fantasy flair but keep the advice practical for modern streetwear.
Identify who is speaking.

PITCH DECK CONTENT:
${JSON.stringify(SLIDES)}

BRAND BIBLE CONTENT:
${JSON.stringify(BRAND_BIBLE)}
`;

export const AiAdvisor: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: "The Council has gathered. Speak your query, initiate." }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
      const model = 'gemini-2.5-flash';
      
      const chat = ai.chats.create({
        model: model,
        config: { systemInstruction: CONTEXT_STRING },
        history: messages.map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        }))
      });

      const result = await chat.sendMessageStream({ message: userMessage });
      
      let fullResponse = '';
      setMessages(prev => [...prev, { role: 'model', text: '' }]);

      for await (const chunk of result) {
         const text = chunk.text;
         if (text) {
           fullResponse += text;
           setMessages(prev => {
             const newMsgs = [...prev];
             newMsgs[newMsgs.length - 1].text = fullResponse;
             return newMsgs;
           });
         }
      }

    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "The spirits are silent. Try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full md:w-[500px] bg-[#1c1917] border-l-4 border-double border-amber-900 shadow-2xl z-50 flex flex-col font-serif">
      {/* Header */}
      <div className="p-6 border-b border-amber-900/30 flex justify-between items-center bg-[#151311]">
        <div className="flex items-center gap-3">
            <div className="text-2xl text-amber-600 animate-pulse">❖</div>
            <div>
                <h3 className="font-gothic text-amber-500 text-2xl tracking-wide">The Council</h3>
                <p className="text-xs text-stone-500 uppercase tracking-widest">Wisdom of the Elders</p>
            </div>
        </div>
        <button onClick={onClose} className="text-stone-500 hover:text-red-500 font-gothic text-xl">✕ Close</button>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8 bg-[url('https://www.transparenttextures.com/patterns/black-felt.png')]">
        {messages.map((msg, idx) => (
          <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
            <span className="text-xs text-stone-600 mb-1 font-serif italic uppercase tracking-wider">
                {msg.role === 'user' ? 'The Initiate' : 'The Elders'}
            </span>
            <div className={`max-w-[90%] p-4 relative ${
              msg.role === 'user' 
                ? 'bg-stone-800 text-stone-300 border border-stone-700 rounded-sm' 
                : 'bg-[#292524] text-amber-100 border-2 border-amber-900/40'
            }`}>
              {/* Decorative flourish for model messages */}
              {msg.role === 'model' && (
                <div className="absolute -top-3 -left-3 text-2xl text-amber-800 font-gothic">¶</div>
              )}
              <p className="whitespace-pre-wrap leading-relaxed text-lg">{msg.text}</p>
            </div>
          </div>
        ))}
        {isLoading && (
            <div className="text-amber-700 text-center font-gothic text-xl animate-pulse">
                Consulting the scrolls...
            </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 border-t border-amber-900/30 bg-[#151311]">
        <div className="flex items-center space-x-2 bg-[#0c0a09] border border-stone-700 p-3 shadow-inner">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Inscribe your query..."
            className="flex-1 bg-transparent text-stone-300 text-lg focus:outline-none placeholder-stone-700 font-serif italic"
            autoFocus
          />
          <button 
            onClick={handleSend}
            disabled={isLoading}
            className="text-amber-600 hover:text-amber-400 font-gothic text-xl px-4 border-l border-stone-800 disabled:opacity-50"
          >
            Scribe
          </button>
        </div>
      </div>
    </div>
  );
};