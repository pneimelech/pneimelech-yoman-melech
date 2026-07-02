import React from 'react';
import { ScrollText, BookOpen, Library, BookMarked, Landmark } from 'lucide-react';

export function TorahMassorah() {
  const mishnahOrders = [
    {
      title: 'זְרָעִים',
      subtitle: 'ענייני חקלאות וברכות',
      tractates: ['ברכות', 'פאה', 'דמאי', 'כלאיים', 'שביעית', 'תרומות', 'מעשרות', 'מעשר שני', 'חלה', 'ערלה', 'ביכורים']
    },
    {
      title: 'מוֹעֵד',
      subtitle: 'שבת, חגים וזמנים',
      tractates: ['שבת', 'עירובין', 'פסחים', 'שקלים', 'יומא', 'סוכה', 'ביצה (יום טוב)', 'ראש השנה', 'תענית', 'מגילה', 'מועד קטן', 'חגיגה']
    },
    {
      title: 'נָשִׁים',
      subtitle: 'ענייני משפחה ונישואין',
      tractates: ['יבמות', 'כתובות', 'נדרים', 'נזיר', 'סוטה', 'גיטין', 'קידושין']
    },
    {
      title: 'נְזִיקִין',
      subtitle: 'משפט אזרחי ופלילי',
      tractates: ['בבא קמא', 'בבא מציעא', 'בבא בתרא', 'סנהדרין', 'מכות', 'שבועות', 'עדויות', 'עבודה זרה', 'אבות', 'הוריות']
    },
    {
      title: 'קֳדָשִׁים',
      subtitle: 'קרבנות ובית המקדש',
      tractates: ['זבחים', 'מנחות', 'חולין', 'בכורות', 'ערכין', 'תמורה', 'כריתות', 'מעילה', 'תמיד', 'מידות', 'קינים']
    },
    {
      title: 'טְהָרוֹת',
      subtitle: 'הלכות טומאה וטהרה',
      tractates: ['כלים', 'אהלות', 'נגעים', 'פרה', 'טהרות', 'מקוואות', 'נידה', 'מכשירין', 'זבים', 'טבול יום', 'ידיים', 'עוקצין']
    }
  ];

  return (
    <div className="bg-blue-900/40 rounded-3xl p-6 border border-yellow-600/30 shadow-2xl relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-3 relative z-10">
        <Library className="w-8 h-8" />
        תורה ומסורה
      </h2>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar relative z-10 space-y-8 pb-8 text-slate-200">
        
        {/* תורה שבכתב */}
        <section className="bg-blue-950/60 rounded-3xl p-6 md:p-8 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-6 flex items-center gap-2 border-b border-yellow-600/30 pb-4">
            <ScrollText className="w-7 h-7" />
            א. תורה שבכתב
          </h3>
          <div className="space-y-6 text-lg leading-relaxed font-heebo">
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">חמישה חומשי תורה:</strong>
              משה רבנו כתב את כל חמשת חומשי התורה מפי הגבורה; אפילו הפסוקים המדברים עליו נכתבו בגוף שלישי, שכן כל מילה הוכתבה לו ישירות מאת ה'.
            </p>
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">תרי"ג מצוות:</strong>
              התורה מתארת כיצד ברא ה' את העולם, וכיצד נוצר המין האנושי מאדם וחוה, שנבראו בצלם א-לוהים; כיצד חיו אבותינו אברהם, יצחק ויעקב, וכיצד הפך עם ישראל לאומה שנבחרה לייעוד של "ממלכת כהנים וגוי קדוש" במתן תורה. התורה כוללת תרי"ג (613) מצוות: רמ"ח (248) מצוות עשה ("עשה") ושס"ה (365) מצוות לא תעשה ("אל תעשה"). מצוות אלו מקיפות כל מעגל בחייו של היהודי, החל מחובותיו כלפי חברו ועד לדרכי עבודת ה', כדי לרומם את האדם לפסגות מוסריות ורוחניות.
            </p>
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">מסורה:</strong>
              בנוסף למצוות הכתובות בתורה, לימד ה' את משה הלכות ופירושים נוספים, אותם נצטווה לשנן ולהעביר בעל פה לממשיכיו. ממשיכיו נדרשו אף הם להעביר ולשמר מסורת זו מדור לדור. חוקים ומנהגים רבים אנו מקיימים עד היום במסורת ברורה, ממש כאילו נכתבו במפורש בתורה עצמה.
            </p>
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">נביאים:</strong>
              ספרי הנביאים כוללים את: יהושע, שופטים, שמואל, מלכים, ירמיהו, יחזקאל, ישעיהו ותרי עשר (הכולל 12 נביאים: הושע, יואל, עמוס, עובדיה, יונה, מיכה, נחום, חבקוק, צפניה, חגי, זכריה, מלאכי). ספרי שמואל ומלכים מחולקים כל אחד לשניים (א' ו-ב').
            </p>
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">כתובים:</strong>
              כוללים את המגילות והספרים: רות, תהילים, איוב, משלי, קהלת, שיר השירים, איכה, דניאל, אסתר, עזרא, נחמיה ודברי הימים (א' ו-ב'). כל הספרים הללו נכתבו על ידי נביאים ברוח הקודש.
            </p>
            <div className="bg-blue-900/30 p-4 rounded-xl border-r-4 border-yellow-500">
              בסך הכל קמו לישראל 48 נביאים ו-7 נביאות שנבואותיהם נכתבו בשל הנחיצות שבהן לדורות ולנצח. מלבדם היו בניביאים בישראל בכל דור ודור, אך מאחר שנבואתם הייתה מוגבלת לזמנם בלבד, היא לא הועלתה על הכתב.
            </div>
          </div>
        </section>

        {/* תורה שבעל פה */}
        <section className="bg-blue-950/60 rounded-3xl p-6 md:p-8 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-6 flex items-center gap-2 border-b border-yellow-600/30 pb-4">
            <BookOpen className="w-7 h-7" />
            ב. תורה שבעל-פה
          </h3>
          <div className="space-y-6 text-lg leading-relaxed font-heebo">
            <p>
              תורה שבעל-פה כוללת את כל מה שלמד משה רבינו מפי הגבורה ולא רשם, אלא העביר בעל-פה לבאים אחריו. שלשלת המסורה העבירה זאת מדור לדור כפי שנאמר בפרקי אבות: סֵדֶר מְסִירַת הַתּוֹרָה מִמֹּשֶׁה עַד אַנְשֵׁי כְנֶסֶת הַגְּדוֹלָה משה העביר ליהושע, יהושע לזקנים, זקנים לנביאים, נביאים לאנשי כנסת הגדולה (שחיו בתקופת גלות בבל).
            </p>
            <p>
              אחרוני כנסת הגדולה העבירו את המסורת דרך הזוגות: משמעון הצדיק הלאה לאנטיגנוס ולחכמי הדורות: יוסי בן יועזר ויוסי בן יוחנן 🡐 יהושע בן פרחיה ונתאי הארבלי 🡐 יהודה בן טבאי ושמעון בן שטח 🡐 שמעיה ואבטליון 🡐 הלל ושמאי 🡐 רבן יוחנן בן זכאי ותלמידיו 🡐 רבן שמעון, רבן גמליאל, רבי עקיבא וחבריו... ועד לרבי יהודה הנשיא ("רבנו הקדוש" או בפשטות "רבי").
            </p>
            
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">המשנה:</strong>
              ממשה ועד רבנו הקדוש ההלכות נלמדו בעל-פה ומדור לדור. כאשר ראה רבינו הקדוש כי עקב הרדיפות והצרות עלולים ישראל לשכוח את התורה, החליט להעלות את התורה שבעל פה על הכתב. הוא אסף סביבו את גדולי הדור וקיבץ את ההלכות לפסקיהם בשישה סדרי משנה (ראה הרחבה למטה).
            </p>
            
            <p>
              <strong className="text-yellow-400 font-bold block mb-1">הגמרא:</strong>
              המשניות נכתבו לשם התמצית ללא פלפולים נרחבים. תלמידיו של רבי (שנקראו "אמוראים") המשיכו לדון, להעמיק ולפרש את המשניות (ובברייתות). פסגות הישיבות בבבל וארץ ישראל המשיכו ללימוד ולחקור. לבסוף, רב אשי, גדול הדור ששילב תורה וגדולה, יחד עם רבינא וגאוני בבל, חתמו את הגמרא (התלמוד הבבלי) שבו לומד עם ישראל בהתמדה עד היום. כאלף שנה קודם לכן נחתם בארץ ישראל "התלמוד הירושלמי".
            </p>

            <p>
              <strong className="text-yellow-400 font-bold block mb-1">רבנן סבוראי וגאונים:</strong>
              חכמים אלו פעלו לאחר חתימת הגמרא (סבוראים), ולאחריהם תקופת הגאונים שעמדו בראש ישיבות בבל (כמו רב סעדיה גאון, והאחרון שבהם רב האי גאון).
            </p>

            <p>
              <strong className="text-yellow-400 font-bold block mb-1">ראשונים ואחרונים:</strong>
              לאחר מכן הגיעו עמודי ההוראה: רבנו חננאל, הרי"ף, מאור הגולה (רבנו גרשום), רש"י (רבי שלמה יצחקי) מפרשה הגדול של התורה והתלמוד, הרמב"ם בספרו המקיף 'משנה תורה', בעלי התוספות (נכדי רש"י ותלמידיהם), רבי יעקב 'בעל הטורים', עד לרבי יוסף קארו שחיבר את ה'שולחן ערוך' כספר פסק ברור לכל יהודי יחד עם הגהותיו של הרמ"א. בכל דור קמים גדולי תורה המאירים את הדרך לעם ישראל בתורתם.
            </p>

            <div className="bg-blue-900/40 p-5 rounded-xl border border-yellow-500/50 text-center text-xl font-medium text-yellow-300 shadow-lg mt-4">
              התורה הקדושה – בכתב ובעל פה – היא המתנה הא-לוהית שניתנה לנו דרך משה בהר סיני וממשיכה לעבור מדור לדור עד עצם היום הזה. כשם שה' נצחי, כך התורה נצחית, ובכוח לימודה וקיום המצוות – גם עם ישראל נצחי לעולמי עולמים.
            </div>
          </div>
        </section>

        {/* שישה סדרי משנה */}
        <section className="bg-blue-950/60 rounded-3xl p-6 md:p-8 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-6 flex items-center gap-2 border-b border-yellow-600/30 pb-4">
            <BookMarked className="w-7 h-7" />
            שישה סדרי משנה (ש"ס)
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {mishnahOrders.map((order, idx) => (
              <div key={idx} className="bg-blue-900/50 p-5 rounded-2xl border border-yellow-600/20 hover:border-yellow-500/50 hover:bg-blue-900/70 transition-all duration-300">
                <div className="flex items-center gap-3 mb-3">
                  <div className="bg-yellow-500 text-blue-950 font-bold w-8 h-8 rounded-full flex items-center justify-center text-lg">{idx + 1}</div>
                  <div>
                    <h4 className="text-xl font-frank text-yellow-400 font-bold">{order.title}</h4>
                    <span className="text-sm text-yellow-200/60">{order.subtitle}</span>
                  </div>
                </div>
                <div className="mt-4 border-t border-blue-800 pt-4 flex flex-wrap gap-2">
                  {order.tractates.map((tractate, tIdx) => (
                    <span key={tIdx} className="bg-blue-950 px-2 py-1 rounded text-sm text-slate-300 border border-blue-800/50">
                      {tractate}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
