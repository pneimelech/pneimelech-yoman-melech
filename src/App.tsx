import React, { lazy, Suspense, useState } from 'react';
import { RoyalWheel } from './components/RoyalWheel';
import { DailyScroll } from './components/DailyScroll';
import { KingsLedger } from './components/KingsLedger';
import { calendarData } from './data/calendarData';
import { Crown, Calendar, BookOpen, Library, Scroll, CalendarDays, Info } from 'lucide-react';

const HistoricalTimeline = lazy(() => import('./components/HistoricalTimeline').then(module => ({ default: module.HistoricalTimeline })));
const TorahMassorah = lazy(() => import('./components/TorahMassorah').then(module => ({ default: module.TorahMassorah })));
const LexiconView = lazy(() => import('./components/LexiconView').then(module => ({ default: module.LexiconView })));
const CalendarInfo = lazy(() => import('./components/CalendarInfo').then(module => ({ default: module.CalendarInfo })));
const BookBackground = lazy(() => import('./components/BookBackground').then(module => ({ default: module.BookBackground })));

const MONTHS = [
  { id: 'tishri', name: 'תשרי' },
  { id: 'cheshvan', name: 'מר-חשוון' },
  { id: 'kislev', name: 'כסלו' },
  { id: 'tevet', name: 'טבת' },
  { id: 'shvat', name: 'שבט' },
  { id: 'adar', name: 'אדר' },
  { id: 'nisan', name: 'ניסן' },
  { id: 'iyar', name: 'אייר' },
  { id: 'sivan', name: 'סיוון' },
  { id: 'tamuz', name: 'תמוז' },
  { id: 'av', name: 'מנחם-אב' },
  { id: 'elul', name: 'אלול' },
];

const getInitialHebrewDate = () => {
  try {
    const now = new Date();
    const formatter = new Intl.DateTimeFormat('en-US-u-ca-hebrew', {
      month: 'long',
      day: 'numeric'
    });
    const parts = formatter.formatToParts(now);
    
    const dayPart = parts.find(p => p.type === 'day')?.value;
    const monthPart = parts.find(p => p.type === 'month')?.value;

    const HEBREW_MONTH_MAP: Record<string, string> = {
      "Tishri": "tishri",
      "Heshvan": "cheshvan",
      "Kislev": "kislev",
      "Tevet": "tevet",
      "Shevat": "shvat",
      "Adar": "adar",
      "Adar I": "adar", 
      "Adar II": "adar",
      "Nisan": "nisan",
      "Iyar": "iyar",
      "Sivan": "sivan",
      "Tamuz": "tamuz",
      "Av": "av",
      "Elul": "elul"
    };

    if (dayPart && monthPart) {
      const mappedMonth = HEBREW_MONTH_MAP[monthPart];
      if (mappedMonth) {
        return { month: mappedMonth, dayId: `${mappedMonth}-${dayPart}` };
      }
    }
  } catch (e) {
    console.error("Failed to parse hebrew date", e);
  }
  return { month: 'tishri', dayId: 'tishri-1' };
};

type AchievementState = {
  torah: boolean;
  tzedakah: boolean;
  chesed: boolean;
};

const emptyAchievements: AchievementState = { torah: false, tzedakah: false, chesed: false };

const loadAchievements = (dayId: string | null): AchievementState => {
  if (!dayId) return emptyAchievements;
  try {
    const saved = window.localStorage.getItem(`yoman-achievements-${dayId}`);
    return saved ? { ...emptyAchievements, ...JSON.parse(saved) } : emptyAchievements;
  } catch {
    return emptyAchievements;
  }
};

