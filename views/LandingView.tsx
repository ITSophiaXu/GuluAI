import React from 'react';
import { Camera, Mic, Search, ChevronRight, Zap } from 'lucide-react';
import { Button } from '../components/Button';
import { motion } from 'framer-motion';

interface LandingViewProps {
  onStart: () => void;
}

export const LandingView: React.FC<LandingViewProps> = ({ onStart }) => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-gradient-to-br from-violet-50 via-white to-slate-100 relative overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-violet-200 rounded-full blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-blue-200 rounded-full blur-3xl opacity-30"></div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-full max-w-2xl flex flex-col items-center gap-8 relative z-10"
      >
        {/* Logo Area */}
        <div className="flex flex-col items-center gap-4">
           <div className="p-3 bg-white rounded-2xl shadow-xl shadow-violet-200/50 mb-2">
              <Zap size={40} className="text-violet-600 fill-violet-600" />
           </div>
           <h1 className="text-5xl font-bold tracking-tight text-slate-900 text-center">
             Gulu AI <span className="text-violet-600">咕噜智学</span>
           </h1>
           <p className="text-slate-500 text-lg text-center max-w-md">
             你的 SAT 数学满分助手。AI 驱动，互动解题。
           </p>
        </div>

        {/* Search Card */}
        <div className="w-full bg-white p-2 rounded-3xl shadow-2xl shadow-violet-200/40 ring-1 ring-slate-100/50 transition-all hover:shadow-violet-300/40 hover:scale-[1.01]">
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
              <Search size={24} />
            </div>
            <input 
              type="text"
              placeholder="输入 SAT 数学考点或粘贴题目..."
              className="w-full h-16 pl-12 pr-32 rounded-2xl bg-transparent text-lg text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            
            {/* Input Actions */}
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
              <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors" title="Upload Image">
                <Camera size={20} />
              </button>
              <button className="p-2 hover:bg-slate-100 rounded-xl text-slate-500 transition-colors" title="Voice Input">
                <Mic size={20} />
              </button>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col items-center gap-4 w-full">
           <Button size="lg" className="w-48 h-14 text-lg rounded-full" onClick={onStart}>
             开始学习 <ChevronRight className="ml-2 w-5 h-5" />
           </Button>
           
           <div className="flex gap-3 text-xs text-slate-400 mt-4">
              <span>热门:</span>
              <span className="hover:text-violet-600 cursor-pointer underline decoration-dotted">圆弧比例</span>
              <span className="hover:text-violet-600 cursor-pointer underline decoration-dotted">二次函数</span>
              <span className="hover:text-violet-600 cursor-pointer underline decoration-dotted">三角不等式</span>
           </div>
        </div>

      </motion.div>
    </div>
  );
};