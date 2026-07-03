import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import { Question, QuestionResponse } from '../types';
import { QuestionCard } from '../components/QuestionCard';
import { motion, AnimatePresence } from 'motion/react';
import { 
  PlusCircle, 
  Search, 
  HelpCircle, 
  CheckCircle2, 
  Clock, 
  ArrowUpRight, 
  ChevronRight,
  MessageSquare,
  AlertCircle
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [responses, setResponses] = useState<QuestionResponse[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'requests' | 'responses'>('requests');
  const [error, setError] = useState('');

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError('');
      
      const qRes = await api.get('/questions');
      setQuestions(qRes.data);

      // Load responses from localStorage to easily filter user responses
      const storedResponses = localStorage.getItem('opendesk_api_responses');
      if (storedResponses) {
        setResponses(JSON.parse(storedResponses));
      }
    } catch (err) {
      console.error('Failed to load dashboard data:', err);
      setError(language === 'en'
        ? 'An error occurred while loading your history. Please try refreshing.'
        : 'თქვენი ისტორიის ჩატვირთვისას დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ გვერდის განახლება.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    fetchDashboardData();
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  // 1. My Requests: Created by logged-in user
  const myRequests = questions.filter((q) => q.authorId === user.id);

  // 2. My Responses: Questions where logged-in user wrote a response
  const userResponses = responses.filter((r) => r.responderId === user.id);
  const myAnsweredQuestionIds = Array.from(new Set(userResponses.map((r) => r.questionId)));
  const myResponsesQuestions = questions.filter((q) => myAnsweredQuestionIds.includes(q.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 font-sans transition-colors duration-300">
      
      {/* Top Welcome Panel */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 relative overflow-hidden"
      >
        {/* Background glow */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-indigo-50/30 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

        <div className="space-y-1">
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block">
            {t.dashboardBadge}
          </span>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
            {t.dashboardHello}, {user.name} 👋
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm">
            {language === 'en'
              ? 'Manage your questions and view responses you have given to peer students.'
              : 'მართეთ თქვენი კითხვები და იხილეთ პასუხები, რომლებიც სხვა სტუდენტებს გაუზიარეთ.'}
          </p>
        </div>

        {/* Dynamic User Stats widgets */}
        <div className="flex flex-wrap items-center gap-4">
          <div className="bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800/80 px-5 py-3.5 rounded-2xl text-center min-w-[6.5rem]">
            <span className="block text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              {t.dashboardPostedStats}
            </span>
            <span className="text-3xl font-black text-slate-900 dark:text-slate-100 mt-1 block">
              {myRequests.length}
            </span>
          </div>

          <div className="bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800/80 px-5 py-3.5 rounded-2xl text-center min-w-[6.5rem]">
            <span className="block text-[9px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">
              {t.dashboardAnsweredStats}
            </span>
            <span className="text-3xl font-black text-slate-900 dark:text-slate-100 mt-1 block">
              {userResponses.length}
            </span>
          </div>
        </div>
      </motion.div>

      {error && (
        <div className="bg-rose-50 dark:bg-rose-950 border-2 border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs font-bold mb-6 flex items-center gap-2">
          <AlertCircle className="w-5 h-5 shrink-0" />
          {error}
        </div>
      )}

      {/* Tabs Controller */}
      <div className="border-b-2 border-slate-100 dark:border-slate-800 mb-8 flex items-center justify-between">
        <div className="flex space-x-2">
          <button
            onClick={() => setActiveTab('requests')}
            className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-4 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'requests'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
            id="tab-my-requests"
          >
            {t.dashboardTabQuestions}
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
              activeTab === 'requests' 
                ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }`}>
              {myRequests.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('responses')}
            className={`px-5 py-3.5 text-xs font-black uppercase tracking-wider border-b-4 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'responses'
                ? 'border-indigo-600 text-indigo-600 dark:text-indigo-400'
                : 'border-transparent text-slate-400 hover:text-slate-700 dark:hover:text-slate-300'
            }`}
            id="tab-my-responses"
          >
            {t.dashboardTabAnswers}
            <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
              activeTab === 'responses' 
                ? 'bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300' 
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
            }`}>
              {userResponses.length}
            </span>
          </button>
        </div>
      </div>

      {/* Main Tab Views Grid with framer-motion stagger */}
      {loading ? (
        <div className="flex flex-col items-center justify-center py-20 gap-4">
          <div className="w-12 h-12 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <p className="text-sm font-black text-slate-500 dark:text-slate-400 uppercase tracking-widest">
            {language === 'en' ? 'Querying your history logs...' : 'მიმდინარეობს თქვენი ისტორიის ძიება...'}
          </p>
        </div>
      ) : activeTab === 'requests' ? (
        // A. MY REQUESTS (SENDER HISTORY)
        myRequests.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center max-w-md mx-auto space-y-6 shadow-xs"
          >
            <div className="mx-auto h-16 w-16 bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 rounded-2xl flex items-center justify-center">
              <PlusCircle className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-sans font-black text-lg text-slate-900 dark:text-white uppercase italic">
                {t.dashboardNoQuestions}
              </h3>
              <p className="text-slate-400 dark:text-slate-400 text-xs mt-2 leading-relaxed">
                {t.dashboardNoQuestionsDesc}
              </p>
            </div>
            {user.mode !== 'help' ? (
              <button
                onClick={() => navigate('/ask')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3 px-5 rounded-2xl transition-all shadow-lg shadow-indigo-100 cursor-pointer inline-flex items-center gap-1.5"
                id="btn-post-first"
              >
                <PlusCircle className="w-4.5 h-4.5" />
                {t.dashboardAskFirst}
              </button>
            ) : (
              <p className="text-xs text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider italic">
                {t.dashboardNoQuestionsHelpOnly}
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
            id="dashboard-requests-grid"
          >
            {myRequests.map((q) => (
              <QuestionCard 
                key={q.id} 
                question={q} 
                responseCount={responses.filter((r) => r.questionId === q.id).length} 
              />
            ))}
          </motion.div>
        )
      ) : (
        // B. MY RESPONSES (RESPONDER HISTORY)
        myResponsesQuestions.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-12 text-center max-w-md mx-auto space-y-6 shadow-xs"
          >
            <div className="mx-auto h-16 w-16 bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 rounded-2xl flex items-center justify-center">
              <Search className="w-8 h-8" />
            </div>
            <div>
              <h3 className="font-sans font-black text-lg text-slate-900 dark:text-white uppercase italic">
                {t.dashboardNoAnswers}
              </h3>
              <p className="text-slate-400 dark:text-slate-400 text-xs mt-2 leading-relaxed">
                {t.dashboardNoAnswersDesc}
              </p>
            </div>
            {user.mode !== 'ask' ? (
              <button
                onClick={() => navigate('/browse')}
                className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-3 px-5 rounded-2xl transition-all shadow-lg shadow-indigo-100 cursor-pointer inline-flex items-center gap-1.5"
                id="btn-browse-first"
              >
                <Search className="w-4.5 h-4.5" />
                {t.dashboardBrowseFirst}
              </button>
            ) : (
              <p className="text-xs text-amber-600 dark:text-amber-400 font-bold uppercase tracking-wider italic">
                {t.dashboardNoAnswersAskOnly}
              </p>
            )}
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            <div className="bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-850 p-5 rounded-2xl text-xs text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
              {t.dashboardHistoryBanner}
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="dashboard-responses-grid">
              {myResponsesQuestions.map((q) => (
                <QuestionCard 
                  key={q.id} 
                  question={q} 
                  responseCount={responses.filter((r) => r.questionId === q.id).length} 
                />
              ))}
            </div>
          </motion.div>
        )
      )}

    </div>
  );
};
