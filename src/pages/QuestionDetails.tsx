import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { api } from '../services/api';
import { Question, QuestionResponse } from '../types';
import { ResponseCard } from '../components/ResponseCard';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowLeft, 
  MessageSquare, 
  Clock, 
  Hash, 
  Send, 
  Loader2, 
  CheckCircle2, 
  Lock,
  LockKeyholeOpen,
  Calendar,
  AlertCircle
} from 'lucide-react';

export const QuestionDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();

  const [question, setQuestion] = useState<(Question & { responses?: QuestionResponse[] }) | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Response form state
  const [responseContent, setResponseContent] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  const fetchQuestionDetails = async () => {
    if (!id) return;
    try {
      setLoading(true);
      setError('');
      const response = await api.get(`/questions/${id}`);
      setQuestion(response.data);
    } catch (err: any) {
      console.error('Failed to get question details:', err);
      setError(language === 'en' 
        ? 'The question could not be found, or has been deleted.' 
        : 'კითხვა ვერ მოიძებნა ან წაშლილია.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    fetchQuestionDetails();
  }, [id, user, navigate]);

  const handleToggleStatus = async () => {
    if (!question || !user || question.authorId !== user.id) return;

    try {
      const nextStatus = question.status === 'closed' ? 'open' : 'closed';
      
      // Update local storage db directly for simplicity and instant refresh
      const storedQuestions = localStorage.getItem('opendesk_api_questions');
      if (storedQuestions) {
        const questionsList: Question[] = JSON.parse(storedQuestions);
        const updated = questionsList.map((q) => {
          if (q.id === question.id) {
            return { ...q, status: nextStatus };
          }
          return q;
        });
        localStorage.setItem('opendesk_api_questions', JSON.stringify(updated));
      }

      // Re-fetch question details
      await fetchQuestionDetails();
    } catch (err) {
      console.error('Failed to toggle question status:', err);
    }
  };

  const handlePostResponse = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id || !user) return;

    if (!responseContent.trim()) {
      setFormError(language === 'en' ? 'Please enter some answer text before submitting.' : 'გთხოვთ, შეიყვანოთ პასუხი გაგზავნამდე.');
      return;
    }

    try {
      setSubmitting(true);
      setFormError('');

      await api.post('/responses', {
        questionId: id,
        content: responseContent.trim(),
        responderId: user.id,
      });

      setResponseContent('');
      
      // Re-fetch question details to display the new answer instantly
      await fetchQuestionDetails();
    } catch (err) {
      console.error('Failed to add response:', err);
      setFormError(language === 'en' 
        ? 'An error occurred while posting your reply. Please try again.' 
        : 'პასუხის გამოქვეყნებისას დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ თავიდან.');
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'en' ? 'en-US' : 'ka-GE', { 
      weekday: 'long', 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-40 gap-3 font-sans transition-colors duration-300">
        <div className="w-10 h-10 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
        <p className="text-sm font-black text-slate-500 uppercase tracking-widest animate-pulse">
          {language === 'en' ? 'Retrieving question details...' : 'კითხვის დეტალების ჩატვირთვა...'}
        </p>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-4 font-sans transition-colors duration-300">
        <div className="mx-auto h-12 w-12 bg-rose-50 dark:bg-rose-950 text-rose-500 rounded-2xl flex items-center justify-center">
          <AlertCircle className="w-6 h-6" />
        </div>
        <div>
          <h3 className="font-sans font-bold text-slate-800 dark:text-white text-lg">
            {language === 'en' ? 'Question Not Found' : 'კითხვა ვერ მოიძებნა'}
          </h3>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            {error || (language === 'en' ? 'This question thread is no longer available.' : 'ეს კითხვის თემა აღარ არის ხელმისაწვდომი.')}
          </p>
        </div>
        <button
          onClick={() => navigate('/browse')}
          className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold py-2.5 px-5 rounded-xl transition-all cursor-pointer shadow-md inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          {language === 'en' ? 'Back to Browse Feed' : 'უკან კითხვების გვერდზე'}
        </button>
      </div>
    );
  }

  const isAuthor = user?.id === question.authorId;
  const isResponder = user?.mode === 'help' || user?.mode === 'both';
  const responsesList = question.responses || [];

  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
      
      {/* Back Link */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 hover:text-indigo-600 dark:text-slate-400 dark:hover:text-indigo-400 transition-colors mb-8 cursor-pointer"
        id="details-back-btn"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.detailsBack}
      </button>

      {/* Main Question Thread Card */}
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800 shadow-xs p-6 sm:p-8 relative overflow-hidden mb-8" 
        id="question-header-card"
      >
        
        {/* Background decorative accent */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/20 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

        {/* Categories & Actions Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 border-b-2 border-slate-50 dark:border-slate-800 pb-5">
          <div className="flex flex-wrap gap-1.5">
            {question.categories.map((cat) => (
              <span
                key={cat}
                className="bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 text-[10px] font-black px-2.5 py-1 rounded uppercase tracking-wider"
              >
                {t.categories[cat] || cat}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className={`px-2.5 py-1 rounded-full text-[10px] font-black border uppercase tracking-widest font-mono ${
              question.status === 'open' 
                ? 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/25 dark:text-amber-400 dark:border-amber-900/30' 
                : 'bg-slate-100 text-slate-500 border-slate-200 dark:bg-slate-800 dark:text-slate-450 dark:border-slate-700'
            }`}>
              {language === 'en' ? question.status : (question.status === 'open' ? 'ღია' : 'დახურული')}
            </span>

            {/* Author status toggle control */}
            {isAuthor && (
              <button
                onClick={handleToggleStatus}
                className="inline-flex items-center gap-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 text-xs font-bold py-1.5 px-3 rounded-xl border border-slate-200/60 dark:border-slate-750 transition-colors cursor-pointer"
                title={question.status === 'open' ? t.detailsCloseThreadBtn : t.detailsReopenThreadBtn}
                id="btn-toggle-status"
              >
                {question.status === 'open' ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-rose-500" />
                    {t.detailsCloseThreadBtn}
                  </>
                ) : (
                  <>
                    <LockKeyholeOpen className="w-3.5 h-3.5 text-emerald-600" />
                    {t.detailsReopenThreadBtn}
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Question Title */}
        <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block mb-1">
          {t.detailsBadge}
        </span>
        <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight leading-tight">
          {question.title}
        </h1>

        {/* Metadata Date */}
        <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-medium mt-3">
          <Calendar className="w-4 h-4 text-slate-300 dark:text-slate-600" />
          <span>{language === 'en' ? `Published on ${formatDate(question.createdAt)}` : `გამოქვეყნდა: ${formatDate(question.createdAt)}`}</span>
          <span className="text-slate-300 dark:text-slate-700">•</span>
          <span>{language === 'en' ? 'Anonymous Student Post' : 'სტუდენტის ანონიმური პოსტი'}</span>
        </div>

        {/* Detailed Question Description */}
        <p className="text-slate-600 dark:text-slate-300 text-base mt-6 leading-relaxed whitespace-pre-line bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100/50 dark:hover:border-slate-850 p-6 rounded-2xl transition-all">
          {question.description}
        </p>
      </motion.div>

      {/* Responses List Section */}
      <div className="space-y-6" id="responses-section">
        <div className="flex items-center justify-between border-b-2 border-slate-100 dark:border-slate-850 pb-4">
          <h2 className="text-xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-500 dark:text-indigo-400" />
            {t.detailsResponses}
            <span className="text-xs bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 font-extrabold px-3 py-1 rounded-full">
              {responsesList.length}
            </span>
          </h2>
        </div>

        {responsesList.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-white dark:bg-slate-900 border-2 border-dashed border-slate-200 dark:border-slate-850 rounded-3xl p-12 text-center max-w-sm mx-auto space-y-4"
          >
            <div className="w-12 h-12 bg-slate-50 dark:bg-slate-950 text-slate-400 dark:text-slate-500 rounded-2xl flex items-center justify-center mx-auto">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-sans font-black text-slate-800 dark:text-slate-200 text-base uppercase italic">
                {t.detailsNoResponsesTitle}
              </h4>
              <p className="text-slate-400 dark:text-slate-500 text-xs mt-1.5 leading-relaxed">
                {t.detailsNoResponsesDesc}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="space-y-4">
            {responsesList.map((resp, i) => (
              <ResponseCard key={resp.id} response={resp} index={i} />
            ))}
          </div>
        )}
      </div>

      {/* Add Reply Form */}
      {isResponder ? (
        question.status === 'open' ? (
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-12 bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 sm:p-8 shadow-xs space-y-4" 
            id="reply-form-container"
          >
            <h3 className="font-sans font-black text-base text-slate-900 dark:text-white uppercase italic tracking-wide">
              {t.detailsReplyTitle}
            </h3>

            {formError && (
              <div className="bg-rose-50 dark:bg-rose-950 border-2 border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs font-bold">
                {formError}
              </div>
            )}

            <form onSubmit={handlePostResponse} className="space-y-4">
              <div>
                <textarea
                  id="reply-textarea"
                  required
                  rows={4}
                  value={responseContent}
                  onChange={(e) => {
                    setResponseContent(e.target.value);
                    setFormError('');
                  }}
                  placeholder={t.detailsReplyPlaceholder}
                  className="block w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-850 focus:bg-white dark:focus:bg-slate-900 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm font-semibold transition-all resize-y"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <span className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                  {language === 'en' 
                    ? `Posting as Anonymous Peer #${user.id.slice(-4)}`
                    : `ქვეყნდება, როგორც ანონიმური სტუდენტი #${user.id.slice(-4)}`}
                </span>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3.5 rounded-2xl font-bold text-sm hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-lg shadow-indigo-100 dark:shadow-none cursor-pointer"
                  id="btn-submit-reply"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      {t.detailsReplyPosting}
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      {t.detailsReplySubmit}
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          <div className="mt-8 bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2 transition-colors duration-300">
            <Lock className="w-4 h-4 text-slate-400 dark:text-slate-500" />
            {t.detailsClosedWarning}
          </div>
        )
      ) : (
        <div className="mt-8 bg-slate-50 dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-3xl p-6 text-center text-xs font-semibold text-slate-500 dark:text-slate-400 flex items-center justify-center gap-2 transition-colors duration-300">
          <AlertCircle className="w-4 h-4 text-amber-500 dark:text-amber-400" />
          {t.detailsAskOnlyWarning}
        </div>
      )}

    </div>
  );
};
