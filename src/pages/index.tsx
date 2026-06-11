import dynamic from 'next/dynamic';
import {FC, memo, useState} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Contact from '../components/Sections/Contact';
import Footer from '../components/Sections/Footer';
import Hero from '../components/Sections/Hero';
import Portfolio from '../components/Sections/Portfolio';
import Resume from '../components/Sections/Resume';
import Quiz from '../components/Sections/Quiz';
import Testimonials from '../components/Sections/Testimonials';
import {homePageMeta} from '../data/data';

// eslint-disable-next-line react-memo/require-memo
const Header = dynamic(() => import('../components/Sections/Header'), {ssr: false});

// --- FULL SITE GLOBAL TRANSLATIONS DICTIONARY ---
const translations = {
  en: {
    settingsTitle: 'Site Settings',
    readingMode: 'Reading Mode',
    langLabel: 'Language',
    quizTitle: 'Engineering Knowledge Quiz',
    quizSub: 'Test your real-time diagnostics, fluids, and systems optimization knowledge.',
    blogTitle: 'Engineering Insights Blog',
    blogSub: 'Technical logs, system diagnostics, and mechanical design entries.',
    score: 'Score',
    question: 'Question',
    playAgain: 'Play Again',
    completed: 'Quiz Completed!',
    nextBtn: 'Next Question →',
    finishBtn: 'Finish Quiz',
    readLog: 'Read Full Log →',
    closeArt: 'Close Article',
    // Dynamic Blog Translation Data
    blog1Tag: 'Fluid & Energy Systems',
    blog1Title: 'Optimizing Hydrokinetic Wake Recovery Parameters',
    blog1Summary: 'An analytical breakdown of fluid wake configurations. This entry details how modifying geometric parameters in solid modeling designs directly mitigates energy drop-offs.',
    blog1Content: 'Hydrokinetic turbines extract kinetic energy from moving water currents. However, a major issue in farm design is the "wake effect," where fluid passing a turbine loses velocity and increases in turbulence. Our recent layout modeling shows that tweaking the blade profiles and modifying downstream spacing allows secondary recovery arrays to capture up to 34% more residual kinetic energy.',
    blog2Tag: 'Electrical Installations',
    blog2Title: 'The Mechanical & Electrical Architecture of TT Earthing',
    blog2Summary: 'Why absolute schema accuracy matters in complex power layouts. Reviewing independent grounding electrodes and protection loops.',
    blog2Content: 'In industrial and heavy structural engineering installations, the TT grounding system offers high reliability by separating the transformer neutral earth from the local frame earth. The main challenge with a TT grid configuration is managing the higher fault loop impedance.',
    // Dynamic Questions Translation Data
    q1Text: 'Which electrical grounding configuration features an earthed transformer neutral and connects exposed frames to an independent local earth electrode?',
    q2Text: 'In engineering solid modeling software, which geometric relation ensures two distinct cylindrical surfaces or circular paths lock onto the exact same centerline?',
    q3Text: 'What fluid mechanics phenomenon causes alternating low-pressure vortices to form in the wake of an object, deeply impacting hydrokinetic energy extraction systems?',
  },
  ar: {
    settingsTitle: 'إعدادات الموقع',
    readingMode: 'وضع القراءة',
    langLabel: 'اللغة',
    quizTitle: 'اختبار المعرفة الهندسية',
    quizSub: 'اختبر معلوماتك في التشخيص الميكانيكي، حركية السوائل، وتحسين الأنظمة.',
    blogTitle: 'مدونة الرؤى الهندسية',
    blogSub: 'سجلات تقنية، تشخيص الأنظمة، وملاحظات التصميم الميكانيكي.',
    score: 'النتيجة',
    question: 'السؤال',
    playAgain: 'اللعب مجدداً',
    completed: 'تم إكمال الاختبار!',
    nextBtn: 'السؤال التالي ←',
    finishBtn: 'إنهاء الاختبار',
    readLog: 'قراءة السجل الكامل ←',
    closeArt: 'إغلاق المقال',
    // Dynamic Blog Translation Data
    blog1Tag: 'أنظمة الموائع والطاقة',
    blog1Title: 'تحسين معايير استعادة حركية الموائع في منطقة المجرى الخلفي',
    blog1Summary: 'تحليل هيكلي لتهيئة مجاري السوائل الخلفية. يوضح هذا السجل كيف يساهم تعديل المعايير الهندسية في نماذج التصميم في الحد من فاقد الطاقة.',
    blog1Content: 'تستخرج التوربينات الحركية المائية طاقة الحركة من التيارات المائية الجارية. ومع ذلك، فإن مشكلة رئيسية في تصميم المصفوفات هي "تأثير المجرى الخلفي"، حيث تفقد السوائل المارة بالتوربين سرعتها وتزداد اضطراباً. تُظهر نماذجنا الأخيرة أن ضبط ميزات الشفرات وتعديل المسافات يسمح للمصفوفات الثانوية بالتقاط ما يصل إلى 34% أكثر من طاقة الحركة المتبقية.',
    blog2Tag: 'التركيبات الكهربائية',
    blog2Title: 'البنية الميكانيكية والكهربائية لنظام التأريض TT',
    blog2Summary: 'لماذا تهم الدقة المطلقة للمخططات الهندسية في شبكات الطاقة المعقدة. مراجعة أقطاب التأريض المستقلة وحلقات الحماية.',
    blog2Content: 'في المنشآت الصناعية والهندسية الثقيلة، يوفر نظام التأريض TT موثوقية عالية من خلال فصل أرضي محايد المحول عن أرضي الهياكل المحلية. التحدي الرئيسي في تكوين شبكة TT هو إدارة مقاومة حلقة العطل الأعلى.',
    // Dynamic Questions Translation Data
    q1Text: 'أي تهيئة تأريض كهربائي تتميز بحيادي محول مؤرض وتربط الإطارات المكشوفة بقضيب تأريض محلي مستقل؟',
    q2Text: 'في برامج النمذجة الهندسية الصلبة، أي علاقة هندسية تضمن قفل سطحين أسطوانيين أو مسارين دائريين على نفس خط المركز تماماً؟',
    q3Text: 'ما هي الظاهرة الميكانيكية للسوائل التي تتسبب في تشكيل دوامات ضغط منخفض متناوبة في مؤخرة الجسم، مما يؤثر بعمق على أنظمة استخراج طاقة الحركة المائية؟',
  },
  fr: {
    settingsTitle: 'Paramètres du Site',
    readingMode: 'Mode de Lecture',
    langLabel: 'Langue',
    quizTitle: 'Quiz de Connaissances en Ingénierie',
    quizSub: 'Testez vos connaissances en diagnostic thermique, mécanique des fluides et optimisation des systèmes.',
    blogTitle: 'Blog d\'Insights en Ingénierie',
    blogSub: 'Rapports techniques, diagnostics système et notes de conception mécanique.',
    score: 'Score',
    question: 'Question',
    playAgain: 'Rejouer',
    completed: 'Quiz Terminé !',
    nextBtn: 'Question Suivante →',
    finishBtn: 'Terminer le Quiz',
    readLog: 'Lire le Log Complet →',
    closeArt: 'Fermer l\'Article',
    // Dynamic Blog Translation Data
    blog1Tag: 'Fluides & Systèmes Énergétiques',
    blog1Title: 'Optimisation des Paramètres de Récupération du Sillage Hydrocinétique',
    blog1Summary: 'Une analyse structurelle des configurations de sillage de fluide. Cette entrée détaille comment la modification des paramètres géométriques réduit les pertes énergétiques.',
    blog1Content: 'Les turbines hydrocinétiques extraisent l’énergie cinétique des courants d’eau. Cependant, un problème majeur est "l’effet de sillage", où le fluide traversant la turbine perd sa vitesse et augmente sa turbulence. Nos modélisations récentes montrent que l’ajustement des profils de pales permet de capturer jusqu’à 34 % d’énergie cinétique résiduelle en plus.',
    blog2Tag: 'Installations Électriques',
    blog2Title: 'L\'Architecture Mécanique & Électrique de la Mise à la Terre TT',
    blog2Summary: 'Pourquoi la précision absolue du schéma compte dans les réseaux électriques complexes. Revue des électrodes de terre indépendantes.',
    blog2Content: 'Dans les installations industrielles, le schéma de mise à la terre TT offre une grande fiabilité en séparant le neutre du transformateur de la terre des masses locales. Le défi principal avec un réseau TT est la gestion d\'une impédance de boucle de défaut plus élevée.',
    // Dynamic Questions Translation Data
    q1Text: 'Quelle configuration de mise à la terre électrique présente un neutre de transformateur mis à la terre et relie les masses à une prise de terre locale indépendante ?',
    q2Text: 'Dans un logiciel de modélisation 3D, quelle relation géométrique garantit que deux surfaces cylindriques distinctes se verrouillent sur le même axe central ?',
    q3Text: 'Quel phénomène de mécanique des fluides provoque la formation de vortex alternés à basse pression en aval d\'un objet ?',
  },
  de: {
    settingsTitle: 'Seiteneinstellungen',
    readingMode: 'Lesemodus',
    langLabel: 'Sprache',
    quizTitle: 'Ingenieurwissen-Quiz',
    quizSub: 'Testen Sie Ihr Wissen in den Bereichen Systemdiagnose, Strömungsmechanik und Optimierung.',
    blogTitle: 'Ingenieur-Insights Blog',
    blogSub: 'Technische Berichte, Systemdiagnosen und mechanische Designnotizen.',
    score: 'Ergebnis',
    question: 'Frage',
    playAgain: 'Nochmal spielen',
    completed: 'Quiz Beendet!',
    nextBtn: 'Nächste Frage →',
    finishBtn: 'Quiz Beenden',
    readLog: 'Vollständigen Log lesen →',
    closeArt: 'Artikel schließen',
    // Dynamic Blog Translation Data
    blog1Tag: 'Fluid- & Energiesysteme',
    blog1Title: 'Optimierung hydrokinetischer Nachlauf-Wiederherstellungsparameter',
    blog1Summary: 'Eine strukturelle Analyse von Strömungsnachlaufkonfigurationen. Dieser Eintrag beschreibt, wie die Modifikation geometrischer Parameter Energieverluste minimiert.',
    blog1Content: 'Hydrokinetische Turbinen gewinnen kinetische Energie aus Wasserströmungen. Ein Hauptproblem ist jedoch der „Nachlaufeffekt“, bei dem das Fluid hinter der Turbine an Geschwindigkeit verliert. Unsere neuesten Modellierungen zeigen, dass eine Anpassung der Schaufelprofile es ermöglicht, bis zu 34 % mehr verbleibende kinetische Energie zurückzugewinnen.',
    blog2Tag: 'Elektrische Anlagen',
    blog2Title: 'Die mechanische und elektrische Architektur der TT-Erdung',
    blog2Summary: 'Warum absolute Schema-Genauigkeit in komplexen Stromnetzen wichtig ist. Überprüfung von unabhängigen Erdungselektroden.',
    blog2Content: 'Bei industriellen Elektroinstallationen bietet das TT-Erdungssystem eine hohe Zuverlässigkeit, da der Transformatorsternpunkt von der lokalen Gehäuseerde getrennt wird. Die größte Herausforderung bei einer TT-Netzkonfiguration ist die Verwaltung der höheren Fehlerschleifenimpedanz.',
    // Dynamic Questions Translation Data
    q1Text: 'Welche elektrische Erdungskonfiguration verfügt über einen geerdeten Transformator-Neutralleiter und verbindet freiliegende Gehäuse mit einer unabhängigen lokalen Erdungselektrode?',
    q2Text: 'Welche geometrische Beziehung stellt in einer 3D-Konstruktionssoftware (CAD) sicher, dass zwei zylindrische Oberflächen auf derselben Mittellinie liegen?',
    q3Text: 'Welches strömungsmechanische Phänomen verursacht alternierende Wirbel mit niedrigem Druck im Nachlauf eines Objekts?',
  }
};

