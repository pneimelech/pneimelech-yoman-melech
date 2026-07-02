import React from 'react';
import { CheckCircle2, Circle } from 'lucide-react';
import { motion } from 'motion/react';

interface KingsLedgerProps {
  achievements: {
    torah: boolean;
    tzedakah: boolean;
    chesed: boolean;
  };
  setAchievements: React.Dispatch<React.SetStateAction<{
    torah: boolean;
    tzedakah: boolean;
    chesed: boolean;
  }>>;
}

export function KingsLedger({ achievements, setAchievements }: KingsLedgerProps) {
  const toggleAchievement = (key: keyof typeof achievements) => {
    setAchievements(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const completedCount = Object.values(achievements).filter(Boolean).length;
  const totalCount = Object.keys(achievements).length;
  const progress = (completedCount / totalCount) * 100;

  const items: { key: keyof typeof achievements; label: string }[] = [
    { key: 'torah', label: 'למדתי תורה היום' },
    { key: 'tzedakah', label: 'נתתי צדקה' },
    { key: 'chesed', label: 'עשיתי חסד (משימת היום)' },
  ];

  return (
    <div>
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center">יומן ההישגים</h2>
      
      <div className="space-y-4 mb-8">
        {items.map(({ key, label }) => {
          const isCompleted = achievements[key];
          return (
            <button
              key={key}
              onClick={() => toggleAchievement(key)}
              className={`w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                isCompleted 
                  ? 'bg-red-900/40 border border-red-500/50 shadow-[0_0_15px_rgba(185,28,28,0.2)]' 
                  : 'bg-blue-950/50 border border-blue-800 hover:bg-blue-800/50'
              }`}
            >
              <div className="relative">
                {isCompleted ? (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-[0_0_15px_rgba(220,38,38,0.5)]"
                  >
                    <CheckCircle2 className="w-5 h-5 text-yellow-200" />
                  </motion.div>
                ) : (
                  <div className="w-8 h-8 rounded-full border-2 border-slate-500 flex items-center justify-center">
                    <Circle className="w-4 h-4 text-transparent" />
                  </div>
                )}
              </div>
              <span className={`text-xl ${isCompleted ? 'text-yellow-200 font-bold' : 'text-slate-300'}`}>
                {label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Progress Bar */}
      <div className="space-y-2">
        <div className="flex justify-between text-sm text-yellow-500/80 font-bold px-2">
          <span>התקדמות יומית</span>
          <span>{completedCount} / {totalCount}</span>
        </div>
        <div className="h-4 bg-blue-950 rounded-full overflow-hidden border border-blue-800 shadow-inner">
          <motion.div 
            className="h-full bg-gradient-to-r from-yellow-600 to-yellow-400"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
        </div>
      </div>
    </div>
  );
}
