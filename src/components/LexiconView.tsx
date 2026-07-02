import React, { useState } from 'react';
import { rabbinicWorks } from '../data/rabbinicWorks';
import { Scroll, Search } from 'lucide-react';

export function LexiconView() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredWorks = rabbinicWorks.filter(
    (item) => item.name.includes(searchTerm) || item.description.includes(searchTerm)
  );

  return (
    <div className="bg-blue-900/40 rounded-3xl p-6 border border-yellow-600/30 shadow-2xl relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-2 relative z-10">
        <Scroll className="w-8 h-8" />
        לקסיקון: יצירות ואישים
      </h2>

      <div className="relative mb-6 z-10">
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <Search className="w-5 h-5 text-yellow-600/50" />
        </div>
        <input
          type="text"
          placeholder="חיפוש לפי שם או תוכן..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-blue-950/50 border border-yellow-600/30 text-slate-200 rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/50 transition-colors"
        />
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6">
          {filteredWorks.length > 0 ? (
            filteredWorks.map((work, index) => (
              <div 
                key={index}
                className="bg-blue-950/60 p-6 rounded-2xl border border-yellow-600/20 hover:border-yellow-400/40 transition-all duration-300 group shadow-lg"
              >
                <h3 className="text-xl font-frank font-bold text-yellow-400 mb-3 border-b border-blue-800/50 pb-2 inline-block">
                  {work.name}
                </h3>
                <p className="text-slate-300 font-heebo leading-relaxed text-lg">
                  {work.description}
                </p>
              </div>
            ))
          ) : (
            <div className="col-span-1 md:col-span-2 py-8 text-center text-slate-400">
              לא נמצאו חיבורים או אישים התואמים לחיפוש.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
