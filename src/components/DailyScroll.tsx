import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Scroll, Crown, BookOpen, Star, Sparkles, CheckCircle2, Circle } from 'lucide-react';
import { DailyContent } from '../data/calendarData';

interface DailyScrollProps {
  day: DailyContent;
  missionCompleted: boolean;
  onMissionToggle: () => void;
}

export function DailyScroll({ day, missionCompleted, onMissionToggle }: DailyScrollProps) {
  const [showEncyclopedia, setShowEncyclopedia] = useState(false);

  return (
    <motion.div 
      key={day.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-[#fdfbf7] text-slate-800 rounded-sm shadow-2xl overflow-hidden relative"
    >
      {/* Scroll decorative top */}
      <div className="h-8 bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-700 w-full shadow-md"></div>

      <div className="p-8 md:p-12">
        <header className="text-center mb-10">
          <div className="flex justify-center mb-4">
            <Crown className="w-12 h-12 text-yellow-600" />
          </div>
          <h2 className="text-4xl font-frank font-bold text-red-900 mb-2">{day.dateHebrew}</h2>
          {day.title && <p className="text-slate-500 text-lg">{day.title}</p>}
        </header>

        <div className="space-y-8">
          {/* The Verse */}
          <section className="text-center">
            <h3 className="text-sm uppercase tracking-widest text-yellow-700 font-bold mb-3 flex items-center justify-center gap-2">
              <Scroll className="w-4 h-4" />
              פסוק המלכות
            </h3>
            <p className="text-2xl font-frank text-blue-950 font-medium leading-relaxed">
              "{day.verse}"
            </p>
          </section>

          <hr className="border-yellow-600/20" />

          {/* The Lesson */}
          <section>
            <h3 className="text-sm uppercase tracking-widest text-yellow-700 font-bold mb-4 flex items-center gap-2">
              <Star className="w-4 h-4" />
              תובנה מלכותית
            </h3>
            <p className="text-xl leading-relaxed text-slate-700 font-heebo">
              {day.lesson}
            </p>
          </section>

          {/* Customs (if any) */}
          {day.customs && (
            <section className="bg-yellow-50 rounded-xl p-6 border border-yellow-200 shadow-sm">
              <h3 className="text-sm uppercase tracking-widest text-yellow-800 font-bold mb-3 flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                מנהגים
              </h3>
              <p className="text-yellow-900 font-medium text-lg">
                {day.customs}
              </p>
            </section>
          )}

          {/* Royal Mission */}
          <section className="bg-red-50 rounded-xl p-6 border border-red-100 shadow-sm">
            <h3 className="text-sm uppercase tracking-widest text-red-800 font-bold mb-3 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              משימת מלכות
            </h3>
            <p className="text-red-900 font-medium text-lg">
              {day.mission}
            </p>
            <button onClick={onMissionToggle} className={`mt-5 w-full flex items-center justify-center gap-3 px-5 py-3 rounded-xl font-black transition-colors ${missionCompleted ? 'bg-green-600 text-white' : 'bg-red-800 text-white hover:bg-red-700'}`}>
              {missionCompleted ? <CheckCircle2 className="w-6 h-6" /> : <Circle className="w-6 h-6" />}
              {missionCompleted ? 'המשימה הושלמה!' : 'ביצעתי את משימת היום'}
            </button>
          </section>

          {/* Encyclopedia Pop-out */}
          <section className="pt-4">
            <button 
              onClick={() => setShowEncyclopedia(!showEncyclopedia)}
              className="w-full py-4 px-6 bg-blue-900 text-yellow-400 rounded-xl font-bold flex items-center justify-between hover:bg-blue-800 transition-colors shadow-md"
            >
              <span className="flex items-center gap-2 text-lg">
                <BookOpen className="w-5 h-5" />
                מגירת הידע (הידעת?)
              </span>
              <span className="text-2xl">{showEncyclopedia ? '−' : '+'}</span>
            </button>
            
            <AnimatePresence>
              {showEncyclopedia && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <div className="p-6 bg-blue-50 border border-blue-100 rounded-b-xl text-blue-900 mt-1 text-lg leading-relaxed">
                    {day.encyclopedia}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>
      </div>

      {/* Scroll decorative bottom */}
      <div className="h-8 bg-gradient-to-r from-yellow-700 via-yellow-500 to-yellow-700 w-full shadow-md"></div>
    </motion.div>
  );
}
