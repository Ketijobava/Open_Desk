import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import { Question, QuestionResponse } from '../types';
import { QuestionCard } from '../components/QuestionCard';
import { CategoryFilter } from '../components/CategoryFilter';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Sparkles, 
  RefreshCw, 
  HelpCircle, 
  AlertCircle,
  LayoutGrid,
  Filter
} from 'lucide-react';

export const Browse: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<QuestionResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Filtering states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [matchPreferences, setMatchPreferences] = useState(false);

  // Load questions and answers count helper
  const fetchData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const qRes = await api.get('/questions');
      setQuestions(qRes.data);

      // Load responses directly from localStorage to compute responseCount easily
      const storedResponses = localStorage.getItem('opendesk_api_responses');
      if (storedResponses) {
        setResponses(JSON.parse(storedResponses));
      }
    } catch (err) {
      console.error('Failed to browse questions:', err);
      setError(language === 'en' 
        ? 'Could not load active questions feed. Please try again.' 
        : 'აქტიური კითხვების ჩატვირთვა ვერ მოხერხდა. გთხოვთ, სცადოთ თავიდან.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchData();

    // If the user has helping categories selected and they are a Helper or Both,
    // default matching logic to TRUE as requested.
    if ((user.mode === 'help' || user.mode === 'both') && user.selectedCategories && user.selectedCategories.length > 0) {
      setMatchPreferences(true);
    }
  }, [user, navigate]);

  // Handle matching logic filter helper
  const filteredQuestions = questions.filter((q) => {
    // 1. Search Query filter (matches Title or Description)
    if (searchQuery.trim()) {
      const qText = `${q.title} ${q.description}`.toLowerCase();
      if (!qText.includes(searchQuery.toLowerCase())) {
        return false;
      }
    }

    // 2. Helping Categories matching logic
    if (matchPreferences && user?.selectedCategories && user.selectedCategories.length > 0) {
      // Show only questions tagged with AT LEAST one of their helper categories
      const hasMatch = q.categories.some((cat) => user.selectedCategories?.includes(cat));
      if (!hasMatch) return false;
    }

    // 3. Category badge filters selected manually
    if (selectedFilters.length > 0) {
      // Filter questions matching ALL or ANY selected manual filter tags
      const matchesFilter = selectedFilters.every((filterCat) => q.categories.includes(filterCat));
      if (!matchesFilter) return false;
    }

    return true;
  });

  const getResponseCount = (questionId: string) => {
    return responses.filter((r) => r.questionId === questionId).length;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans transition-colors duration-300">
      
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 border-b-2 border-slate-100 dark:border-slate-800/60 pb-6">
        <div>
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block mb-1">
            {t.browseBadge}
          </span>
          <h1 className="text-4xl font-black text-slate-950 dark:text-white uppercase italic tracking-tight flex items-center gap-2">
            {t.browseTitle}
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {t.browseDesc}
          </p>
        </div>

        {/* Action controls */}
        <button
          onClick={fetchData}
          className="self-start md:self-center inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-300 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-950 px-4 py-2.5 rounded-2xl transition-all cursor-pointer shadow-xs"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
          {t.browseRefresh}
        </button>
      </div>

      {/* Main Content Layout (Sidebar Filters + Main Grid) */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Filter Pane */}
        <div className="space-y-6 lg:col-span-1">
          {/* Matching Logic Preferences card */}
          {(user?.mode === 'help' || user?.mode === 'both') && user.selectedCategories && user.selectedCategories.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-indigo-50/50 dark:bg-indigo-950/20 border-2 border-indigo-100 dark:border-indigo-900/40 rounded-3xl p-6 space-y-4"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-indigo-600 dark:text-indigo-400 shrink-0" />
                <h3 className="font-sans font-black text-xs text-indigo-900 dark:text-indigo-300 uppercase tracking-wider">
                  {t.browseSmartMatch}
                </h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400 text-xs leading-relaxed">
                {t.browseSmartMatchInfo}: <span className="font-bold text-indigo-700 dark:text-indigo-300 uppercase tracking-wide">
                  {user.selectedCategories.map(cat => t.categories[cat] || cat).join(', ')}
                </span>.
              </p>
              
              <div className="flex items-center justify-between border-t border-indigo-100/50 dark:border-indigo-900/30 pt-3">
                <span className="text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  {t.browseStrictMatch}
                </span>
                <button
                  type="button"
                  onClick={() => setMatchPreferences(!matchPreferences)}
                  className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                    matchPreferences ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-sm ring-0 transition duration-200 ease-in-out ${
                      matchPreferences ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </motion.div>
          )}

          {/* Search and Filters card */}
          <div className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-xs space-y-6">
            <div className="space-y-2">
              <label htmlFor="search-input" className="block text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">
                {t.browseSearchLabel}
              </label>
              <div className="relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <Search className="w-4 h-4" />
                </div>
                <input
                  id="search-input"
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.browseSearchPlaceholder}
                  className="block w-full pl-10 pr-3 py-3 bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-800 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-550 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-indigo-500 text-xs font-bold transition-all"
                />
              </div>
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-5">
              <CategoryFilter
                selectedCategories={selectedFilters}
                onChange={setSelectedFilters}
                multiSelect={true}
                label={language === 'en' ? 'Manual Filter Tag' : 'მექანიკური ფილტრი'}
              />
              {selectedFilters.length > 0 && (
                <button
                  onClick={() => setSelectedFilters([])}
                  className="text-xs text-indigo-600 dark:text-indigo-400 font-black uppercase tracking-wider hover:underline mt-3 inline-block cursor-pointer"
                >
                  {language === 'en' ? 'Clear filter badges' : 'ფილტრების გასუფთავება'}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Right feed display */}
        <div className="lg:col-span-3 space-y-6">
          
          {loading ? (
            <div className="flex flex-col items-center justify-center py-24 gap-4">
              <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
              <p className="text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest animate-pulse">
                {language === 'en' ? 'Querying active campus questions...' : 'მიმდინარეობს აქტიური კითხვების ძიება...'}
              </p>
            </div>
          ) : error ? (
            <div className="bg-rose-50 dark:bg-rose-950/20 border-2 border-rose-100 dark:border-rose-900/40 rounded-3xl p-6 flex items-start gap-4 animate-in fade-in duration-300">
              <AlertCircle className="w-6 h-6 text-rose-600 shrink-0" />
              <div>
                <h4 className="font-sans font-black text-base text-rose-950 dark:text-rose-300 uppercase tracking-wide">
                  {language === 'en' ? 'Connection Failed' : 'კავშირი ვერ დამყარდა'}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{error}</p>
              </div>
            </div>
          ) : filteredQuestions.length === 0 ? (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center max-w-md mx-auto space-y-6 shadow-xs"
            >
              <div className="mx-auto h-16 w-16 bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 rounded-2xl flex items-center justify-center">
                <LayoutGrid className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-sans font-black text-slate-900 dark:text-white text-xl uppercase italic">
                  {t.browseNoQuestions}
                </h3>
                <p className="text-slate-400 dark:text-slate-500 text-xs mt-2 leading-relaxed">
                  {t.browseNoQuestionsDesc}
                </p>
              </div>
              
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() => {
                    setSelectedFilters([]);
                    setSearchQuery('');
                    setMatchPreferences(false);
                  }}
                  className="bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold py-3 px-5 rounded-2xl transition-all cursor-pointer"
                >
                  {t.browseResetFilters}
                </button>
                {user?.mode !== 'help' && (
                  <button
                    onClick={() => navigate('/ask')}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3 px-5 rounded-2xl transition-all shadow-md shadow-indigo-100 cursor-pointer"
                  >
                    {t.browsePostInstead}
                  </button>
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-6" 
              id="questions-grid"
            >
              {filteredQuestions.map((q) => (
                <QuestionCard 
                  key={q.id} 
                  question={q} 
                  responseCount={getResponseCount(q.id)} 
                />
              ))}
            </motion.div>
          )}

        </div>
      </div>

    </div>
  );
};
