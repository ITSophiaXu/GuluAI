import React, { useState, useEffect, useRef } from 'react';
import { Message } from '../types';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const ChatTutor: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      role: 'ai',
      content: '同学你好！👋 这道题考察的是弧长与周长的比例关系。',
      timestamp: Date.now()
    },
    {
      id: '2',
      role: 'ai',
      content: '看左边的图，半径 r=6，对应的弧长是 π。你觉得 π 是整个圆周长的几分之几？',
      timestamp: Date.now() + 100
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [showOptions, setShowOptions] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleOptionClick = (value: string) => {
    setShowOptions(false);
    
    // User Message
    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: `我觉得是 ${value}`,
      timestamp: Date.now()
    };
    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    // AI Response Logic (Mock)
    setTimeout(() => {
      let aiContent = "";
      if (value === "1/12") {
        aiContent = "太棒了！🎉 回答正确。\n\n圆的周长 C = 2πr = 12π。\n因为弧长是 π，所以比例确实是 π/12π = 1/12。\n\n既然知道了比例是 1/12，那这个扇形的圆心角是多少度呢？";
      } else {
        aiContent = "还没完全对哦。🤔 让我们重新算一下。\n\n圆的周长公式是 C = 2πr。\n这里 r=6，所以周长是多少？然后用弧长 π 除以周长试试看。";
        setShowOptions(true); // Let them try again if wrong
      }

      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: aiContent,
        timestamp: Date.now()
      };
      setMessages(prev => [...prev, aiMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-slate-100 bg-white flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-violet-100 flex items-center justify-center text-violet-600">
            <Sparkles size={16} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800 text-sm">Gulu 智能助教</h3>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
              在线
            </p>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 scrollbar-hide bg-slate-50/50">
        {messages.map((msg) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={msg.id}
            className={`flex items-start gap-3 ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}
          >
            {/* Avatar */}
            <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center text-white text-xs ${msg.role === 'ai' ? 'bg-violet-600' : 'bg-slate-400'}`}>
              {msg.role === 'ai' ? <Bot size={16} /> : <User size={16} />}
            </div>

            {/* Bubble */}
            <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-wrap ${
              msg.role === 'ai' 
                ? 'bg-white border border-slate-100 text-slate-700 shadow-sm rounded-tl-none' 
                : 'bg-violet-600 text-white rounded-tr-none shadow-md shadow-violet-200'
            }`}>
              {msg.content}
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3">
             <div className="w-8 h-8 rounded-full bg-violet-600 flex items-center justify-center text-white">
                <Bot size={16} />
             </div>
             <div className="bg-white border border-slate-100 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex gap-1">
               <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce"></span>
               <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-75"></span>
               <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce delay-150"></span>
             </div>
          </motion.div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Interactive Options Area */}
      <div className="p-4 bg-white border-t border-slate-100">
        <AnimatePresence>
          {showOptions && !isTyping && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="flex flex-wrap gap-2 mb-4 justify-center"
            >
              {['1/6', '1/12', '1/4'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleOptionClick(opt)}
                  className="px-4 py-2 rounded-full bg-violet-50 text-violet-700 border border-violet-100 hover:bg-violet-100 hover:border-violet-200 text-sm font-medium transition-all active:scale-95"
                >
                  {opt}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Input Field (Visual only for prototype) */}
        <div className="relative flex items-center">
          <input 
            type="text" 
            placeholder="输入你的问题..."
            className="w-full h-12 pl-4 pr-12 rounded-full bg-slate-100 border-none focus:ring-2 focus:ring-violet-500 focus:bg-white transition-all text-sm"
          />
          <button className="absolute right-2 p-2 bg-white rounded-full text-violet-600 shadow-sm hover:bg-violet-50 hover:shadow-md transition-all">
            <Send size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};