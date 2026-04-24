import { Search, Menu, Globe } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  onSearch: (query: string) => void;
}

export default function Navbar({ onSearch }: NavbarProps) {
  return (
    <nav className="h-16 px-8 flex items-center justify-between bg-white border-b border-slate-200 shadow-sm z-50 sticky top-0">
      <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center">
            <Globe className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">PAK<span className="text-emerald-600">URDU</span></span>
        </div>

        <div className="hidden md:flex items-center bg-slate-50 border border-slate-200 rounded-full px-4 py-1.5 w-max flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input
            type="text"
            placeholder="خبریں تلاش کریں..."
            className="bg-transparent border-none focus:ring-0 text-sm w-full urdu-text"
            dir="rtl"
            onChange={(e) => onSearch(e.target.value)}
            id="news-search-input"
          />
        </div>

        <div className="flex items-center space-x-4 md:space-x-8 text-sm font-medium text-slate-500">
          <button className="hidden sm:block hover:text-slate-800 transition-colors urdu-text font-bold" dir="rtl">
            لاگ ان
          </button>
          <button className="px-5 py-2 bg-slate-900 text-white rounded-full flex items-center space-x-2 font-bold hover:bg-slate-800 transition-all urdu-text" dir="rtl">
            ممبر بنیں
          </button>
        </div>
      </div>
    </nav>
  );
}