const Home: FC = memo(() => {
  const {title, description} = homePageMeta;

  // --- GLOBAL SETTINGS STATE ---
  const [isOpenSettings, setIsOpenSettings] = useState(false);
  const [readingMode, setReadingMode] = useState<'default' | 'sepia' | 'contrast'>('default');
  const [lang, setLang] = useState<'en' | 'ar' | 'fr' | 'de'>('en');

  const t = translations[lang];

  // --- QUIZ STATE ENGINE ---
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showScore, setShowScore] = useState(false);
  const [selectedAnswerIndex, setSelectedAnswerIndex] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // --- BLOG MODAL STATE ---
  const [activeBlogModal, setActiveBlogModal] = useState<number | null>(null);

  const quizQuestions = [
    {
      questionText: t.q1Text,
      answerOptions: [
        { answerText: 'TN-S System', isCorrect: false },
        { answerText: 'TT System', isCorrect: true },
        { answerText: 'IT System', isCorrect: false },
        { answerText: 'TN-C System', isCorrect: false },
      ],
    },
    {
      questionText: t.q2Text,
      answerOptions: [
        { answerText: 'Concentric', isCorrect: true },
        { answerText: 'Coincident', isCorrect: false },
        { answerText: 'Tangent', isCorrect: false },
        { answerText: 'Collinear', isCorrect: false },
      ],
    },
    {
      questionText: t.q3Text,
      answerOptions: [
        { answerText: 'Laminar Boundary Layer Shift', isCorrect: false },
        { answerText: 'Von Kármán Vortex Street', isCorrect: true },
        { answerText: 'Cavitation Degradation', isCorrect: false },
        { answerText: 'Venturi Choking Parameters', isCorrect: false },
      ],
    }
  ];

  const handleAnswerOptionClick = (index: number, isCorrect: boolean) => {
    if (isAnswered) return;
    setSelectedAnswerIndex(index);
    setIsAnswered(true);
    if (isCorrect) {
      setScore(prevScore => prevScore + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswerIndex(null);
    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < quizQuestions.length) {
      setCurrentQuestion(nextQuestion);
    } else {
      setShowScore(true);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setScore(0);
    setShowScore(false);
    setSelectedAnswerIndex(null);
    setIsAnswered(false);
  };

  const blogPosts = [
    {
      id: 1,
      tag: t.blog1Tag,
      title: t.blog1Title,
      date: 'June 2026',
      summary: t.blog1Summary,
      content: t.blog1Content
    },
    {
      id: 2,
      tag: t.blog2Tag,
      title: t.blog2Title,
      date: 'May 2026',
      summary: t.blog2Summary,
      content: t.blog2Content
    }
  ];

  return (
    <Page description={description} title={title}>
      {/* 
        --- BACKGROUND-ONLY OVERRIDE SYSTEM ---
        This targets only structural background assets. Your text coloring stays completely untouched.
      */}
      {readingMode === 'sepia' && (
        <style jsx global>{`
          body, div, section, article, header, footer, main, .dynamic-card, .dynamic-modal {
            background-color: #f4ecd8 !important;
            border-color: #e4d7ba !important;
          }
          button:not(.bg-orange-500) {
            background-color: #eaddc3 !important;
            border-color: #cbbaa1 !important;
          }
        `}</style>
      )}

      {readingMode === 'contrast' && (
        <style jsx global>{`
          body, div, section, article, header, footer, main, .dynamic-card, .dynamic-modal {
            background-color: #000000 !important;
            border-color: #facc15 !important;
          }
          button:not(.bg-orange-500) {
            background-color: #111111 !important;
            border-color: #facc15 !important;
          }
        `}</style>
      )}

      <div dir={lang === 'ar' ? 'rtl' : 'ltr'}>
        {/* Pass the lang state to every component to allow complete site translation */}
        <Header lang={lang} />
        <Hero lang={lang} />
        <About lang={lang} />
        <Resume lang={lang} />
        <Quiz />
        <Portfolio lang={lang} />

        {/* --- SECTION: INTERACTIVE ENGINEERING QUIZ --- */}
        <section id="quiz" className="py-24 border-t border-neutral-700/30">
          <div className="max-w-4xl mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-extrabold uppercase tracking-wider text-orange-500">{t.quizTitle}</h2>
              <p className="mt-2 opacity-80">{t.quizSub}</p>
            </div>

            <div className="bg-neutral-950/40 rounded-lg p-8 shadow-xl max-w-2xl mx-auto border border-neutral-700/50 dynamic-card">
              {showScore ? (
                <div className="text-center py-6">
                  <h3 className="text-2xl font-bold mb-4 text-orange-400">{t.completed}</h3>
                  <p className="text-xl mb-6">{t.score}: <span className="font-bold text-orange-500 text-2xl px-2">{score}</span> / {quizQuestions.length}</p>
                  <button onClick={resetQuiz} className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-2 px-6 rounded transition">{t.playAgain}</button>
                </div>
              ) : (
                <div>
                  <div className="mb-6 flex justify-between items-center">
                    <span className="text-sm font-semibold uppercase tracking-wider text-orange-500">
                      {t.question} {currentQuestion + 1}/{quizQuestions.length}
                    </span>
                    <span className="text-xs bg-neutral-800 text-neutral-300 py-1 px-2.5 rounded-md quiz-score-badge">
                      {t.score}: {score}
                    </span>
                  </div>
                  <div className="mb-6">
                    <h3 className="text-xl font-medium">{quizQuestions[currentQuestion].questionText}</h3>
                  </div>
                  <div className="flex flex-col gap-y-3">
                    {quizQuestions[currentQuestion].answerOptions.map((option, index) => {
                      let btnStyle = "bg-neutral-800/80 border-neutral-700 text-neutral-200 hover:bg-neutral-700";
                      if (isAnswered) {
                        if (option.isCorrect) btnStyle = "bg-green-900/90 border-green-500 text-green-100 font-bold";
                        else if (selectedAnswerIndex === index) btnStyle = "bg-red-950/90 border-red-600 text-red-200";
                        else btnStyle = "bg-neutral-800/20 text-neutral-500 line-through";
                      }
                      return (
                        <button key={index} disabled={isAnswered} onClick={() => handleAnswerOptionClick(index, option.isCorrect)} className={`w-full text-left py-3 px-4 rounded border transition ${btnStyle}`}>
                          {option.answerText}
                        </button>
                      );
                    })}
                  </div>
                  {isAnswered && (
                    <button onClick={handleNextQuestion} className="mt-6 w-full bg-orange-500 hover:bg-orange-600 text-white font-bold py-2.5 px-4 rounded transition">
                      {currentQuestion === quizQuestions.length - 1 ? t.finishBtn : t.nextBtn}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>
        </section>

        {/* --- SECTION: ENGINEERING BLOG --- */}
        <section id="blog" className="py-24 border-t border-neutral-700/30">
          <div className="max-w-5xl mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold uppercase tracking-wider text-orange-500">{t.blogTitle}</h2>
              <p className="mt-2 opacity-80">{t.blogSub}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {blogPosts.map((post) => (
                <article key={post.id} className="bg-neutral-900/40 rounded-lg overflow-hidden shadow-lg border border-neutral-700/50 flex flex-col justify-between dynamic-card">
                  <div className="p-6">
                    <span className="text-xs font-bold uppercase tracking-widest text-orange-500">{post.tag}</span>
                    <h3 className="text-2xl font-bold mt-2 mb-3">{post.title}</h3>
                    <p className="opacity-70 text-sm leading-relaxed mb-4">{post.summary}</p>
                  </div>
                  <div className="p-6 border-t border-neutral-700/30 flex items-center justify-between">
                    <span className="text-xs opacity-50 font-medium">{post.date}</span>
                    <button onClick={() => setActiveBlogModal(post.id)} className="text-sm text-orange-400 font-bold hover:text-orange-300 transition">
                      {t.readLog}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>

          {/* --- MODAL FOR LOADING TRANSLATED ARTICLES --- */}
          {activeBlogModal !== null && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
              <div className="bg-neutral-900 rounded-lg max-w-2xl w-full border border-neutral-700 max-h-[85vh] flex flex-col shadow-2xl text-white dynamic-modal">
                <div className="p-6 border-b border-neutral-700 flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-orange-500 uppercase tracking-widest">
                      {blogPosts.find(p => p.id === activeBlogModal)?.tag}
                    </span>
                    <h3 className="text-xl font-bold text-white mt-1">
                      {blogPosts.find(p => p.id === activeBlogModal)?.title}
                    </h3>
                  </div>
                  <button onClick={() => setActiveBlogModal(null)} className="text-neutral-400 hover:text-white text-2xl font-bold p-2">✕</button>
                </div>
                <div className="p-6 overflow-y-auto text-neutral-300 text-sm leading-relaxed whitespace-pre-line">
                  {blogPosts.find(p => p.id === activeBlogModal)?.content}
                </div>
                <div className="p-4 bg-neutral-950 border-t border-neutral-700 flex justify-end modal-footer">
                  <button onClick={() => setActiveBlogModal(null)} className="bg-neutral-800 hover:bg-neutral-700 text-white font-semibold py-1.5 px-4 rounded text-xs transition">
                    {t.closeArt}
                  </button>
                </div>
              </div>
            </div>
          )}
        </section>

        <Testimonials lang={lang} />
        <Contact lang={lang} />
        <Footer lang={lang} />

        {/* --- SLIDING SETTINGS GEAR FLOATING ACTION TOGGLE BUTTON --- */}
        <button 
          onClick={() => setIsOpenSettings(!isOpenSettings)}
          className="fixed left-6 bottom-6 z-50 bg-orange-500 text-white p-3.5 rounded-full shadow-2xl hover:bg-orange-600 transition-transform duration-300 hover:rotate-45 focus:outline-none"
          aria-label="Toggle Settings"
        >
          ⚙️
        </button>

        {/* --- ADJUSTABLE SLIDING SIDE BAR DRAWER PANEL --- */}
        <div className={`fixed top-0 bottom-0 left-0 z-50 w-80 bg-neutral-950 text-white p-6 shadow-2xl border-r border-neutral-800 transform transition-transform duration-300 ease-in-out settings-drawer ${isOpenSettings ? 'translate-x-0' : '-translate-x-full'}`}>
          <div className="flex items-center justify-between pb-6 border-b border-neutral-800">
            <h3 className="text-lg font-bold text-orange-500">{t.settingsTitle}</h3>
            <button onClick={() => setIsOpenSettings(false)} className="text-neutral-400 hover:text-white font-bold text-xl p-1">✕</button>
          </div>

          {/* Configurator 1: Language Selector Panel (4 Languages Matrix) */}
          <div className="py-6 border-b border-neutral-800">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">{t.langLabel}</label>
            <div className="grid grid-cols-2 gap-2">
              <button onClick={() => setLang('en')} className={`py-2 px-3 rounded text-sm font-medium border transition ${lang === 'en' ? 'bg-orange-500 text-white border-orange-500' : 'bg-neutral-900 border-neutral-800'}`}>English</button>
              <button onClick={() => setLang('ar')} className={`py-2 px-3 rounded text-sm font-medium border transition ${lang === 'ar' ? 'bg-orange-500 text-white border-orange-500' : 'bg-neutral-900 border-neutral-800'}`}>العربية</button>
              <button onClick={() => setLang('fr')} className={`py-2 px-3 rounded text-sm font-medium border transition ${lang === 'fr' ? 'bg-orange-500 text-white border-orange-500' : 'bg-neutral-900 border-neutral-800'}`}>Français</button>
              <button onClick={() => setLang('de')} className={`py-2 px-3 rounded text-sm font-medium border transition ${lang === 'de' ? 'bg-orange-500 text-white border-orange-500' : 'bg-neutral-900 border-neutral-800'}`}>Deutsch</button>
            </div>
          </div>

          {/* Configurator 2: Reading Theme Modes */}
          <div className="py-6">
            <label className="block text-xs font-bold uppercase tracking-wider text-neutral-400 mb-3">{t.readingMode}</label>
            <div className="flex flex-col gap-y-2">
              <button onClick={() => setReadingMode('default')} className={`w-full text-left py-2 px-3 rounded text-sm font-medium border transition ${readingMode === 'default' ? 'border-orange-500 bg-neutral-900 text-orange-400' : 'border-neutral-800 bg-neutral-900/50'}`}>Dark Mode (Default)</button>
              <button onClick={() => setReadingMode('sepia')} className={`w-full text-left py-2 px-3 rounded text-sm font-medium border transition ${readingMode === 'sepia' ? 'border-orange-500 bg-[#f4ecd8] text-[#5b4636]' : 'border-neutral-800 bg-neutral-900/50'}`}>Sepia Mode (Warm)</button>
              <button onClick={() => setReadingMode('contrast')} className={`w-full text-left py-2 px-3 rounded text-sm font-medium border transition ${readingMode === 'contrast' ? 'border-yellow-400 bg-black text-yellow-400' : 'border-neutral-800 bg-neutral-900/50'}`}>High Contrast (Black/Yellow)</button>
            </div>
          </div>
        </div>
      </div>
    </Page>
  );
});

export default Home;