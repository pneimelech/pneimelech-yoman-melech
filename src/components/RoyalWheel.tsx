import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CalendarCheck, ChevronDown } from 'lucide-react';
import { DailyContent } from '../data/calendarData';

interface Month {
  id: string;
  name: string;
}

interface RoyalWheelProps {
  data: DailyContent[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  months: Month[];
  selectedMonth: string;
  onMonthSelect: (id: string) => void;
  onToday: () => void;
  todayId: string;
}

export function RoyalWheel({ data, selectedId, onSelect, months, selectedMonth, onMonthSelect, onToday, todayId }: RoyalWheelProps) {
  const currentMonthName = months.find(m => m.id === selectedMonth)?.name || '';
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  return (
    <div className="flex flex-col items-center w-full">
      {/* Elegantly Styled Month Dropdown Selector */}
      <div className="relative mb-8 w-64 z-50">
        <button
          onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          className="w-full flex items-center justify-between bg-gradient-to-b from-blue-900 to-blue-950 border-2 border-yellow-600/50 shadow-[0_0_15px_rgba(234,179,8,0.15)] rounded-2xl px-6 py-3 text-xl font-frank font-bold text-yellow-400 transition-all hover:bg-blue-800 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:border-yellow-500"
        >
          <span>{currentMonthName}</span>
          <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
        </button>

        <AnimatePresence>
          {isDropdownOpen && (
            <motion.div
              initial={{ opacity: 0, y: -15, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -15, scale: 0.95 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute top-full left-0 w-full mt-3 bg-blue-950 border-2 border-yellow-600/50 rounded-xl shadow-2xl overflow-hidden max-h-64 overflow-y-auto z-50 [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-track]:bg-blue-950 [&::-webkit-scrollbar-thumb]:bg-yellow-600/50 [&::-webkit-scrollbar-thumb]:rounded-full"
            >
              {months.map(m => {
                const isSelected = selectedMonth === m.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      onMonthSelect(m.id);
                      setIsDropdownOpen(false);
                    }}
                    className={`w-full text-right px-6 py-3 font-frank text-lg transition-colors border-b border-blue-900/50 last:border-b-0 ${
                      isSelected
                        ? 'bg-gradient-to-r from-yellow-500/20 to-transparent text-yellow-400 font-bold'
                        : 'text-yellow-100/80 hover:bg-blue-800/80 hover:text-yellow-300'
                    }`}
                  >
                    {m.name}
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <button onClick={onToday} className="mb-5 flex items-center gap-2 px-5 py-2.5 rounded-full bg-yellow-500 text-blue-950 font-bold shadow-md hover:bg-yellow-400 transition-colors">
        <CalendarCheck className="w-5 h-5" />
        חזרה להיום
      </button>

      <div className="grid grid-cols-5 gap-2 w-full sm:hidden" aria-label={`ימי חודש ${currentMonthName}`}>
        {data.map(day => {
          const isSelected = selectedId === day.id;
          const isToday = todayId === day.id;
          return (
            <button
              key={day.id}
              onClick={() => onSelect(day.id)}
              className={`min-h-12 rounded-xl font-bold transition-colors ${isSelected ? 'bg-yellow-400 text-blue-950 ring-2 ring-yellow-200' : 'bg-blue-800 text-yellow-100'} ${isToday ? 'border-2 border-white' : 'border border-yellow-600/40'}`}
              aria-current={isSelected ? 'date' : undefined}
            >
              {day.dateHebrew.split(' ')[0]}
            </button>
          );
        })}
      </div>

      <div className="relative w-full max-w-[380px] mx-auto aspect-square rounded-full border-4 border-yellow-600/50 hidden sm:flex items-center justify-center bg-blue-950 shadow-[0_0_50px_rgba(234,179,8,0.15)] my-4">
        {/* Inner decorative circle */}
        <div className="absolute inset-4 rounded-full border border-yellow-500/20 border-dashed pointer-events-none"></div>
        
        {/* Center Hub */}
        <div className="absolute z-30 flex flex-col items-center">
          <div className="w-28 h-28 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex flex-col items-center justify-center shadow-lg border-4 border-blue-950">
            <span className="text-blue-950 font-bold font-frank text-xl leading-none mb-1">חודש</span>
            <span className="text-blue-950 font-bold font-frank text-3xl leading-none">{currentMonthName}</span>
          </div>
        </div>

        {/* Items arranged in a circle */}
        {data.map((day, index) => {
          const angle = (index / data.length) * 360 - 90; // Start at top
          const radius = 46; // percentage
          const x = 50 + radius * Math.cos((angle * Math.PI) / 180);
          const y = 50 + radius * Math.sin((angle * Math.PI) / 180);

          const isSelected = selectedId === day.id;
          // Extract just the day part (e.g., "א'", "ב'")
          const dayShort = day.dateHebrew.split(' ')[0];

          return (
            <motion.button
              key={day.id}
              whileHover={{ scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onSelect(day.id)}
              className={`absolute w-10 h-10 -ml-5 -mt-5 rounded-full flex items-center justify-center text-sm font-bold shadow-md transition-colors z-20 ${
                isSelected 
                  ? 'bg-yellow-400 text-blue-950 ring-4 ring-yellow-400/30 scale-110' 
                  : 'bg-blue-800 text-yellow-200 hover:bg-blue-700 border border-yellow-600/50'
              }`}
              style={{ left: `${x}%`, top: `${y}%` }}
              title={day.dateHebrew}
            >
              {dayShort}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
