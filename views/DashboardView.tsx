import React, { useState } from 'react';
import { ViewState, TabType } from '../types';
import { VideoPlayer } from '../components/VideoPlayer';
import { ChatTutor } from '../components/ChatTutor';
import { QuizTab } from '../components/QuizTab';
import { ArrowLeft, PlayCircle, FileText, Share2, MoreHorizontal, Layout, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DashboardViewProps {
  onBack: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState<TabType>('video');

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      {/* Navbar */}
      <header className="h-16 bg-white border-b border-slate-200 px-4 md:px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-slate-100 rounded-full text-slate-600 transition-colors">
            <ArrowLeft size={20} />
          </button>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-violet-600 rounded-lg flex items-center justify-center text-white">
                <Zap size={18} fill="currentColor" />
            </div>
            <span className="font-bold text-slate-800 text-lg hidden sm:block">Gulu AI</span>
          </div>
          <div className="h-6 w-px bg-slate-200 mx-2 hidden sm:block"></div>
          <h2 className="text-sm font-medium text-slate-600 hidden sm:block">SAT 数学 • 几何 • 圆弧</h2>
        </div>

        <div className="flex items-center gap-3">
          <button className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-200 text-slate-600 text-xs font-medium hover:bg-slate-50">
            <Share2 size={14} /> 分享
          </button>
          <div className="w-9 h-9 bg-gradient-to-tr from-blue-500 to-violet-500 rounded-full border-2 border-white shadow-sm cursor-pointer hover:scale-105 transition-transform"></div>
        </div>
      </header>

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Visual Stage (Video/SVG) */}
        <div className="lg:col-span-8 flex flex-col gap-6">
          <motion.div 
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
          >
            <VideoPlayer />
          </motion.div>

          {/* Description / Metadata */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 mb-2">计算扇形面积与弧长</h1>
                <div className="flex items-center gap-4 text-sm text-slate-500">
                  <span className="flex items-center gap-1"><Layout size={14} /> 难度：困难</span>
                  <span>•</span>
                  <span>更新于：2天前</span>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-slate-600">
                <MoreHorizontal size={20} />
              </button>
            </div>
            <p className="text-slate-600 leading-relaxed">
              本互动课程讲解圆心角、半径和弧长之间的核心关系。学习如何推导 θ/360 比例公式，并将其应用于扇形面积计算。
            </p>
          </div>
        </div>

        {/* Right Column: AI Tutor / Quiz */}
        <div className="lg:col-span-4 flex flex-col h-[calc(100vh-8rem)] lg:sticky lg:top-24">
          
          {/* Tabs */}
          <div className="flex p-1 bg-slate-200/50 rounded-xl mb-4">
            <button 
              onClick={() => setActiveTab('video')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'video' 
                  ? 'bg-white text-violet-700 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <PlayCircle size={16} />
              视频讲解
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`flex-1 flex items-center justify-center gap-2 py-2.5 text-sm font-medium rounded-lg transition-all ${
                activeTab === 'quiz' 
                  ? 'bg-white text-violet-700 shadow-sm' 
                  : 'text-slate-500 hover:text-slate-700'
              }`}
            >
              <FileText size={16} />
              真题测试
            </button>
          </div>

          {/* Tab Content */}
          <div className="flex-1 min-h-0 relative">
             <AnimatePresence mode="wait">
                {activeTab === 'video' ? (
                  <motion.div 
                    key="chat"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <ChatTutor />
                  </motion.div>
                ) : (
                  <motion.div 
                    key="quiz"
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -10 }}
                    transition={{ duration: 0.2 }}
                    className="h-full"
                  >
                    <QuizTab />
                  </motion.div>
                )}
             </AnimatePresence>
          </div>
        </div>

      </main>
    </div>
  );
};