import { motion } from 'motion/react';
import { NewsItem } from '../types';
import { Bookmark, Share2 } from 'lucide-react';

interface NewsCardProps {
  news: NewsItem;
  onClick: (news: NewsItem) => void;
}

export default function NewsCard({ news, onClick }: NewsCardProps) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col h-full cursor-pointer group"
      onClick={() => onClick(news)}
      id={`news-card-${news.id}`}
    >
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={news.imageUrl}
          alt={news.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-[10px] font-bold text-emerald-700 uppercase tracking-widest shadow-sm">
          {news.category}
        </div>
      </div>
      <div className="p-6 flex flex-col flex-grow" dir="rtl">
        <h3 className="text-xl font-bold text-slate-900 urdu-text leading-tight mb-3 group-hover:text-emerald-600 transition-colors">
          {news.title}
        </h3>
        <p className="text-slate-500 text-sm urdu-text line-clamp-3 mb-4 flex-grow font-medium">
          {news.excerpt}
        </p>
        <div className="flex items-center justify-between pt-4 border-t border-slate-100 mt-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white text-xs font-bold shadow-sm shadow-emerald-200">
              {news.author[0]}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-bold text-slate-800">{news.author}</span>
              <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">{news.date}</span>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