export default function App() {
  const [today] = useState(getInitialHebrewDate);
  const [viewMode, setViewMode] = useState<'calendar' | 'history' | 'torah' | 'lexicon' | 'calendar_rules' | 'background'>('calendar');
  const [selectedMonth, setSelectedMonth] = useState(today.month);
  const [selectedDayId, setSelectedDayId] = useState<string | null>(today.dayId);
  const [achievements, setAchievements] = useState<AchievementState>(() => loadAchievements(today.dayId));

  const selectDay = (dayId: string) => {
    setSelectedDayId(dayId);
    setAchievements(loadAchievements(dayId));
  };

  const updateAchievements: React.Dispatch<React.SetStateAction<AchievementState>> = (action) => {
    setAchievements(previous => {
      const next = typeof action === 'function' ? action(previous) : action;
      if (selectedDayId) {
        window.localStorage.setItem(`yoman-achievements-${selectedDayId}`, JSON.stringify(next));
      }
      return next;
    });
  };

  const goToToday = () => {
    setViewMode('calendar');
    setSelectedMonth(today.month);
    selectDay(today.dayId);
  };

  const monthData = calendarData.filter(d => d.id.startsWith(selectedMonth + '-'));
  const selectedDay = calendarData.find(d => d.id === selectedDayId);

  return (
    <div className="min-h-screen bg-blue-950 text-slate-100 font-heebo" dir="rtl">
      {/* Header */}
      <header className="p-6 text-center border-b border-yellow-600/30 bg-blue-900/50 shadow-lg relative overflow-hidden flex flex-col items-center">
        <div className="flex justify-center relative z-10 drop-shadow-md">
          <img src={`${import.meta.env.BASE_URL}logo-smile-01.png`} alt="פני מלך" className="h-24 object-contain" />
        </div>
        <p className="text-yellow-200/80 mt-2 text-xl relative z-10 hidden sm:block">מיום ליום - יומן מלכותי לילדי ישראל</p>
        
        {/* Navigation Toggle */}
        <div className="relative z-10 mt-6 bg-blue-950/60 p-1 rounded-full flex flex-wrap justify-center gap-1 border border-yellow-600/30">
          <button
            onClick={() => setViewMode('calendar')}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'calendar' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <Calendar className="w-5 h-5 hidden sm:block" />
            לוח השנה
          </button>
          <button
            onClick={() => setViewMode('history')}
            className={`flex items-center gap-2 px-4 sm:px-6 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'history' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <BookOpen className="w-5 h-5 hidden sm:block" />
            אירועים היסטוריים
          </button>
          <button
            onClick={() => setViewMode('torah')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'torah' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <Library className="w-5 h-5 hidden lg:block" />
            תורה ומסורה
          </button>
          <button
            onClick={() => setViewMode('lexicon')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'lexicon' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <Scroll className="w-5 h-5 hidden lg:block" />
            לקסיקון: יצירות ואישים
          </button>
          <button
            onClick={() => setViewMode('calendar_rules')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'calendar_rules' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <CalendarDays className="w-5 h-5 hidden lg:block" />
            מבנה לוח השנה היהודי
          </button>
          <button
            onClick={() => setViewMode('background')}
            className={`flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full transition-all duration-300 font-frank text-lg ${
              viewMode === 'background' 
                ? 'bg-yellow-500 text-blue-950 shadow-md font-bold' 
                : 'text-yellow-400/80 hover:bg-yellow-600/20'
            }`}
          >
            <Info className="w-5 h-5 hidden lg:block" />
            רקע על הספר
          </button>
        </div>
      </header>

      <main className="container mx-auto p-4 flex flex-col lg:flex-row gap-8 mt-8 custom-scrollbar">
        <Suspense fallback={<div className="w-full min-h-[50vh] flex items-center justify-center text-2xl text-yellow-300 font-bold">פותח את אוצר הידע...</div>}>
        {viewMode === 'calendar' ? (
          <>
            {/* Left Column: Wheel & Ledger */}
            <div className="flex-1 flex flex-col gap-8">
              <section className="bg-blue-900/40 rounded-3xl p-6 border border-yellow-600/30 shadow-2xl relative overflow-hidden">
                <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-2">
                  <Crown className="w-8 h-8" />
                  הגלגל המלכותי
                </h2>

                <RoyalWheel 
                  data={monthData} 
                  selectedId={selectedDayId} 
                  onSelect={selectDay}
                  onToday={goToToday}
                  todayId={today.dayId}
                  months={MONTHS}
                  selectedMonth={selectedMonth}
                  onMonthSelect={(m) => {
                    setSelectedMonth(m);
                    const firstDay = calendarData.find(d => d.id.startsWith(m + '-'));
                    if (firstDay) selectDay(firstDay.id);
                  }}
                />
              </section>

              <section className="bg-blue-900/40 rounded-3xl p-6 border border-yellow-600/30 shadow-2xl">
                <KingsLedger achievements={achievements} setAchievements={updateAchievements} />
              </section>
            </div>

            {/* Right Column: Daily Scroll */}
            <div className="flex-[1.5]">
              {selectedDay ? (
                <DailyScroll day={selectedDay} missionCompleted={achievements.chesed} onMissionToggle={() => updateAchievements(previous => ({ ...previous, chesed: !previous.chesed }))} />
              ) : (
                <div className="h-full min-h-[400px] flex items-center justify-center bg-blue-900/20 rounded-3xl border border-blue-800/50 border-dashed">
                  <p className="text-2xl text-blue-300/60 font-frank">בחר יום מהגלגל המלכותי כדי לפתוח את הקלף...</p>
                </div>
              )}
            </div>
          </>
        ) : viewMode === 'history' ? (
          <div className="w-full h-[80vh]">
            <HistoricalTimeline />
          </div>
        ) : viewMode === 'torah' ? (
          <div className="w-full h-[80vh]">
            <TorahMassorah />
          </div>
        ) : viewMode === 'calendar_rules' ? (
          <div className="w-full h-[80vh]">
            <CalendarInfo />
          </div>
        ) : viewMode === 'background' ? (
          <div className="w-full h-[80vh]">
            <BookBackground />
          </div>
        ) : (
          <div className="w-full h-[80vh]">
            <LexiconView />
          </div>
        )}
        </Suspense>
      </main>
    </div>
  );
}
