export type Language = 'en' | 'ka';

export interface TranslationSchema {
  brandName: string;
  navHome: string;
  navBrowse: string;
  navAsk: string;
  navDashboard: string;
  navSignIn: string;
  navLogout: string;
  navRole: string;
  editNickname: string;
  save: string;
  cancel: string;
  homeHeroSubtitle: string;
  homeHeroTitle: string;
  homeHeroTitleSpan: string;
  homeHeroDesc: string;
  homeWelcomeBack: string;
  homeMyDashboard: string;
  homeCtaAsk: string;
  homeCtaBrowse: string;
  homeFeat1Title: string;
  homeFeat1Desc: string;
  homeFeat2Title: string;
  homeFeat2Desc: string;
  homeFeat3Title: string;
  homeFeat3Desc: string;
  homePolicyTitle: string;
  homePolicyDesc: string;
  loginBadge: string;
  loginTitle: string;
  loginDesc: string;
  loginNickname: string;
  loginPlaceholder: string;
  loginModeLabel: string;
  loginModeBoth: string;
  loginModeAsk: string;
  loginModeHelp: string;
  loginPrivacyWarning: string;
  loginSubmit: string;
  browseBadge: string;
  browseTitle: string;
  browseDesc: string;
  browseRefresh: string;
  browseSmartMatch: string;
  browseSmartMatchInfo: string;
  browseStrictMatch: string;
  browseSearchLabel: string;
  browseSearchPlaceholder: string;
  browseNoQuestions: string;
  browseNoQuestionsDesc: string;
  browseResetFilters: string;
  browsePostInstead: string;
  askBadge: string;
  askTitle: string;
  askDesc: string;
  askTitleLabel: string;
  askTitlePlaceholder: string;
  askDetailsLabel: string;
  askDetailsPlaceholder: string;
  askSelectCategories: string;
  askSubmit: string;
  askPosting: string;
  askBack: string;
  detailsBack: string;
  detailsBadge: string;
  detailsCloseThread: string;
  detailsCloseThreadBtn: string;
  detailsReopenThreadBtn: string;
  detailsResponses: string;
  detailsNoResponsesTitle: string;
  detailsNoResponsesDesc: string;
  detailsReplyTitle: string;
  detailsReplyPlaceholder: string;
  detailsReplySubmit: string;
  detailsReplyPosting: string;
  detailsClosedWarning: string;
  detailsAskOnlyWarning: string;
  dashboardBadge: string;
  dashboardHello: string;
  dashboardPostedStats: string;
  dashboardAnsweredStats: string;
  dashboardTabQuestions: string;
  dashboardTabAnswers: string;
  dashboardHistoryBanner: string;
  dashboardNoQuestions: string;
  dashboardNoQuestionsDesc: string;
  dashboardAskFirst: string;
  dashboardNoQuestionsHelpOnly: string;
  dashboardNoAnswers: string;
  dashboardNoAnswersDesc: string;
  dashboardBrowseFirst: string;
  dashboardNoAnswersAskOnly: string;
  categories: {
    [key: string]: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    brandName: "OpenDesk",
    navHome: "Home",
    navBrowse: "Browse Feed",
    navAsk: "Ask Question",
    navDashboard: "My Dashboard",
    navSignIn: "Sign In",
    navLogout: "Logout",
    navRole: "Role:",
    editNickname: "Edit Nickname",
    save: "Save",
    cancel: "Cancel",
    homeHeroSubtitle: "STUDENT PEER-SUPPORT PLATFORM",
    homeHeroTitle: "Campus questions answered,",
    homeHeroTitleSpan: "completely anonymously.",
    homeHeroDesc: "No pressure. No judgment. Connect with other students to ask for exams advice, coursework tips, or academic peer guidance safely.",
    homeWelcomeBack: "Welcome back",
    homeMyDashboard: "My Dashboard",
    homeCtaAsk: "Ask a Question",
    homeCtaBrowse: "Browse Feed",
    homeFeat1Title: "Complete Anonymity",
    homeFeat1Desc: "Post questions or give answers freely. Your username stays strictly private, utilizing secure local-first sessions so your actual identity is never exposed.",
    homeFeat2Title: "Tailored Support",
    homeFeat2Desc: "Toggle your platform role instantly to ask questions, offer detailed answers, or browse topics matching your course specialization.",
    homeFeat3Title: "Peer Learning",
    homeFeat3Desc: "Connect on midterm preparation, campus accommodation tips, code debugging, and degree plans directly with other students.",
    homePolicyTitle: "Platform Safe Usage Policy",
    homePolicyDesc: "OpenDesk is built exclusively for coursework exchanges, career discussion, and campus life updates. It is strictly NOT a counseling, medical, or mental health emergency platform. For urgent mental, physiological, or professional help, please reach out directly to your university health office or counseling centers.",
    loginBadge: "Get Started",
    loginTitle: "Join OpenDesk",
    loginDesc: "No sign-up form required. Just type a temporary nickname to ask or help anonymously!",
    loginNickname: "Nickname / Handle",
    loginPlaceholder: "e.g. FriendlyGeek, BioMajor99",
    loginModeLabel: "What would you like to do?",
    loginModeBoth: "Both (Ask questions & Help peers)",
    loginModeAsk: "I only want to Ask questions",
    loginModeHelp: "I only want to Help other students",
    loginPrivacyWarning: "We care about your privacy. OpenDesk operates anonymously; other students will only see your custom Q&A pseudonyms.",
    loginSubmit: "Start Connecting",
    browseBadge: "Campus Feed",
    browseTitle: "Active Questions",
    browseDesc: "Browse and help other students solve programming, finance, and exam struggles completely anonymously.",
    browseRefresh: "Refresh Feed",
    browseSmartMatch: "Smart Match Prefs",
    browseSmartMatchInfo: "You chose to help in",
    browseStrictMatch: "Strict Match:",
    browseSearchLabel: "Search Questions",
    browseSearchPlaceholder: "Type keywords...",
    browseNoQuestions: "No Questions",
    browseNoQuestionsDesc: "We could not find any active questions matching your filters. Try clearing tags or toggle strict smart matching off!",
    browseResetFilters: "Reset All Filters",
    browsePostInstead: "Post Question Instead",
    askBadge: "Post Thread",
    askTitle: "Ask an Anonymous Question",
    askDesc: "Publish questions safely. No personal credentials will ever be shared with other campus peers.",
    askTitleLabel: "Short, Descriptive Title",
    askTitlePlaceholder: "e.g. Stuck with recursive algorithms homework in Python",
    askDetailsLabel: "Details and Context",
    askDetailsPlaceholder: "Describe what you need help with. Include any constraints, classes you are taking, or things you already tried study-wise...",
    askSelectCategories: "Select Categories",
    askSubmit: "Publish Anonymously",
    askPosting: "Posting...",
    askBack: "Back",
    detailsBack: "Back",
    detailsBadge: "Campus Q&A Thread",
    detailsCloseThread: "This Q&A thread is currently CLOSED. No further responses can be submitted.",
    detailsCloseThreadBtn: "Close Thread",
    detailsReopenThreadBtn: "Reopen Thread",
    detailsResponses: "Peer Responses",
    detailsNoResponsesTitle: "No Answers Yet",
    detailsNoResponsesDesc: "Be the first to share your expertise or advice and guide this student!",
    detailsReplyTitle: "Offer Your Feedback / Solution Anonymously",
    detailsReplyPlaceholder: "Share detailed steps, study links, or tips. Please keep comments respectful and academic...",
    detailsReplySubmit: "Post Answer",
    detailsReplyPosting: "Posting Solution...",
    detailsClosedWarning: "This Q&A thread is currently CLOSED. No further responses can be submitted.",
    detailsAskOnlyWarning: "You are currently in Asking-Only mode. Switch your active role in the header to answer questions.",
    dashboardBadge: "Student Panel",
    dashboardHello: "Hello",
    dashboardPostedStats: "Posted",
    dashboardAnsweredStats: "Answered",
    dashboardTabQuestions: "My Posted Questions",
    dashboardTabAnswers: "My Peer Answers",
    dashboardHistoryBanner: "Below are the questions you have provided answers or feedback for. Thank you for supporting the campus!",
    dashboardNoQuestions: "No Questions Posted Yet",
    dashboardNoQuestionsDesc: "You haven't posted any anonymous questions yet. Need help with programming, studies, or exams?",
    dashboardAskFirst: "Ask Your First Question",
    dashboardNoQuestionsHelpOnly: "(Switch from \"Helping Only\" in the header to ask questions)",
    dashboardNoAnswers: "No Responses Given",
    dashboardNoAnswersDesc: "You haven't answered any questions yet. Offer help on topics you excel in and support other students!",
    dashboardBrowseFirst: "Browse Question Feed",
    dashboardNoAnswersAskOnly: "(Switch from \"Asking Only\" in the header to help/answer questions)",
    categories: {
      "Academics": "Academics",
      "Programming": "Programming",
      "Career": "Career",
      "Finance": "Finance",
      "Housing": "Housing",
      "Exams": "Exams",
      "Student Life": "Student Life"
    }
  },
  ka: {
    brandName: "OpenDesk",
    navHome: "მთავარი",
    navBrowse: "კითხვები",
    navAsk: "კითხვის დასმა",
    navDashboard: "ჩემი პანელი",
    navSignIn: "შესვლა",
    navLogout: "გასვლა",
    navRole: "როლი:",
    editNickname: "მეტსახელის შეცვლა",
    save: "შენახვა",
    cancel: "გაუქმება",
    homeHeroSubtitle: "სტუდენტური მხარდაჭერის პლატფორმა",
    homeHeroTitle: "კამპუსის კითხვები,",
    homeHeroTitleSpan: "სრულიად ანონიმურად.",
    homeHeroDesc: "ყოველგვარი წნეხისა და განსჯის გარეშე. დაუკავშირდით სხვა სტუდენტებს უსაფრთხოდ, რათა მიიღოთ რჩევები გამოცდებზე, დავალებებსა და კამპუსურ ცხოვრებაზე.",
    homeWelcomeBack: "მოგესალმებით",
    homeMyDashboard: "ჩემი პანელი",
    homeCtaAsk: "კითხვის დასმა",
    homeCtaBrowse: "კითხვების დათვალიერება",
    homeFeat1Title: "სრული ანონიმურობა",
    homeFeat1Desc: "დასვით კითხვები ან გასცემით პასუხები სრულიად დაცულად. თქვენი ვინაობა რჩება ფარული, რაც უზრუნველყოფს სრულ უსაფრთხოებას.",
    homeFeat2Title: "მორგებული მხარდაჭერა",
    homeFeat2Desc: "მომენტალურად შეცვალეთ თქვენი როლი, რათა დასვათ აკადემიური კითხვები ან უპასუხოთ საგნებს თქვენი სპეციალიზაციის მიხედვით.",
    homeFeat3Title: "თანატოლთა სწავლება",
    homeFeat3Desc: "გაუზიარეთ ერთმანეთს გამოცდების გამოცდილება, კამპუსში საცხოვრებლის რჩევები, კოდის დებაგინგი და აკადემიური გეგმები.",
    homePolicyTitle: "უსაფრთხო გამოყენების პოლიტიკა",
    homePolicyDesc: "OpenDesk შექმნილია ექსკლუზიურად სასწავლო დავალებების გაცვლისა და საორგანიზაციო კითხვებისთვის. იგი არ არის პროფესიული, სამედიცინო ან ფსიქოლოგიური დახმარების სივრცე. გადაუდებელი ან კრიზისული სიტუაციების დროს, გთხოვთ, მიმართოთ უნივერსიტეტის შესაბამის სამედიცინო ან საკონსულტაციო სამსახურებს.",
    loginBadge: "დაიწყე აქედან",
    loginTitle: "შემოუერთდი OpenDesk-ს",
    loginDesc: "რეგისტრაციის გარეშე. უბრალოდ ჩაწერეთ დროებითი ფსევდონიმი და დასვით კითხვები ან დაეხმარეთ სხვებს ანონიმურად!",
    loginNickname: "მეტსახელი / ფსევდონიმი",
    loginPlaceholder: "მაგ. FriendlyGeek, BioMajor99",
    loginModeLabel: "რისი გაკეთება გსურთ?",
    loginModeBoth: "ორივე (კითხვების დასმაც და სხვების დახმარებაც)",
    loginModeAsk: "მხოლოდ კითხვების დასმა მსურს",
    loginModeHelp: "მხოლოდ სხვა სტუდენტების დახმარება მსურს",
    loginPrivacyWarning: "ჩვენ ვზრუნავთ თქვენს კონფიდენციალურობაზე. OpenDesk მუშაობს ანონიმურად; სხვა სტუდენტები დაინახავენ მხოლოდ თქვენს ფსევდონიმს.",
    loginSubmit: "დაკავშირება",
    browseBadge: "კამპუსის ფიდი",
    browseTitle: "აქტიური კითხვები",
    browseDesc: "დაათვალიერეთ და დაეხმარეთ სხვა სტუდენტებს პროგრამირების, ფინანსებისა და გამოცდების სირთულეების დაძლევაში სრულიად ანონიმურად.",
    browseRefresh: "განახლება",
    browseSmartMatch: "ინტელექტუალური შესაბამისობა",
    browseSmartMatchInfo: "თქვენი დახმარების სფეროებია",
    browseStrictMatch: "მკაცრი ფილტრი:",
    browseSearchLabel: "ძიება კითხვებში",
    browseSearchPlaceholder: "ჩაწერეთ საკვანძო სიტყვები...",
    browseNoQuestions: "კითხვები ვერ მოიძებნა",
    browseNoQuestionsDesc: "მოცემული ფილტრებით აქტიური კითხვები ვერ მოიძებნა. სცადეთ კატეგორიების გასუფთავება ან გამორთეთ მკაცრი ფილტრი!",
    browseResetFilters: "ფილტრების გასუფთავება",
    browsePostInstead: "კითხვის დასმა",
    askBadge: "ახალი თემა",
    askTitle: "დასვით ანონიმური კითხვა",
    askDesc: "გამოაქვეყნეთ კითხვები სრულიად უსაფრთხოდ. თქვენი პერსონალური მონაცემები არასოდეს გაზიარდება სხვა სტუდენტებთან.",
    askTitleLabel: "მოკლე, აღწერითი სათაური",
    askTitlePlaceholder: "მაგ. პრობლემები მაქვს რეკურსიულ ალგორითმებთან Python-ში",
    askDetailsLabel: "დეტალები და კონტექსტი",
    askDetailsPlaceholder: "დეტალურად აღწერეთ, რაში გჭირდებათ დახმარება. მიუთითეთ საგანი, შეზღუდვები ან რა სცადეთ უკვე პრობლემის გადასაჭრელად...",
    askSelectCategories: "აირჩიეთ კატეგორიები",
    askSubmit: "ანონიმურად გამოქვეყნება",
    askPosting: "ქვეყნდება...",
    askBack: "უკან",
    detailsBack: "უკან",
    detailsBadge: "კითხვა-პასუხის თემა",
    detailsCloseThread: "ეს თემა დახურულია. ახალი პასუხების დამატება შეუძლებელია.",
    detailsCloseThreadBtn: "თემის დახურვა",
    detailsReopenThreadBtn: "თემის გახსნა",
    detailsResponses: "პასუხები",
    detailsNoResponsesTitle: "პასუხები ჯერ არ არის",
    detailsNoResponsesDesc: "იყავით პირველი, ვინც გაუზიარებს გამოცდილებას და დაეხმარება ამ სტუდენტს!",
    detailsReplyTitle: "გააზიარეთ თქვენი რჩევა / პასუხი ანონიმურად",
    detailsReplyPlaceholder: "დაწერეთ დეტალური ნაბიჯები, სასწავლო ბმულები ან რჩევები. გთხოვთ, შეინარჩუნოთ აკადემიური და პატივისცემითი ტონი...",
    detailsReplySubmit: "პასუხის დამატება",
    detailsReplyPosting: "პასუხი იგზავნება...",
    detailsClosedWarning: "ეს თემა დახურულია. ახალი პასუხების დამატება შეუძლებელია.",
    detailsAskOnlyWarning: "თქვენ იმყოფებით მხოლოდ კითხვის რეჟიმში. პასუხის გასაცემად შეცვალეთ როლი მენიუში.",
    dashboardBadge: "სტუდენტის პანელი",
    dashboardHello: "გამარჯობა",
    dashboardPostedStats: "დასმული",
    dashboardAnsweredStats: "პასუხები",
    dashboardTabQuestions: "ჩემი დასმული კითხვები",
    dashboardTabAnswers: "ჩემი პასუხები",
    dashboardHistoryBanner: "ქვემოთ მოცემულია კითხვები, რომლებზეც გაეცით პასუხი ან რჩევა. მადლობა კამპუსის მხარდაჭერისთვის!",
    dashboardNoQuestions: "კითხვები ჯერ არ დაგისვამთ",
    dashboardNoQuestionsDesc: "ჯერჯერობით არცერთი ანონიმური კითხვა არ დაგისვამთ. გჭირდებათ დახმარება პროგრამირებაში, საგნებში თუ გამოცდებში?",
    dashboardAskFirst: "დასვით პირველი კითხვა",
    dashboardNoQuestionsHelpOnly: "(დასასმელად შეცვალეთ მენიუდან როლი \"მხოლოდ დახმარება\"-დან)",
    dashboardNoAnswers: "პასუხები ჯერ არ გაგიციათ",
    dashboardNoAnswersDesc: "ჯერჯერობით არცერთ კითხვაზე არ გაგიციათ პასუხი. დაეხმარეთ სხვა სტუდენტებს საგნებში, რომლებიც კარგად იცით!",
    dashboardBrowseFirst: "კითხვების ფიდის დათვალიერება",
    dashboardNoAnswersAskOnly: "(პასუხების გასაცემად შეცვალეთ მენიუდან როლი \"მხოლოდ კითხვა\"-დან)",
    categories: {
      "Academics": "აკადემიური",
      "Programming": "პროგრამირება",
      "Career": "კარიერა",
      "Finance": "ფინანსები",
      "Housing": "ბინები",
      "Exams": "გამოცდები",
      "Student Life": "სტუდენტური ცხოვრება"
    }
  }
};
