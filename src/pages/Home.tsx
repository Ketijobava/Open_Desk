import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { motion } from 'motion/react';
import { Modal } from '../components/Modal';
import { 
  MessageSquare, 
  HelpCircle, 
  Sparkles, 
  Users, 
  Lock, 
  Compass, 
  PenTool, 
  ArrowRight,
  ShieldAlert,
  Info
} from 'lucide-react';

export const Home: React.FC = () => {
  const { user } = useAuth();
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const navigate = useNavigate();
  const [isPolicyModalOpen, setIsPolicyModalOpen] = useState(false);

  const handleCTA = (targetPath: string) => {
    if (user) {
      navigate(targetPath);
    } else {
      navigate('/login');
    }
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.05
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="bg-slate-50/30 dark:bg-slate-950/20 min-h-[calc(100vh-4rem)] font-sans py-8 transition-colors duration-300">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, scale: 0.98, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative bg-slate-900 text-white py-20 px-6 sm:px-12 md:py-24 md:px-16 rounded-3xl overflow-hidden mb-16 shadow-2xl shadow-slate-900/10 dark:shadow-indigo-950/10"
        >
          {/* Gradients */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-900 via-slate-950 to-slate-950 opacity-95"></div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl opacity-20 -mr-20 -mt-20 pointer-events-none animate-pulse"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500 rounded-full filter blur-3xl opacity-10 -ml-20 -mb-20 pointer-events-none"></div>

          <div className="relative z-10 max-w-3xl mx-auto text-center md:text-left">
            <span className="bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full inline-block mb-6">
              {t.homeHeroSubtitle}
            </span>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-none mb-6 uppercase italic">
              {t.homeHeroTitle} <br className="hidden sm:inline" />
              <span className="text-indigo-400">{t.homeHeroTitleSpan}</span>
            </h1>
            
            <p className="text-slate-300 text-base sm:text-lg md:text-xl max-w-2xl mb-8 leading-relaxed font-sans">
              {t.homeHeroDesc}
            </p>

            {user ? (
              <div className="bg-slate-900/80 backdrop-blur-md border border-slate-800 p-4 rounded-2xl max-w-md mb-8 text-sm flex items-center justify-between gap-4">
                <div className="text-left">
                  <div className="font-bold text-slate-100">{t.homeWelcomeBack}, {user.name}!</div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider mt-0.5">
                    {t.navRole} {user.mode === 'both' ? t.loginModeBoth : user.mode === 'ask' ? t.loginModeAsk : t.loginModeHelp}
                  </div>
                </div>
                <Link 
                  to="/dashboard"
                  className="bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-black uppercase tracking-wider py-2.5 px-4 rounded-xl transition-all shadow-md shadow-indigo-600/20"
                >
                  {t.homeMyDashboard}
                </Link>
              </div>
            ) : null}

            {/* CTA Actions */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button
                onClick={() => handleCTA('/ask')}
                className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-600/30 cursor-pointer group"
                id="cta-ask"
              >
                <PenTool className="w-5 h-5 shrink-0" />
                {t.homeCtaAsk}
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => handleCTA('/browse')}
                className="flex items-center justify-center gap-2 bg-slate-800 text-white border border-slate-700 px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-700 transition-all cursor-pointer"
                id="cta-browse"
              >
                <Compass className="w-5 h-5 text-slate-400 shrink-0" />
                {t.homeCtaBrowse}
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Feature Grids */}
      <motion.section 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800/80 p-8 shadow-xs flex flex-col items-start gap-4 hover:border-indigo-100 dark:hover:border-indigo-950 transition-all duration-300 group hover:shadow-lg hover:shadow-indigo-50/10 dark:hover:shadow-none"
          >
            <div className="p-3.5 bg-indigo-50 dark:bg-indigo-950/40 text-indigo-600 dark:text-indigo-400 rounded-2xl group-hover:scale-105 transition-transform duration-300">
              <Lock className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-black text-xl text-slate-900 dark:text-white uppercase italic">
              {t.homeFeat1Title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              {t.homeFeat1Desc}
            </p>
          </motion.div>

          {/* Card 2 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800/80 p-8 shadow-xs flex flex-col items-start gap-4 hover:border-indigo-100 dark:hover:border-indigo-950 transition-all duration-300 group hover:shadow-lg hover:shadow-indigo-50/10 dark:hover:shadow-none"
          >
            <div className="p-3.5 bg-pink-50 dark:bg-pink-950/40 text-pink-600 dark:text-pink-400 rounded-2xl group-hover:scale-105 transition-transform duration-300">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-black text-xl text-slate-900 dark:text-white uppercase italic">
              {t.homeFeat2Title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              {t.homeFeat2Desc}
            </p>
          </motion.div>

          {/* Card 3 */}
          <motion.div 
            variants={itemVariants}
            className="bg-white dark:bg-slate-900 rounded-3xl border-2 border-slate-100 dark:border-slate-800/80 p-8 shadow-xs flex flex-col items-start gap-4 hover:border-indigo-100 dark:hover:border-indigo-950 transition-all duration-300 group hover:shadow-lg hover:shadow-indigo-50/10 dark:hover:shadow-none"
          >
            <div className="p-3.5 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 rounded-2xl group-hover:scale-105 transition-transform duration-300">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h3 className="font-sans font-black text-xl text-slate-900 dark:text-white uppercase italic">
              {t.homeFeat3Title}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed">
              {t.homeFeat3Desc}
            </p>
          </motion.div>
        </div>

        {/* Disclaimer / Warning Banner with Modal Trigger */}
        <motion.div 
          variants={itemVariants}
          className="mt-12 bg-amber-50/50 dark:bg-amber-950/10 border-2 border-amber-100 dark:border-amber-900/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row gap-5 items-start justify-between"
        >
          <div className="flex flex-col sm:flex-row gap-5 items-start">
            <div className="p-3.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-2xl shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-sans font-black text-base text-slate-900 dark:text-white uppercase tracking-wider">
                {t.homePolicyTitle}
              </h4>
              <p className="text-slate-600 dark:text-slate-400 text-sm mt-1 leading-relaxed max-w-4xl">
                {t.homePolicyDesc}
              </p>
            </div>
          </div>
          <button
            onClick={() => setIsPolicyModalOpen(true)}
            className="inline-flex items-center gap-1.5 self-center bg-amber-100 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/50 px-4 py-2.5 rounded-xl font-bold text-xs transition-all uppercase tracking-wider shrink-0 cursor-pointer"
            id="btn-open-policy"
          >
            <Info className="w-4 h-4" />
            {language === 'en' ? 'More details' : 'დეტალები'}
          </button>
        </motion.div>
      </motion.section>

      {/* Safety Policy Interactive Modal Window */}
      <Modal 
        isOpen={isPolicyModalOpen} 
        onClose={() => setIsPolicyModalOpen(false)} 
        title={t.homePolicyTitle}
      >
        <div className="space-y-4 font-sans text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold text-slate-800 dark:text-white">
            {language === 'en' 
              ? 'OpenDesk is structured entirely around student anonymity, ensuring secure coursework sharing and healthy peer relationships. To keep the campus workspace safe, please read our policies:'
              : 'OpenDesk სრულად აგებულია სტუდენტურ ანონიმურობასა და უსაფრთხოებაზე. გთხოვთ, გაეცნოთ ჩვენს უსაფრთხო გამოყენების წესებს:'}
          </p>

          <div className="bg-slate-50 dark:bg-slate-900 border-l-4 border-indigo-600 p-4 rounded-r-xl">
            <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-xs mb-1">
              {language === 'en' ? '✅ What we encourage:' : '✅ რას ვახალისებთ:'}
            </h5>
            <ul className="list-disc list-inside space-y-1">
              <li>{language === 'en' ? 'Asking study-related academic questions' : 'აკადემიური და სასწავლო კითხვების დასმას'}</li>
              <li>{language === 'en' ? 'Sharing reference notes, practice guides, and course resources' : 'სასწავლო მასალების, ლიტერატურის და რჩევების გაზიარებას'}</li>
              <li>{language === 'en' ? 'Advising on accommodation near campus and housing tips' : 'კამპუსთან ახლოს ბინის ან ოთახის ქირავების რჩევებს'}</li>
              <li>{language === 'en' ? 'Assisting with career development, internships, and portfolio tips' : 'კარიერულ განვითარებას, პორტფოლიოს რჩევებს და სტაჟირებებს'}</li>
            </ul>
          </div>

          <div className="bg-slate-50 dark:bg-slate-900 border-l-4 border-rose-500 p-4 rounded-r-xl">
            <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-xs mb-1">
              {language === 'en' ? '❌ What is strictly prohibited:' : '❌ რა არის მკაცრად აკრძალული:'}
            </h5>
            <ul className="list-disc list-inside space-y-1">
              <li>{language === 'en' ? 'Sharing personal identifiers, phone numbers, or social handles' : 'პირადი ინფორმაციის, ტელეფონის ნომრების ან სოც. ქსელების გაზიარება'}</li>
              <li>{language === 'en' ? 'Bullying, harassment, or posting offensive comments' : 'ბულინგი, შეურაცხმყოფელი კომენტარები ან დისკრიმინაცია'}</li>
              <li>{language === 'en' ? 'Selling services, products, or academic cheating services' : 'კომერციული სერვისების ან გამოცდების დაწერის სერვისების გაყიდვა'}</li>
            </ul>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 border-l-4 border-amber-500 p-4 rounded-r-xl">
            <h5 className="font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider text-xs mb-1">
              {language === 'en' ? '🚨 Mental Health & Emergency Support:' : '🚨 ფსიქოლოგიური და გადაუდებელი დახმარება:'}
            </h5>
            <p className="text-amber-900 dark:text-amber-400 text-xs leading-relaxed">
              {language === 'en'
                ? 'OpenDesk is NOT a crisis intervention or psychiatric emergency hotline. If you are experiencing serious emotional stress, physical danger, or a mental health emergency, please contact:'
                : 'OpenDesk არ არის გადაუდებელი კრიზისული დახმარების პლატფორმა. თუ გადიხართ ემოციურ სტრესს ან გჭირდებათ გადაუდებელი ფსიქოლოგიური დახმარება, გთხოვთ მიმართოთ უნივერსიტეტის ადმინისტრაციას ან დარეკოთ:'}
            </p>
            <p className="font-mono text-xs font-bold text-amber-950 dark:text-amber-200 mt-2">
              📞 {language === 'en' ? 'Emergency Line: 112 / University Student Support Division' : 'გადაუდებელი დახმარება (საქართველოში): 112 / უნივერსიტეტის მხარდაჭერის დეპარტამენტი'}
            </p>
          </div>

          <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-slate-800">
            <button
              onClick={() => setIsPolicyModalOpen(false)}
              className="bg-indigo-600 text-white font-bold text-xs uppercase tracking-wider py-2.5 px-6 rounded-xl hover:bg-indigo-700 transition-all cursor-pointer"
            >
              {language === 'en' ? 'I Understand' : 'გასაგებია'}
            </button>
          </div>
        </div>
      </Modal>

    </div>
  );
};
