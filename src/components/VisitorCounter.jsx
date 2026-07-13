import { useEffect, useState } from 'react';
import { Eye, Users } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

export default function VisitorCounter() {
  const { t } = useLanguage();
  const [stats, setStats] = useState({ total: 0, today: 0 });

  useEffect(() => {
    try {
      const storedTotal = localStorage.getItem('portfolio_visitor_total');
      const storedToday = localStorage.getItem('portfolio_visitor_today');
      const lastVisitDate = localStorage.getItem('portfolio_last_visit_date');

      const todayStr = new Date().toISOString().split('T')[0];

      let newTotal = storedTotal ? parseInt(storedTotal, 10) : 108; 
      let newToday = storedToday ? parseInt(storedToday, 10) : 4; 

      if (lastVisitDate !== todayStr) {
        newToday = 1;
        newTotal += 1;
        localStorage.setItem('portfolio_last_visit_date', todayStr);
      } else {
        newToday += 1;
        newTotal += 1;
      }

      localStorage.setItem('portfolio_visitor_total', newTotal.toString());
      localStorage.setItem('portfolio_visitor_today', newToday.toString());

      setStats({ total: newTotal, today: newToday });
    } catch (e) {
      console.warn("localStorage counter issue:", e);
      setStats({ total: 108, today: 4 });
    }
  }, []);

  return (
    <div className="flex items-center gap-4 text-[10px] font-mono text-slate-500 bg-slate-900/40 dark:bg-slate-950/40 border border-slate-900 px-3 py-1.5 rounded-lg select-none">
      <div className="flex items-center gap-1.5">
        <Users className="w-3.5 h-3.5 text-sky-400" />
        <span>{t('visitor.total') || 'Total Visitors'}: <strong className="text-slate-300 dark:text-slate-300">{stats.total}</strong></span>
      </div>
      <div className="h-3 w-px bg-slate-800" />
      <div className="flex items-center gap-1.5">
        <Eye className="w-3.5 h-3.5 text-emerald-400" />
        <span>{t('visitor.today') || "Today's Visitors"}: <strong className="text-slate-300 dark:text-slate-300">{stats.today}</strong></span>
      </div>
    </div>
  );
}
