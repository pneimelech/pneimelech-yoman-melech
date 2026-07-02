import React from 'react';
import { Moon, Sun, CalendarDays, Clock, Hourglass } from 'lucide-react';

export function CalendarInfo() {
  return (
    <div className="bg-blue-900/40 rounded-3xl p-6 md:p-8 border border-yellow-600/30 shadow-2xl relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-3 relative z-10">
        <CalendarDays className="w-8 h-8" />
        מבנה לוח השנה היהודי
      </h2>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar relative z-10 space-y-8 pb-8 text-slate-200">
        
        {/* היממה */}
        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 flex items-center gap-2 border-b border-yellow-600/30 pb-3">
            <Clock className="w-6 h-6" />
            היום (היממה)
          </h3>
          <p className="text-lg leading-relaxed font-heebo">
            בלוח השנה היהודי, היום מתחיל תמיד מן הערב הקודם ("ויהי ערב ויהי בוקר יום אחד"). לדוגמה, יום השבת מתחיל עם שקיעת החמה ביום שישי בערב, ומסתיים במוצאי שבת, עם צאת הכוכבים. בדומה לכך, כל החגים כגון ראש השנה, יום כיפור, סוכות וכו', מתחילים תמיד בערב ומסתיימים עם צאת הכוכבים של יום המחרת.
          </p>
        </section>

        {/* השבוע */}
        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 flex items-center gap-2 border-b border-yellow-600/30 pb-3">
            <Hourglass className="w-6 h-6" />
            השבוע
          </h3>
          <p className="text-lg leading-relaxed font-heebo">
            ימות השבוע מתחילים ביום ראשון (אשר מתחיל למעשה כבר במוצאי שבת, בתחילת הלילה), ונגמרים עם סיומו של יום השבת שלאחריו.
          </p>
        </section>

        {/* החודש */}
        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 flex items-center gap-2 border-b border-yellow-600/30 pb-3">
            <Moon className="w-6 h-6" />
            החודש
          </h3>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            היהודים קובעים את לוח השנה שלהם לפי פעימות הירח (מולד הלבנה). החודש היהודי מתחיל תמיד עם כל חפיפה של מולד הירח מחדש. מכיוון שהזמן הממוצע בין מולד למולד אורך בדיוק 29 ימים וחצי ועוד כ-44 דקות (כ"ט ימים, י"ב שעות, ו-תשצ"ג חלקים), וכדי למנוע שברי ימים בתוך חודש – אנו מתאימים את אורך החודשים. כל חודש הוא בעל 30 ימים (חודש מלא) או 29 ימים (חודש חסר).
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            עם הזמן, אותן דקות עודפות במולד, מצטברות בהדרגה לכדי צורך באיזון הרבעים והחצאים. כדי להכיל אותן, משחקים עם אורכם של חודשי חשוון וכסלו: לעיתים שניהם בני 30 ימים, לעיתים שניהם בני 29 ימים, ולעיתים (כמו ברוב השנים) חשוון בן 29 וכסלו בן 30.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
            {/* 30 Days */}
            <div className="bg-blue-950/40 rounded-2xl border border-yellow-600/20 overflow-hidden flex flex-col shadow-inner">
              <div className="bg-blue-900/40 py-3 text-center border-b border-yellow-600/20">
                <strong className="text-yellow-400 font-bold text-lg mb-1 block">30 יום תמיד</strong>
                <span className="text-yellow-200/60 text-sm">חודשים מלאים</span>
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                {['תשרי', 'שבט', "אדר א' (בשנה מעוברת)", 'ניסן', 'סיוון', 'מנחם-אב'].map(h => 
                  <div key={h} className="bg-blue-900/30 px-3 py-2 rounded-lg border border-blue-800/50 text-center text-slate-200 font-medium whitespace-nowrap overflow-hidden text-ellipsis">{h}</div>
                )}
              </div>
            </div>
            
            {/* 29 Days */}
            <div className="bg-blue-950/40 rounded-2xl border border-yellow-600/20 overflow-hidden flex flex-col shadow-inner">
              <div className="bg-blue-900/40 py-3 text-center border-b border-yellow-600/20">
                <strong className="text-yellow-400 font-bold text-lg mb-1 block">29 יום תמיד</strong>
                <span className="text-yellow-200/60 text-sm">חודשים חסרים</span>
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                {['טבת', 'אדר (הסמוך לניסן)', 'אייר', 'תמוז', 'אלול'].map(h => 
                  <div key={h} className="bg-blue-900/30 px-3 py-2 rounded-lg border border-blue-800/50 text-center text-slate-200 font-medium whitespace-nowrap overflow-hidden text-ellipsis">{h}</div>
                )}
              </div>
            </div>

            {/* 29/30 Days */}
            <div className="bg-blue-950/40 rounded-2xl border border-yellow-600/20 overflow-hidden flex flex-col shadow-inner">
              <div className="bg-blue-900/40 py-3 text-center border-b border-yellow-600/20">
                <strong className="text-yellow-400 font-bold text-lg mb-1 block">29 או 30 יום</strong>
                <span className="text-yellow-200/60 text-sm">חודשים משתנים</span>
              </div>
              <div className="p-4 flex flex-col gap-2 flex-1">
                {['חשוון', 'כסלו'].map(h => 
                  <div key={h} className="bg-blue-900/30 px-3 py-2 rounded-lg border border-blue-800/50 text-center text-slate-200 font-medium whitespace-nowrap overflow-hidden text-ellipsis">{h}</div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* השנה */}
        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 flex items-center gap-2 border-b border-yellow-600/30 pb-3">
            <Sun className="w-6 h-6" />
            השנה והעיבור
          </h3>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            בדיוק כשם שאת החודשים אנו לא מחלקים לימים שבורים, כך פועלות השנים – השנה חייבת להיות מורכבת מחודשים שלמים. עם זאת, התורה מצווה באופן מפורש על השארת המועדים בעונות הספציפיות להם, כמו חג הפסח באביב תמיד. משום שהעונות נגזרות משנת השמש האורכת כ-365 ימים ורבע, בעוד שישים ושנים עשר מחזורי שנת הירח קצרים יותר, מגיעים לאורך שבין 353 ויורדים לכדי 355 ימים. כך דרושה מערכת שמאתאמת ומווסתת את השנה.
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            ההתאמה מבוססת על שיטת מחזורים של 19 שנים ("מחזור קטן"). במהלך כל מחזור כזה, השנים במקומות ה: 3, 6, 8, 11, 14, 17, ו-19 יהיו "שנים מעוברות". השנה היהודית המעוברת מוסיפה, בשונה מהלועזית, חודש מלא בן 30 יום! והיא מוסיפה את חודש השנה המעובר - אדר א', כדי שיהיו אדר א' ואדר ב'. ובכך אנו מייצבים שנה עם 13 חודשים ארוכים המסדרת באופן מושלם בחזרה את פער ימות החמה.
          </p>
          
          <div className="bg-yellow-900/20 border-r-4 border-yellow-500 p-4 rounded-l-xl text-yellow-100 italic">
            <strong>הידעתם? מתוך המהדורה המקורית של הספר (שנת ה'תש"ג, 1943):</strong> "השנה הנוכחית היא שנת 5703 לבריאת העולם, והיא השנה ה-3 למחזור ה-301. לפיכך, על בסיס החישוב שלמעלה, מדובר בשנה מעוברת של 13 חודשים המורכבת מ-383 ימים, אשר בהחלטה מיוחדת חשוון וגם כסלו יהיו שניהם בני 29 ימים."
          </div>
        </section>

      </div>
    </div>
  );
}
