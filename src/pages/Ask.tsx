import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CategoryFilter } from '../components/CategoryFilter';
import { api } from '../services/api';
import { motion } from 'motion/react';
import { Send, ArrowLeft, Loader2, PenTool } from 'lucide-react';

export const Ask: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    // If not logged in, redirect to login page
    if (!user) {
      navigate('/login');
    } else if (user.mode === 'help') {
      // If user is in "Help Only" mode, they shouldn't ask questions
      setError(language === 'en' 
        ? 'You are currently registered in Helping-Only mode. You can change your role in the navigation header to post questions.'
        : 'თქვენ დარეგისტრირებული ხართ მხოლოდ დახმარების რეჟიმში. კითხვის დასასმელად გთხოვთ შეცვალოთ როლი მენიუში.');
    }
  }, [user, navigate, language]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    if (!title.trim() || !description.trim()) {
      setError(language === 'en' ? 'Please fill out both the title and details.' : 'გთხოვთ, შეავსოთ სათაურიცა და დეტალებიც.');
      return;
    }
    if (selectedCategories.length === 0) {
      setError(language === 'en' ? 'Please select at least one category tag.' : 'გთხოვთ, აირჩიოთ მინიმუმ ერთი კატეგორია.');
      return;
    }

    try {
      setSubmitting(true);
      setError('');

      const response = await api.post('/questions', {
        title: title.trim(),
        description: description.trim(),
        categories: selectedCategories,
        authorId: user.id
      });

      const newQuestion = response.data;
      
      // Navigate to the Question Details page of the newly created question
      navigate(`/question/${newQuestion.id}`);
    } catch (err) {
      console.error('Failed to submit question:', err);
      setError(language === 'en' 
        ? 'An error occurred while publishing your question. Please try again.' 
        : 'კითხვის გამოქვეყნებისას დაფიქსირდა შეცდომა. გთხოვთ, სცადოთ თავიდან.');
    } finally {
      setSubmitting(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:px-6 lg:px-8 font-sans">
      
      {/* Back Link */}
      <button 
        onClick={() => navigate(-1)}
        className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-wider text-slate-500 hover:text-indigo-600 transition-colors mb-8 cursor-pointer dark:text-slate-400 dark:hover:text-indigo-400"
        id="btn-back"
      >
        <ArrowLeft className="w-4 h-4" />
        {t.askBack}
      </button>

      <motion.div 
        initial={{ opacity: 0, scale: 0.99, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800 p-6 sm:p-8 relative overflow-hidden shadow-xl shadow-slate-100/10 dark:shadow-none"
      >
        
        {/* Decorative ambient bubble */}
        <div className="absolute top-0 right-0 w-28 h-28 bg-indigo-50/50 dark:bg-indigo-950/20 rounded-full blur-2xl pointer-events-none" />

        <div className="border-b-2 border-slate-100 dark:border-slate-800 pb-5 mb-6">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 text-white p-3 rounded-2xl shadow-md shadow-indigo-100 dark:shadow-indigo-950/40">
              <PenTool className="w-5 h-5" />
            </div>
            <div>
              <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block">
                {t.askBadge}
              </span>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
                {t.askTitle}
              </h1>
            </div>
          </div>
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-2">
            {t.askDesc}
          </p>
        </div>

        {error && (
          <div className="bg-rose-50 dark:bg-rose-950/20 border-2 border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs font-bold mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div className="space-y-2">
            <label htmlFor="ask-title" className="block text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">
              {t.askTitleLabel}
            </label>
            <input
              id="ask-title"
              type="text"
              required
              disabled={user.mode === 'help'}
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              placeholder={t.askTitlePlaceholder}
              className="block w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-800 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-indigo-500 text-sm font-semibold transition-all"
            />
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <label htmlFor="ask-desc" className="block text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">
              {t.askDetailsLabel}
            </label>
            <textarea
              id="ask-desc"
              required
              disabled={user.mode === 'help'}
              rows={6}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setError('');
              }}
              placeholder={t.askDetailsPlaceholder}
              className="block w-full px-4 py-3.5 bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-800 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-indigo-500 text-sm font-semibold transition-all resize-y"
            />
          </div>

          {/* Categories Selector */}
          <div className="border-t-2 border-slate-100 dark:border-slate-800 pt-5">
            <CategoryFilter
              selectedCategories={selectedCategories}
              onChange={(cats) => {
                setSelectedCategories(cats);
                setError('');
              }}
              multiSelect={true}
              label={t.askSelectCategories}
            />
          </div>

          {/* Submit */}
          <div className="border-t-2 border-slate-100 dark:border-slate-800 pt-6 flex justify-end">
            <button
              type="submit"
              disabled={submitting || user.mode === 'help'}
              className="inline-flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-base hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-xl shadow-indigo-600/20 cursor-pointer"
              id="btn-submit-question"
            >
              {submitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {t.askPosting}
                </>
              ) : (
                <>
                  <Send className="w-5 h-5" />
                  {t.askSubmit}
                </>
              )}
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
