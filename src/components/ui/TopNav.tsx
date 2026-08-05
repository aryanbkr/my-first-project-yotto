'use client';
import { Search, Bell } from 'lucide-react';

export const TopNav = () => {
  return (
    <header className="h-16 glass border-b border-white/5 flex items-center justify-between px-6 z-20">
      <div className="flex-1 flex">
        <div className="w-full max-w-lg relative">
          <label htmlFor="search" className="sr-only">Search</label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-500" />
            </div>
            <input
              id="search"
              className="block w-full pl-10 pr-3 py-2 border border-white/10 rounded-lg leading-5 bg-black/20 text-gray-300 placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition-all"
              placeholder="Search (Cmd+K)"
              type="search"
            />
          </div>
        </div>
      </div>
      
      <div className="ml-4 flex items-center md:ml-6 space-x-4">
        <button className="p-2 text-gray-400 hover:text-white transition-colors relative">
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-indigo-500"></span>
          <Bell className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};
