import React from 'react';
import { Info } from 'lucide-react';

export function BookBackground() {
  return (
    <div className="bg-blue-900/40 rounded-3xl p-6 md:p-8 border border-yellow-600/30 shadow-2xl relative overflow-hidden h-full flex flex-col">
      <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 pointer-events-none"></div>
      
      <h2 className="text-3xl font-frank text-yellow-400 mb-6 text-center flex items-center justify-center gap-3 relative z-10">
        <Info className="w-8 h-8" />
        רקע על הספר
      </h2>

      <div className="flex-1 overflow-y-auto pr-4 custom-scrollbar relative z-10 space-y-8 pb-8 text-slate-200">
        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <p className="text-lg leading-relaxed font-heebo mb-4">
            <strong className="text-yellow-400">"מיום ליום"</strong> הוא יומן תורני לתלמידים, הכולל מידע אנציקלופדי לגילאים הצעירים. חוברת זו הינה הקובץ הראשון שנערך על ידי הרבי עצמו, וזכה לחביבות גדולה על ידי אדמו"ר הריי"צ שהתבטא כי חובה להפיץ אותו במוסדות החינוך היהודיים.
          </p>
        </section>

        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 border-b border-yellow-600/30 pb-3">
            הוצאה לאור
          </h3>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            בשנת תש"ג הוציא הרבי יומן - מעין 'היום יום' לילדים - בשם <strong>ילקוט יומי</strong> ("Young Scholar's Pocket Calendar" באנגלית).
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            הפתגמים המופיעים בלוח מודפסים על סדר השנה הרגילה מא' בתשרי ועד כ"ט באלול.
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            בשנת תש"ד יו"ל לוח נוסף - שמו כבר היה ילקוט יומי - אנציקלופדיה של כיס - יום יום ("Young Scholar's Pocket Encyclopedia" באנגלית) כיוון שלילקוט צורף לקסיקון מושגים יהודיים קצר.
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            החוברות נכתבו על ידי הרבי בלשון הקודש ותורגמו לשפה האנגלית על ידי ר' ניסן מינדל. בתחילת כל אחת מהחוברות הוסיף הרבי מכתב 'לידידי הצעיר', בתור מנהל המרכז לעניני חינוך.
          </p>
          <p className="text-lg leading-relaxed font-heebo">
            לכל שבוע בלוח מוקדשים שני עמודים מקבילים בלבד, כאשר רובו של אחד מהם פנוי לכתיבת המעשים טובים שעשה הילד באותו שבוע; תוך תזכורת – שמהשקיעה ביום שישי עד צאת הכוכבים במוצאי-שבת אסור לכתוב.
          </p>
        </section>

        <section className="bg-blue-950/60 rounded-3xl p-6 border border-yellow-600/20 shadow-inner">
          <h3 className="text-2xl font-frank text-yellow-500 mb-4 border-b border-yellow-600/30 pb-3">
            אודות הלוח
          </h3>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            אדמו"ר הריי"צ עצמו ביאר את מטרת הלוח: "מאז באתי למדינה זו – אדר שני ת"ש – והכרתי את תנאי המקום בערי ארצות הברית וקאנאדא נוכחתי לדעת כי מכתבי התעוררות אין מספיקין וצריכים לעזור גם בחומר ספרותי . . ובהתבונני במצבו הרע של החנוך אשר אלפים ורבבות ילדי אחינו בני ישראל ילידי הארץ אינם יודעים מאומה לא מתורה ולא ממצות, התיעצנו להוציא לאור לוח לילדים בשפת המדינה להכיר את ילדי ישראל עם עיקרי הדת המצות והנהגות טובות, וכבוד חתני הרה"ג ר' מנחם מענדיל שליט"א שניאורסאהן טרח ויגע לסדר את הלוח, וכוונתינו ביחוד בשביל ילדי התלמוד-תורה'ס".
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            אדמו"ר הריי"צ ממשיך ודורש: "על כל אחד ואחד מיראי האלקים ושומרי מצוה החובה . . לכל לראש להתענין ולהכניס עצמו במה שנוגע לחינוך, להפיץ . . את הלוח גם בחנם על חשבון עצמו, אשר מהרבה תלמודי תורה ובתי ספר דורשים אותו, כי הכל משבחים אותו – התוצאה הראשונה כבר אפסה ומדפיסים תוצאה שניה".
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            בהקדמה לאגרות קודש מופיעה סקירה אודות הקובץ בהיותו הספר הראשון שנכתב על ידי הרבי.
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            בהקריאה והקדושה של חודש חשון הופיעה סקירה על הקובץ של שנת תש"ג: הלוח מכיל 128 עמודים ומיוחד במינו. עבור כל יום יש בלוח איזה לימוד לילדים, דינים ומנהגים על פרשת השבוע, הפטורה, מאמרי חז"ל, רעיונות מהחגים, תאריכים היסטוריים, הוראות וכיוצא בזה. לכל יום חול הוקצב מקום מיוחד להערות".
          </p>
          <p className="text-lg leading-relaxed font-heebo mb-4">
            במכתב לרב מנחם זאב גרינגלאס כותב הרבי אודות הקובץ: "הלוח עשה רושם כביר והרבה קופצים עליו".
          </p>
          <p className="text-lg leading-relaxed font-heebo">
            בידינו מצוי מכתב מהרבי למר יוליוס סטולמן בו מאשר קבלת תרומה בסך 500$ עבור הדפסת החוברות.
          </p>
        </section>
      </div>
    </div>
  );
}
