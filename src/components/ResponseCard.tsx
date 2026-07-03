import React from 'react';
import { QuestionResponse } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { Calendar, UserCheck } from 'lucide-react';

interface ResponseCardProps {
  response: QuestionResponse;
  index: number;
}

export const ResponseCard: React.FC<ResponseCardProps> = ({ response, index }) => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'ka-GE', { 
      month: 'short', 
      day: 'numeric', 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  // Generate a distinct helper pseudonym based on index or ID
  const helperName = language === 'en' 
    ? `Anonymous Peer #${response.responderId.slice(-4)}`
    : `ანონიმური სტუდენტი #${response.responderId.slice(-4)}`;

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border-2 border-slate-100 dark:border-slate-800 flex gap-4 transition-all hover:border-indigo-100 dark:hover:border-indigo-950 hover:shadow-lg hover:shadow-indigo-50/10 dark:hover:shadow-none" id={`rc-${response.id}`}>
      {/* Avatar Icon */}
      <div className="shrink-0">
        <div className="w-10 h-10 rounded-full bg-indigo-600 border-2 border-white dark:border-slate-800 shadow flex items-center justify-center text-white font-black font-sans text-xs italic">
          #{index + 1}
        </div>
      </div>

      {/* Content */}
      <div className="space-y-2 flex-1">
        <div className="flex flex-wrap items-center justify-between gap-1">
          <div className="flex items-center gap-2">
            <span className="font-sans font-bold text-sm text-slate-800 dark:text-slate-200">
              {helperName}
            </span>
            <span className="inline-flex items-center gap-1 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 text-[9px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
              <UserCheck className="w-2.5 h-2.5" />
              {language === 'en' ? 'RESPONDER' : 'დამხმარე'}
            </span>
          </div>

          <div className="flex items-center gap-1 text-[11px] text-slate-400 dark:text-slate-500 font-medium">
            <Calendar className="w-3 h-3 text-slate-300 dark:text-slate-600" />
            <span>{formatDate(response.createdAt)}</span>
          </div>
        </div>

        <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed font-sans whitespace-pre-line bg-slate-50/50 dark:bg-slate-950 p-4 rounded-2xl border border-slate-50 dark:border-slate-850 mt-2">
          {response.content}
        </p>
      </div>
    </div>
  );
};
