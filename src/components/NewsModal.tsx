import { motion, AnimatePresence } from 'motion/react';
import { NewsItem } from '../types';
import { X, Sparkles, Clock, User, Calendar } from 'lucide-react';
import { useState, useEffect } from 'react';
import { summarizeNews } from '../services/geminiService';

interface NewsModalProps {
  news: NewsItem | null;
  onClose: () => void;
}

export default function NewsModal({ news, onClose }: NewsModalProps) {
  const [summary, setSummary] = useState<string>('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (news) {
      handleSummarize();
    } else {
      setSummary('');
    }
  }, [news]);

  const handleSummarize = async () => {
    if (!news) return;
    setLoading(true);
    const result = await summarizeNews(news.content);
    setSummary(result);
    setLoading(false);
  };

  if (!news) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />
        <motion.div
          layoutId={`news-card-${news.id}`}
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 p-2 bg-black/10 hover:bg-black/20 rounded-full text-white transition-colors"
            id="close-modal-btn"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="overflow-y-auto flex-grow scrollbar-hide">
            <div className="relative aspect-video sm:aspect-[21/9]">
              <img
                src={news.imageUrl}
                alt={news.title}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/20 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6" dir="rtl">
                <div className="flex gap-2 mb-3">
                  <span className="px-3 py-1 bg-emerald-600 text-white text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg shadow-emerald-900/40">
                    {news.category}
                  </span>
                </div>
                <h2 className="text-2xl sm:text-5xl font-extrabold text-white urdu-text leading-tight tracking-tight">
                  {news.title}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 bg-white" dir="rtl">
              <div className="flex flex-wrap items-center gap-6 mb-8 text-slate-400 text-[11px] font-bold uppercase tracking-widest border-b border-slate-100 pb-6">
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4 text-emerald-600" />
                  <span className="text-slate-600">{news.author}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-emerald-600" />
                  <span className="text-slate-600">{news.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-emerald-600" />
                  <span className="text-slate-600">5 Mins Read</span>
                </div>
              </div>

              {/* AI Summary Section */}
              <div className="mb-10 bg-slate-50 border border-slate-200 rounded-2xl p-8 relative overflow-hidden group">
                <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                  <Sparkles className="w-12 h-12 text-emerald-600" />
                </div>
                <div className="flex items-center gap-2 mb-6 text-emerald-700 font-black text-xs uppercase tracking-[0.2em]">
                  <Sparkles className="w-4 h-4" />
                  <span>AI Insight CORE</span>
                </div>
                {loading ? (
                  <div className="space-y-3">
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-3/4" />
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-full" />
                    <div className="h-4 bg-slate-200 rounded animate-pulse w-2/3" />
                  </div>
                ) : (
                  <div className="text-slate-800 urdu-text whitespace-pre-line leading-relaxed text-lg font-medium">
                    {summary}
                  </div>
                )}
              </div>

              <div className="urdu-text text-slate-700 text-lg sm:text-2xl leading-[2.4] space-y-8 font-medium">
                {news.content}
                <div className="h-2 bg-slate-50 rounded-full w-24 my-12" />
                <p className="text-slate-400 italic text-base">
                  پاک اردو - آپ کا معتبر ڈیجیٹل ساتھی۔
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
