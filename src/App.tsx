/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import NewsCard from './components/NewsCard';
import NewsModal from './components/NewsModal';
import { MOCK_NEWS, CATEGORIES } from './constants';
import { NewsItem } from './types';
import { ChevronLeft, ChevronRight, TrendingUp, Globe } from 'lucide-react';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('سب');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedNews, setSelectedNews] = useState<NewsItem | null>(null);

  const filteredNews = useMemo(() => {
    return MOCK_NEWS.filter((item) => {
      const matchesCategory = selectedCategory === 'سب' || item.category === selectedCategory;
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <Navbar onSearch={setSearchQuery} />

      <main className="max-w-7xl mx-auto px-8 py-12">
        {/* Category Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex items-center gap-3 overflow-x-auto pb-4 scrollbar-hide" dir="rtl">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-6 py-2.5 rounded-full text-sm font-bold transition-all whitespace-nowrap urdu-text ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-200 scale-105'
                    : 'bg-white text-slate-500 hover:bg-slate-100 border border-slate-200'
                }`}
                id={`category-btn-${cat}`}
              >
                {cat}
              </button>
            ))}
          </div>
          
          <div className="flex items-center gap-2 text-emerald-700 bg-emerald-100 px-3 py-1 rounded-full group cursor-pointer sleek-badge">
            <TrendingUp className="w-3 h-3" />
            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-700">Trending Now</span>
          </div>
        </div>

        {/* Hero / Featured Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7 group cursor-pointer relative rounded-3xl overflow-hidden shadow-2xl h-[500px] border border-slate-200"
            onClick={() => setSelectedNews(MOCK_NEWS[0])}
            id="featured-hero-article"
          >
            <img 
              src={MOCK_NEWS[0].imageUrl} 
              alt={MOCK_NEWS[0].title}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8 sm:p-12" dir="rtl">
              <span className="inline-block px-3 py-1 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full mb-6 shadow-sm">
                Top Story
              </span>
              <h2 className="text-4xl sm:text-6xl font-extrabold text-white urdu-text leading-tight mb-4 group-hover:text-emerald-400 transition-colors tracking-tight">
                {MOCK_NEWS[0].title}
              </h2>
              <p className="text-slate-200 urdu-text text-xl line-clamp-2 max-w-2xl font-medium">
                {MOCK_NEWS[0].excerpt}
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-5 flex flex-col justify-center space-y-8">
            <div className="space-y-4">
              <div className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold uppercase tracking-widest rounded-full">
                Latest Development
              </div>
              <h3 className="text-4xl font-extrabold text-slate-900 leading-[1.1] tracking-tight">
                Explore the <br/><span className="text-emerald-600">Urdu Digital Landscape.</span>
              </h3>
              <p className="text-slate-500 font-medium leading-relaxed">
                Stay updated with Pakistan's most accurate and fast news delivery system. Built for clarity and native reading experience.
              </p>
            </div>
            
            <div className="flex items-center space-x-4">
              <button className="px-8 py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200 hover:bg-emerald-700 transition-all urdu-text" dir="rtl">ممبر بنیں</button>
              <button className="px-8 py-4 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">Showcase</button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-200">
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-slate-800">12ms</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Latency</span>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-6">
                <span className="text-2xl font-bold text-slate-800">100%</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Reliable</span>
              </div>
              <div className="flex flex-col border-l border-slate-200 pl-6">
                <span className="text-2xl font-bold text-slate-800">Global</span>
                <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Reach</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Feed */}
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-2xl font-extrabold text-slate-900 tracking-tight flex items-center gap-3">
             <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
               <span className="text-white font-bold text-sm">P</span>
             </div>
             FEATURED NEWS
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredNews.map((news) => (
              <NewsCard key={news.id} news={news} onClick={setSelectedNews} />
            ))}
          </AnimatePresence>
        </div>
      </main>

      <footer className="h-12 px-8 flex items-center justify-between bg-slate-100 border-t border-slate-200 text-[10px] uppercase tracking-widest font-bold text-slate-400">
        <div className="flex items-center space-x-6">
          <span>Version: <span className="text-slate-600">PakUrdu 2.4.0</span></span>
          <span>Maintainer: <span className="text-slate-600">Raja Hamza</span></span>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-emerald-600 tracking-widest uppercase">System Operational · Healthy</span>
        </div>
      </footer>

      <NewsModal news={selectedNews} onClose={() => setSelectedNews(null)} />
    </div>
  );
}
