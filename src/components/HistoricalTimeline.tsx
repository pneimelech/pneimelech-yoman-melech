import React, { useState } from 'react';
import { historicalEvents } from '../data/historicalData';
import { BookOpen, Search } from 'lucide-react';

export function HistoricalTimeline() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = historicalEvents.filter(
    (item) => item.event.includes(searchTerm) || item.year.includes(searchTerm)
  );

  return (
    <div className="bg-blue-900/40 rounded-3xl p-6 border border-yellow-600/30 shadow-2xl relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-2 relative z-10">
        <BookOpen className="w-8 h-8" />
        ציוני דרך בהיסטוריה היהודית
      </h2>

      <div className="relative mb-6 z-10">
        <div className="absolute inset-y-0 right-0 flex items-center pr-3 pointer-events-none">
          <Search className="w-5 h-5 text-yellow-600/50" />
        </div>
        <input
          type="text"
          placeholder="חיפוש אירוע או שנה..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full bg-blue-950/50 border border-yellow-600/30 text-slate-200 rounded-xl py-3 pr-10 pl-4 focus:outline-none focus:border-yellow-400/50 focus:ring-1 focus:ring-yellow-400/50 transition-colors"
        />
      </div>

      <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar relative z-10">
        <table className="w-full text-right border-collapse">
          <thead className="sticky top-0 bg-blue-950/90 text-yellow-500 font-frank text-lg shadow-md z-20 backdrop-blur-sm">
            <tr>
              <th className="py-3 px-4 rounded-tr-lg border-b border-yellow-600/30 w-3/4">אירוע</th>
              <th className="py-3 px-4 rounded-tl-lg border-b border-yellow-600/30 w-1/4">שנה (לבריאה)</th>
            </tr>
          </thead>
          <tbody>
            {filteredEvents.length > 0 ? (
              filteredEvents.map((event, index) => (
                <tr 
                  key={index}
                  className="border-b border-yellow-600/10 hover:bg-yellow-600/10 transition-colors group"
                >
                  <td className="py-3 px-4 text-slate-200 group-hover:text-yellow-100 transition-colors text-lg">
                    {event.event}
                  </td>
                  <td className="py-3 px-4 text-yellow-400/80 font-mono text-center">
                    {event.year}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={2} className="py-8 text-center text-slate-400">
                  לא נמצאו אירועים מתאימים לחיפוש.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
