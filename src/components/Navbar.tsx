import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  MessageSquare, 
  Search, 
  LayoutDashboard, 
  PlusCircle, 
  LogOut, 
  LogIn, 
  Menu, 
  X, 
  Sun,
  Moon,
  GraduationCap,
  Edit,
  Check
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const { user, logout, updateMode, updateName } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [editNameValue, setEditNameValue] = useState('');

  const isActive = (path: string) => location.pathname === path;

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    updateMode(e.target.value as 'ask' | 'help' | 'both');
  };

  const navItems = [
    { name: t.navHome, path: '/', icon: MessageSquare, show: true },
    { name: t.navBrowse, path: '/browse', icon: Search, show: !!user },
    { name: t.navDashboard, path: '/dashboard', icon: LayoutDashboard, show: !!user },
    { name: t.navAsk, path: '/ask', icon: PlusCircle, show: !!user && user.mode !== 'help' },
  ];

  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 sticky top-0 z-50 shadow-sm transition-colors duration-300" id="cc-navbar">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-black text-xl italic shadow-md shadow-indigo-100 dark:shadow-indigo-950/40">
                O
              </div>
              <span className="text-2xl font-black tracking-tight text-slate-900 dark:text-white uppercase italic">
                {t.brandName}
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1 lg:space-x-4">
            {navItems.map((item) => {
              if (!item.show) return null;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg font-sans text-sm font-medium transition-all ${
                    isActive(item.path)
                      ? 'bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right actions (User settings / Login status / Lang & Theme toggles) */}
          <div className="hidden md:flex items-center gap-2">
            
            {/* Language & Theme toggles */}
            <div className="flex items-center gap-1.5 mr-2">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 text-slate-400 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all cursor-pointer"
                title={theme === 'light' ? (language === 'en' ? 'Switch to Dark Mode' : 'ბნელ რეჟიმზე გადართვა') : (language === 'en' ? 'Switch to Light Mode' : 'ნათელ რეჟიმზე გადართვა')}
                id="btn-toggle-theme"
              >
                {theme === 'light' ? <Moon className="w-4.5 h-4.5 text-slate-600" /> : <Sun className="w-4.5 h-4.5 text-amber-400" />}
              </button>

              {/* Language Toggle */}
              <button
                onClick={() => setLanguage(language === 'en' ? 'ka' : 'en')}
                className="px-2.5 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border-2 border-slate-100 dark:border-slate-800 hover:border-indigo-100 dark:hover:border-indigo-950 text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-900/40 transition-all cursor-pointer shadow-xs"
                title={language === 'en' ? 'ქართულად გადართვა' : 'Switch to English'}
                id="btn-toggle-language"
              >
                {language === 'en' ? 'KA' : 'EN'}
              </button>
            </div>

            {user ? (
              <div className="flex items-center gap-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-100 dark:border-slate-800 px-3.5 py-1.5 rounded-2xl">
                {isEditingName ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (editNameValue.trim()) {
                        updateName(editNameValue.trim());
                      }
                      setIsEditingName(false);
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      value={editNameValue}
                      onChange={(e) => setEditNameValue(e.target.value)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-xl text-xs font-semibold focus:outline-none focus:border-indigo-500 w-24 text-slate-800 dark:text-slate-200"
                      autoFocus
                      required
                    />
                    <button
                      type="submit"
                      className="p-1 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-950/20 rounded-lg cursor-pointer"
                      title={t.save}
                    >
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingName(false)}
                      className="p-1 text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg cursor-pointer"
                      title={t.cancel}
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-1.5 group/name">
                    <div className="text-right">
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-200">
                        {user.name}
                      </div>
                      <div className="text-[9px] font-black text-slate-400 dark:text-slate-400 uppercase tracking-widest">
                        {t.navRole}
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setEditNameValue(user.name);
                        setIsEditingName(true);
                      }}
                      className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-slate-100/50 dark:hover:bg-slate-800/50 rounded-lg transition-all opacity-0 group-hover/name:opacity-100 focus:opacity-100 cursor-pointer"
                      title={t.editNickname}
                    >
                      <Edit className="w-3 h-3" />
                    </button>
                  </div>
                )}

                <select
                  value={user.mode}
                  onChange={handleModeChange}
                  className="bg-white dark:bg-slate-900 border-2 border-slate-100 dark:border-slate-800 rounded-xl text-xs font-bold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider py-1 px-2.5 focus:ring-2 focus:ring-indigo-400/20 focus:border-indigo-400 focus:outline-none cursor-pointer"
                >
                  <option value="ask">{language === 'en' ? 'Ask' : 'კითხვა'}</option>
                  <option value="help">{language === 'en' ? 'Help' : 'დახმარება'}</option>
                  <option value="both">{language === 'en' ? 'Both' : 'ორივე'}</option>
                </select>

                <button
                  onClick={() => {
                    logout();
                    navigate('/');
                  }}
                  className="p-1.5 text-slate-400 dark:text-slate-300 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/20 rounded-xl transition-all cursor-pointer"
                  title={t.navLogout}
                  id="btn-logout"
                >
                  <LogOut className="w-4 h-4" />
                </button>

                <div className="h-10 w-10 rounded-full bg-orange-400 border-2 border-white dark:border-slate-800 shadow-md flex items-center justify-center text-white font-bold text-sm uppercase">
                  {user.name.charAt(0)}
                </div>
              </div>
            ) : (
              <Link
                to="/login"
                className="inline-flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-2xl font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200 dark:shadow-indigo-950/40"
                id="btn-login-nav"
              >
                <LogIn className="w-5 h-5" />
                {t.navSignIn}
              </Link>
            )}
          </div>

          {/* Mobile menu button & quick settings */}
          <div className="flex items-center gap-1 md:hidden">
            {/* Quick theme toggle on mobile */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-400 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg"
              title="Toggle Theme"
            >
              {theme === 'light' ? <Moon className="w-4.5 h-4.5 text-slate-600" /> : <Sun className="w-4.5 h-4.5 text-amber-400" />}
            </button>

            {/* Quick lang toggle on mobile */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ka' : 'en')}
              className="px-2 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border-2 border-slate-100 dark:border-slate-800 text-slate-600 dark:text-slate-300"
            >
              {language === 'en' ? 'KA' : 'EN'}
            </button>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-500 dark:text-slate-300 hover:text-slate-800 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 focus:outline-none"
              aria-expanded="false"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => {
              if (!item.show) return null;
              const Icon = item.icon;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-base font-medium ${
                    isActive(item.path)
                      ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-300 font-semibold'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.name}
                </Link>
              );
            })}
          </div>

          {user ? (
            <div className="pt-4 pb-3 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/30 px-4">
              <div className="flex items-center justify-between mb-3">
                {isEditingName ? (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (editNameValue.trim()) {
                        updateName(editNameValue.trim());
                      }
                      setIsEditingName(false);
                    }}
                    className="flex items-center gap-1.5"
                  >
                    <input
                      type="text"
                      value={editNameValue}
                      onChange={(e) => setEditNameValue(e.target.value)}
                      className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1 rounded-xl text-sm font-semibold focus:outline-none focus:border-indigo-500 w-40 text-slate-800 dark:text-slate-200"
                      autoFocus
                      required
                    />
                    <button
                      type="submit"
                      className="p-1.5 text-emerald-600 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs cursor-pointer"
                      title={t.save}
                    >
                      <Check className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingName(false)}
                      className="p-1.5 text-slate-400 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl shadow-xs cursor-pointer"
                      title={t.cancel}
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </form>
                ) : (
                  <div className="flex items-center gap-2">
                    <div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-base font-semibold text-slate-800 dark:text-slate-200">{user.name}</span>
                        <button
                          onClick={() => {
                            setEditNameValue(user.name);
                            setIsEditingName(true);
                          }}
                          className="p-1 text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 rounded-lg cursor-pointer"
                          title={t.editNickname}
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {language === 'en' ? 'Active Student Account' : 'აქტიური სტუდენტის ანგარიში'}
                      </div>
                    </div>
                  </div>
                )}
                <button
                  onClick={() => {
                    setIsOpen(false);
                    logout();
                    navigate('/');
                  }}
                  className="flex items-center gap-1 text-sm text-rose-600 dark:text-rose-400 font-medium px-3 py-1.5 rounded-lg hover:bg-rose-50 dark:hover:bg-rose-950/20"
                >
                  <LogOut className="w-4 h-4" />
                  {t.navLogout}
                </button>
              </div>

              <div className="flex items-center justify-between bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl p-3">
                <span className="text-xs font-medium text-slate-500 dark:text-slate-400">{t.navRole}</span>
                <select
                  value={user.mode}
                  onChange={handleModeChange}
                  className="bg-transparent text-xs font-semibold text-slate-700 dark:text-slate-300 py-1 px-2 border-none focus:outline-none cursor-pointer"
                >
                  <option value="ask">{language === 'en' ? 'Ask' : 'კითხვა'}</option>
                  <option value="help">{language === 'en' ? 'Help' : 'დახმარება'}</option>
                  <option value="both">{language === 'en' ? 'Both' : 'ორივე'}</option>
                </select>
              </div>
            </div>
          ) : (
            <div className="p-4 border-t border-slate-100 dark:border-slate-800">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="flex w-full items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl text-base font-semibold hover:bg-indigo-700 transition-all shadow-md"
              >
                <LogIn className="w-5 h-5" />
                {t.navSignIn}
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};
