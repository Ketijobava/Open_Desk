import React from 'react';
import { Link } from 'react-router-dom';
import { Question } from '../types';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { MessageSquare, Calendar, Hash, ArrowUpRight } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  responseCount?: number;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, responseCount = 0 }) => {
  const { language, t } = useLanguage();
  const { theme } = useTheme();

  // Format dates nicely with EN/KA translations
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffMins < 60) {
      if (language === 'en') {
        return diffMins <= 1 ? 'Just now' : `${diffMins}m ago`;
      } else {
        return diffMins <= 1 ? 'ახლახანს' : `${diffMins} წთ წინ`;
      }
    } else if (diffHours < 24) {
      return language === 'en' ? `${diffHours}h ago` : `${diffHours} სთ წინ`;
    } else if (diffDays < 7) {
      return language === 'en' ? `${diffDays}d ago` : `${diffDays} დღის წინ`;
    } else {
      return date.toLocaleDateString(language === 'en' ? 'en-US' : 'ka-GE', { month: 'short', day: 'numeric', year: 'numeric' });
    }
  };

  const getStatusStyle = (status: Question['status']) => {
    switch (status) {
      case 'open':
        return 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:text-amber-400 dark:border-amber-900/30';
      case 'answered':
        return 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:text-emerald-400 dark:border-emerald-900/30';
      case 'closed':
        return 'bg-slate-50 text-slate-500 border-slate-100 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-850';
      default:
        return 'bg-slate-50 text-slate-500 border-slate-100 dark:bg-slate-800/40 dark:text-slate-400 dark:border-slate-850';
    }
  };

  const getStatusText = (status: Question['status']) => {
    if (language === 'en') {
      return status;
    }
    switch (status) {
      case 'open': return 'ღია';
      case 'answered': return 'პასუხგაცემული';
      case 'closed': return 'დახურული';
      default: return status;
    }
  };

  const getAnswerLabel = (count: number) => {
    if (language === 'en') {
      return count === 1 ? 'Answer' : 'Answers';
    }
    return 'პასუხი';
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800 p-6 shadow-xs hover:border-indigo-200 dark:hover:border-indigo-950 hover:shadow-lg hover:shadow-indigo-50/10 dark:hover:shadow-none transition-all duration-300 group flex flex-col sm:flex-row gap-5 h-full relative overflow-hidden" id={`qc-${question.id}`}>
      {/* Side Block for Answer Count */}
      <div className="flex sm:flex-col items-center justify-center bg-slate-50 dark:bg-slate-950 rounded-2xl w-full sm:w-16 h-12 sm:h-16 border border-slate-100 dark:border-slate-850 shrink-0 gap-1.5 sm:gap-0">
        <span className="text-xl font-black text-slate-800 dark:text-slate-100">{responseCount}</span>
        <span className="text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">{getAnswerLabel(responseCount)}</span>
      </div>

      <div className="flex-1 flex flex-col justify-between">
        <div>
          {/* Header - Categories & Status */}
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <div className="flex flex-wrap gap-1">
              {question.categories.slice(0, 3).map((cat) => (
                <span
                  key={cat}
                  className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider"
                >
                  {t.categories[cat] || cat}
                </span>
              ))}
              {question.categories.length > 3 && (
                <span className="bg-slate-100 dark:bg-slate-850 text-slate-500 dark:text-slate-400 text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-wider">
                  +{question.categories.length - 3}
                </span>
              )}
            </div>
            
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border capitalize ${getStatusStyle(question.status)}`}>
              {getStatusText(question.status)}
            </span>
          </div>

          {/* Title */}
          <Link to={`/question/${question.id}`} className="block group/link">
            <h3 className="font-sans font-bold text-lg text-slate-900 dark:text-slate-100 tracking-tight leading-snug group-hover/link:text-indigo-600 dark:group-hover/link:text-indigo-400 transition-colors flex items-start gap-1">
              <span className="line-clamp-2">{question.title}</span>
              <ArrowUpRight className="w-4 h-4 text-slate-300 dark:text-slate-600 group-hover/link:text-indigo-500 dark:group-hover/link:text-indigo-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all shrink-0 mt-1" />
            </h3>
          </Link>

          {/* Description Snippet */}
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 line-clamp-3 leading-relaxed font-sans">
            {question.description}
          </p>
        </div>

        {/* Footer - Date */}
        <div className="flex items-center justify-between border-t border-slate-50 dark:border-slate-850 pt-4 mt-5 text-xs text-slate-400 dark:text-slate-500 font-medium">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-slate-300 dark:text-slate-600" />
            <span>{formatDate(question.createdAt)}</span>
          </div>

          <Link
            to={`/question/${question.id}`}
            className="text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 text-xs font-black uppercase tracking-wider flex items-center gap-1 transition-colors"
          >
            {language === 'en' ? 'View Details' : 'დეტალები'}
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};
