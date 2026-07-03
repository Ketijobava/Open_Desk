import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { CategoryFilter } from '../components/CategoryFilter';
import { motion } from 'motion/react';
import { GraduationCap, ArrowRight, User, ShieldCheck } from 'lucide-react';

export const Login: React.FC = () => {
  const { login } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [mode, setMode] = useState<'ask' | 'help' | 'both'>('both');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError(language === 'en' ? 'Please enter a username or nickname.' : 'გთხოვთ, მიუთითოთ მეტსახელი.');
      return;
    }
    if ((mode === 'help' || mode === 'both') && selectedCategories.length === 0) {
      setError(language === 'en' ? 'Please select at least one category to help in.' : 'გთხოვთ, აირჩიოთ თუნდაც ერთი კატეგორია დასახმარებლად.');
      return;
    }

    login(name, mode, selectedCategories);
    navigate('/');
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-slate-50/50 dark:bg-slate-950/20 px-4 py-12 sm:px-6 lg:px-8 font-sans transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="max-w-md w-full space-y-8 bg-white dark:bg-slate-900 p-8 rounded-3xl border-2 border-slate-100 dark:border-slate-800/80 shadow-xl shadow-slate-100/10 dark:shadow-none relative overflow-hidden"
      >
        
        {/* Background Decorative Blob */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50/40 dark:bg-indigo-950/10 rounded-full blur-3xl pointer-events-none" />

        <div className="text-center">
          <div className="mx-auto h-14 w-14 bg-indigo-600 text-white rounded-2xl flex items-center justify-center shadow-md shadow-indigo-100 dark:shadow-indigo-950/30">
            <GraduationCap className="w-8 h-8" />
          </div>
          <span className="text-xs font-black uppercase tracking-widest text-indigo-600 dark:text-indigo-400 block mt-4">
            {t.loginBadge}
          </span>
          <h2 className="mt-1 text-center text-3xl font-black text-slate-900 dark:text-white uppercase italic tracking-tight">
            {t.loginTitle}
          </h2>
          <p className="mt-2 text-center text-sm text-slate-500 dark:text-slate-400 max-w">
            {t.loginDesc}
          </p>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          {error && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-rose-50 dark:bg-rose-950/20 border-2 border-rose-100 dark:border-rose-900/40 text-rose-700 dark:text-rose-300 p-4 rounded-2xl text-xs font-bold"
            >
              {error}
            </motion.div>
          )}

          <div className="space-y-4">
            {/* Nickname Input */}
            <div>
              <label htmlFor="name-input" className="block text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">
                {t.loginNickname}
              </label>
              <div className="mt-1.5 relative rounded-md shadow-xs">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 dark:text-slate-500">
                  <User className="w-4.5 h-4.5" />
                </div>
                <input
                  id="name-input"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                  className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-850 focus:bg-white dark:focus:bg-slate-900 rounded-2xl text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-500 focus:outline-none focus:border-indigo-500 text-sm font-semibold transition-all"
                  placeholder={t.loginPlaceholder}
                />
              </div>
            </div>

            {/* Mode Select */}
            <div>
              <label htmlFor="mode-select" className="block text-xs font-black text-slate-700 dark:text-slate-300 uppercase tracking-widest">
                {t.loginModeLabel}
              </label>
              <select
                id="mode-select"
                value={mode}
                onChange={(e) => {
                  const val = e.target.value as 'ask' | 'help' | 'both';
                  setMode(val);
                  setError('');
                  if (val === 'ask') setSelectedCategories([]);
                }}
                className="mt-1.5 block w-full bg-slate-50 dark:bg-slate-950 border-2 border-transparent hover:border-slate-100 dark:hover:border-slate-850 rounded-2xl py-3.5 px-4 text-slate-800 dark:text-slate-200 focus:bg-white dark:focus:bg-slate-900 focus:outline-none focus:border-indigo-500 text-sm font-semibold transition-all"
              >
                <option value="both" className="dark:bg-slate-900">{t.loginModeBoth}</option>
                <option value="ask" className="dark:bg-slate-900">{t.loginModeAsk}</option>
                <option value="help" className="dark:bg-slate-900">{t.loginModeHelp}</option>
              </select>
            </div>

            {/* Helping Preferences (Hidden if 'ask' only) */}
            {mode !== 'ask' && (
              <div className="space-y-2 border-t-2 border-slate-50 dark:border-slate-800/60 pt-4 animate-in fade-in slide-in-from-top-2 duration-300">
                <CategoryFilter
                  selectedCategories={selectedCategories}
                  onChange={(cats) => {
                    setSelectedCategories(cats);
                    setError('');
                  }}
                  multiSelect={true}
                  label={language === 'en' ? 'Select the categories you can help in' : 'აირჩიეთ კატეგორიები, რომლებშიც გსურთ დახმარება'}
                />
                <p className="text-[11px] text-slate-400 dark:text-slate-500 italic">
                  {language === 'en'
                    ? 'You will be shown questions matching these categories when browsing.'
                    : 'თქვენ იხილავთ ამ კატეგორიის კითხვებს დათვალიერებისას.'}
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-950 border-2 border-slate-100 dark:border-slate-800/80 p-4 rounded-2xl">
            <ShieldCheck className="w-6 h-6 text-indigo-500 shrink-0" />
            <span className="text-[11px] leading-snug text-slate-500 dark:text-slate-400 font-bold">
              {t.loginPrivacyWarning}
            </span>
          </div>

          <div>
            <button
              type="submit"
              className="group relative w-full flex justify-center py-4 px-4 border-2 border-transparent text-sm font-black uppercase tracking-wider rounded-2xl text-white bg-indigo-600 hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/20 cursor-pointer"
              id="submit-login"
            >
              {t.loginSubmit}
              <ArrowRight className="w-4 h-4 ml-2 self-center group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
