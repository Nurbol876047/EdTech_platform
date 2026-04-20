const STORAGE_KEYS = {
  data: "edtech-dashboard-data",
  sessionUser: "edtech-dashboard-session-user",
  version: "edtech-dashboard-version",
};

const APP_VERSION = "2026-04-20-kz-refresh-gesture-v1";

const appState = {
  activeSection: "dashboard",
  selectedCourseId: "digital-literacy",
  selectedPresentationCourseId: "digital-literacy",
  selectedPresentationSlideIndexByCourse: {},
  selectedPracticeCourseId: "digital-literacy",
  selectedLessonIndexByCourse: {},
  selectedQuestionIndexByCourse: {},
  quizAnswers: {},
  gestureQuestionIndex: 0,
  gestureAnswers: {},
  gestureCameraActive: false,
  gestureLoading: false,
  gestureError: "",
  gestureStatus: "",
  gestureFeedback: "",
  gestureFeedbackType: "success",
  chatbotInput: "",
  chatbotMessages: [],
  chatbotReplyCount: 0,
  loginMessage: "",
  globalMessage: "",
  globalMessageType: "success",
};

const UI_TEXT = {
  appTitle: "Цифрлық оқу платформасы",
  appSubtitle:
    "Digital Literacy, EdTech Tools және Blended Learning тақырыптарына арналған суретті лекциялар, ситуациялық quiz және қимылмен басқару симуляциясы.",
  loginTitle: "Оқу порталы",
  loginSubtitle: "3 бөлім, визуалды лекциялар, 15 сұрақтық quiz және камерамен басқарылатын практика.",
  loginCaption: "Платформа толығымен қазақ тілінде бейімделді және әр тақырыпқа бөлек көрнекі материалдар қосылды.",
  signIn: "Кіру",
  username: "Логин",
  password: "Құпиясөз",
  fullName: "Аты-жөні",
  confirmPassword: "Құпиясөзді қайталау",
  registerTitle: "Қарапайым аккаунт ашу",
  registerSubtitle: "Кәдімгі қатысушы ретінде тіркеліп, курстарға бірден кіре аласыз.",
  registerButton: "Тіркелу",
  registerHint: "Аккаунт осы браузерде жергілікті сақталады. Тіркелгеннен кейін сіз бірден жүйеге кіресіз.",
  registrationSuccess: "Жаңа қатысушы аккаунты ашылды. Сіз жүйеге кірдіңіз.",
  invalidFullName: "Аты-жөні кемінде 2 таңбадан тұруы керек.",
  invalidUsernameLength: "Логин кемінде 3 таңбадан тұруы керек.",
  invalidPasswordLength: "Құпиясөз кемінде 4 таңбадан тұруы керек.",
  passwordMismatch: "Құпиясөздер сәйкес келмейді.",
  demoTitle: "Демо аккаунттар",
  demoLearner: "student1 / 1234",
  demoLearner2: "student2 / 1234",
  invalidLogin: "Логин немесе құпиясөз қате.",
  accessDeniedLogin: "Бұл аккаунтқа қолжетімділікті әкімші уақытша тоқтатқан.",
  dashboard: "Басты бет",
  presentationSection: "Презентация",
  courses: "Курстар",
  practice: "Сынақ",
  analytics: "Аналитика",
  certificate: "Сертификат",
  gestureSection: "Қимылмен басқару",
  chatbotSection: "Чат бот",
  logout: "Шығу",
  roleAdmin: "Әкімші",
  roleParticipant: "Қатысушы",
  overview: "Шолу",
  progressLabel: "Прогресс",
  totalCourses: "Курс саны",
  totalLectures: "Лекция саны",
  activeUsers: "Белсенді қатысушы",
  completion: "Орташа прогресс",
  openCourse: "Курсты ашу",
  openPractice: "Тест ашу",
  courseFocus: "Негізгі тақырып",
  recentActivity: "Соңғы белсенділік",
  nextSteps: "Келесі қадамдар",
  lessonSummary: "Лекция мазмұны",
  lessonContent: "Барлық лекциялар",
  allLessons: "Секция ішіндегі барлық сабақтар",
  imageGallery: "Тақырыптық визуалдар",
  noCustomMedia: "Қосымша материал әзірге жоқ. Әкімші төменнен жаңа сурет қоса алады.",
  addMedia: "Сурет қосу",
  mediaName: "Сурет атауы",
  mediaUrl: "Сурет сілтемесі",
  add: "Қосу",
  assignCourse: "Курс",
  currentLesson: "Ағымдағы лекция",
  nextLesson: "Келесі лекция",
  scenarioTitle: "Ситуациялық симуляция",
  scenarioPrompt: "Жағдаят",
  scenarioExample: "Үлгі шешім",
  quizHub: "Тест және практика",
  chooseOption: "Төмендегі жауаптардың бірін таңдаңыз.",
  questionLabel: "Сұрақ",
  correctLabel: "Дұрыс",
  wrongLabel: "Қате",
  nextQuestion: "Келесі сұрақ",
  retryQuiz: "Тестті қайта бастау",
  quizAnswered: "Жауап берілді",
  quizAccuracy: "Дәлдік",
  quizPoints: "Ұпай",
  gestureTitle: "Қимылмен басқару",
  gestureSubtitle:
    "Сұрақ пен жауаптар экранда бірге көрінеді. Оңға қимыл жасаңыз: ✔️. Солға қимыл жасаңыз: ❌.",
  enableCamera: "Камераны қосу",
  disableCamera: "Камераны өшіру",
  gestureReady: "Камера дайын. Қолыңызды кадрға шығарып, оңға не солға анық сермеңіз.",
  gestureWaiting: "Қол қимылын күтіп тұр...",
  gestureMoveRight: "Оңға қимыл: ✔️",
  gestureMoveLeft: "Солға қимыл: ❌",
  gestureInstructionRight: "Қолды оңға жылжыту -> ✔️ таңдауы",
  gestureInstructionLeft: "Қолды солға жылжыту -> ❌ таңдауы",
  gestureDetectedRight: "Оңға қимыл танылды: ✔️ таңдалды.",
  gestureDetectedLeft: "Солға қимыл танылды: ❌ таңдалды.",
  gesturePreviewRight: "Оң жақ қимыл көрінді: ✔️ дайын тұр.",
  gesturePreviewLeft: "Сол жақ қимыл көрінді: ❌ дайын тұр.",
  gestureCameraError: "Камераны іске қосу мүмкін болмады. Рұқсат берілгенін тексеріңіз.",
  gestureCameraNeedHttp: "Камераны қолдану үшін платформаны localhost немесе https арқылы ашыңыз.",
  gestureCameraLoading: "Камера іске қосылып жатыр...",
  gestureCameraStopped: "Камера өшірілді. Қажет болса қайта қосыңыз.",
  gestureCorrect: "✔️ Дұрыс!",
  gestureWrong: "❌ Қате",
  result: "Нәтиже",
  gestureManualHint: "Қимыл танылмаса, төмендегі жауап батырмаларын басуға болады.",
  gestureNext: "Келесі қимыл сұрағы",
  gestureRestart: "Қимыл сұрақтарын қайта бастау",
  gestureCompleted: "Қимылмен басқару блогы аяқталды.",
  gestureYes: "✔️ Иә, дұрыс",
  gestureNo: "❌ Жоқ, қате",
  cameraOffState: "Камера өшірулі",
  gesturePageTitle: "Қимылмен басқару симуляциясы",
  gesturePageSubtitle:
    "Бұл бөлімде тек камерамен және қол қимылымен жауап беруге арналған бөлек экран бар. Тест сол жақ мәзірде жеке қалады, ал қимылмен басқару бөлек ашылады.",
  analyticsBoard: "Оқу аналитикасы",
  certificateBoard: "Сертификат орталығы",
  certificateHint: "Сертификат осы курс бойынша прогресс 80% және одан жоғары болғанда ашылады.",
  certificateReady: "Сертификат дайын",
  certificateLocked: "Әлі қолжетімсіз",
  downloadPdf: "PDF жүктеу",
  selectedCourse: "Таңдалған курс",
  eligibleUsers: "Сертификатқа дайындар",
  usersOverview: "Қатысушылар және қолжетімділік",
  participantName: "Қатысушы",
  access: "Қолжетімділік",
  active: "Белсенді",
  limited: "Шектеулі",
  suspended: "Тоқтатылған",
  save: "Сақтау",
  addParticipant: "Қатысушы қосу",
  newUsername: "Жаңа логин",
  newPassword: "Жаңа құпиясөз",
  accountCreated: "Жаңа аккаунт браузерде жергілікті түрде сақталады.",
  accessUpdated: "Қолжетімділік жаңартылды.",
  mediaAdded: "Сурет платформаның материалдарына қосылды.",
  userAdded: "Қатысушы қосылды.",
  duplicateUsername: "Мұндай логин бұрыннан бар.",
  limitedAccessNotice: "Бұл аккаунтқа практика мен сертификат бөлімі шектеулі.",
  suspendedAccessTitle: "Қолжетімділік тоқтатылған",
  suspendedAccessBody: "Әкімші бұл аккаунтты уақытша өшірген. Әкімшімен байланысыңыз.",
  lastActivity: "Соңғы белсенділік",
  issueDate: "Берілген күні",
  certificateCourse: "Курс атауы",
  readyFor: "Сертификат берілетін курс",
  saveAsPdfHint: "PDF дайын болып жүктеледі.",
  trackedByAdmin: "Бақылау панелі",
  adminHint: "Әкімші барлық қатысушыларды көріп, жаңа пайдаланушы мен визуалды материал қоса алады.",
  participantHint: "Қатысушы өз курстарын, лекцияларын, суреттерін және тест нәтижелерін көреді.",
  monitor: "Бақылау",
  yourProgress: "Сіздің прогресіңіз",
  groupOverview: "Топтық шолу",
  lecturesCompleted: "Аяқталған лекциялар",
  engagementRate: "Қатысу деңгейі",
  status: "Күйі",
  role: "Рөлі",
  learner: "Қатысушы",
  searchPlaceholder: "Digital Literacy, EdTech Tools, Blended Learning...",
  welcomeBack: "Қайта қош келдіңіз",
  goodMorning: "Сәлеметсіз бе",
  welcomeDashboard: "Оқу барысын бір жерден бақылаңыз",
  todaysFocus: "Бүгінгі фокус",
  resourcesOpen: "Суретті ашу",
  addedByAdmin: "Әкімші қосқан визуал",
  lectureUnit: "лекция",
  taskUnit: "тапсырма",
  startJourney: "Бастау",
  continueLearning: "Жалғастыру",
  quizSituation: "Ситуациялық тест",
  quizScenarioTitle: "Тақырыптық визуал",
  quizSituationHint: "Суретке қарап, ең дұрыс педагогикалық шешімді таңдаңыз.",
  courseCompletedText: "Курс бойынша орындалу деңгейі: {value}%",
  photoLesson: "Суретті лекция",
  roleAdminShort: "Әкімші",
  roleParticipantShort: "Қатысушы",
  chatbotTitle: "3 тақырып бойынша чат бот",
  chatbotSubtitle:
    "Чат бот Digital Literacy, EdTech Tools және Blended Learning тақырыптары бойынша адамша, түсінікті және толық жауап береді.",
  presentationTitle: "Презентация режимі",
  presentationSubtitle:
    "Әр тақырып 8 интерактивті слайдпен ашылады: сол жақта мазмұн, оң жақта визуал, төменде навигация мен прогресс көрсеткіші беріледі.",
  presentationFeaturedLecture: "Толық лекция",
  presentationSimulation: "Визуалды симуляция",
  presentationExamples: "Қолданбалы мысалдар",
  presentationUseful: "Қосымша пайдалы ақпарат",
  presentationSnapshots: "3 тақырыптан қысқа блоктар",
  presentationUsefulTopics: "Қысқа мысал және пайдалы ескерту",
  presentationOutcome: "Нәтиже",
  presentationOpenCourse: "Курсты ашу",
  presentationTryTopic: "Осы тақырыпты ашу",
  presentationCompanionTitle: "Лекцияға сүйенген қысқа сцена",
  presentationGroupTabs: "Презентация топтары",
  presentationSlidesCount: "слайд",
  presentationPrevious: "Алдыңғы",
  presentationNext: "Келесі",
  presentationSlideCounter: "Слайд {current} / {total}",
  presentationProgressLabel: "Прогресс",
  presentationThumbs: "Слайдтар тізімі",
  presentationKeyboardHint: "← / → пернелерімен де ауысуға болады.",
  presentationReactFallback: "Презентация модулін жүктеу мүмкін болмады. Бетті жаңартып көріңіз.",
  chatbotInputPlaceholder:
    "Сұрағыңызды жазыңыз. Мысалы: blended learning сабағын қалай жоспарлауға болады?",
  chatbotSend: "Жіберу",
  chatbotReadyPrompts: "Дайын промптар",
  chatbotExampleQuestions: "Жауап бере алатын сұрақтар",
  chatbotKnowledgeBase: "Білім қоры",
  chatbotWelcomeTitle: "Сәлем! Мен сіздің оқу көмекшіңізбін.",
  chatbotPromptUse: "Сұрағыңызды еркін жазыңыз. Мен оны контекстке, мақсатқа, көңіл күйге және ситуацияға қарай бейімдеп жауап беремін.",
  chatbotPromptHint: "Төмендегі дайын сұрақтарды бассаңыз, олар чатқа бірден жіберіледі. Өз сұрағыңызды да еркін жаза аласыз.",
  chatbotCanHelpWith: "Мына форматтар бойынша сұрай аласыз",
  chatbotEnterHint: "Enter — жіберу, Shift + Enter — жаңа жол.",
  chatbotBotLabel: "Чат бот",
  chatbotUserLabel: "Сіз",
  chatbotEmpty: "Сұрақ жіберілгенде жауап осында шығады.",
};

let presentationReactRoot = null;
let presentationReactContainer = null;

function buildIllustrationSet(courseId) {
  return Array.from({ length: 15 }, (_, index) => {
    return `./assets/illustrations/${courseId}/${courseId}-${String(index).padStart(2, "0")}.png`;
  });
}

const themeImageBank = {
  "digital-literacy": buildIllustrationSet("digital-literacy"),
  "edtech-tools": buildIllustrationSet("edtech-tools"),
  "blended-learning": buildIllustrationSet("blended-learning"),
};

const practiceImageCaptionBank = {
  "digital-literacy": [
    "Student онлайн ақпаратты тексеріп отыр",
    "Жалған сайт белгілерін салыстыру",
    "Фишинг хатты анықтау сәті",
    "Жеке деректерді қорғау интерфейсі",
    "Күшті құпиясөз құру көрінісі",
    "Fake news-ті тану мысалы",
    "Сайт сенімділігін тексеру көрінісі",
    "Цифрлық этика туралы түсіндіру",
    "Scam-нан сақтану жағдайы",
    "Privacy баптауларын басқару",
    "Қауіпсіз интернет мінез-құлқы",
    "Онлайн зерттеу дағдылары",
    "Күдікті сілтемені анықтау",
    "Киберқауіпсіздік негіздері",
    "Интернетті жауапты пайдалану",
  ],
  "edtech-tools": [
    "Мұғалім цифрлық құралмен жұмыс істеп отыр",
    "Student-тер планшетпен оқып отыр",
    "Онлайн оқу платформасының интерфейсі",
    "Интерактив quiz көрінісі",
    "AI көмекші мұғалімге бағыт беріп тұр",
    "Gamified learning визуалы",
    "Цифрлық сынып кеңістігі",
    "Видео сабақ көрінісі",
    "Smart board-пен түсіндіру сәті",
    "Онлайн student collaboration",
    "Прогресс dashboard интерфейсі",
    "Мұғалім контент дайындап отыр",
    "LMS экранының мысалы",
    "Мобильді learning app көрінісі",
    "Технологияға бай заманауи сынып",
  ],
  "blended-learning": [
    "Student үйде онлайн оқып отыр",
    "Ноутбукпен жабдықталған сынып",
    "Hybrid classroom көрінісі",
    "Мұғалім remote және physical топпен қатар жұмыс істеп тұр",
    "Flipped classroom форматы",
    "Онлайн мен офлайнға ауысу сәті",
    "Цифрлық және physical топтық жұмыс",
    "Сабақтан кейінгі онлайн homework",
    "Заманауи hybrid learning жүйесі",
    "Blended learning тұжырымдамасы",
    "Видео қарап, кейін практика жасап отырған student",
    "Сынып пен remote байланыстыру көрінісі",
    "Mixed learning environment мысалы",
    "Мұғалім hybrid сабақты басқарып тұр",
    "Digital және traditional білімді біріктіру",
  ],
};

function getThemeImage(courseId, index = 0) {
  const images = themeImageBank[courseId] || themeImageBank["digital-literacy"];
  return images[index % images.length];
}

function getThemeCaption(courseId) {
  const captions = {
    "digital-literacy": "Қауіпсіз цифрлық орта және жауапты контент жұмысы",
    "edtech-tools": "Сабаққа арналған интерактив құралдар мен көрнекі интерфейстер",
    "blended-learning": "Онлайн мен офлайнды біріктіретін икемді оқу кеңістігі",
  };

  return captions[courseId] || "";
}

function getPracticeCaption(courseId, index = 0) {
  const captions = practiceImageCaptionBank[courseId] || [];
  return captions[index] || getThemeCaption(courseId);
}

const courseCatalog = [
  {
    id: "digital-literacy",
    accent: "blue",
    emoji: "🛡️",
    participants: ["AS", "DM", "NK", "+6"],
    title: "Digital Literacy",
    description:
      "Ақпаратты іздеу, дереккөзді тексеру, student privacy және AI-ды жауапты қолдану дағдылары.",
    coverImage: getThemeImage("digital-literacy", 0),
    coverAlt: "Ноутбукпен жұмыс істеп отырған оқытушы және цифрлық контент",
    lectures: [
      {
        title: "1-дәріс. Қауіпсіз цифрлық орта құру",
        duration: "18 мин",
        status: "done",
        format: "Суретті лекция + чек-парақ",
        image: getThemeImage("digital-literacy", 0),
        alt: "Цифрлық қауіпсіздікке арналған оқу кеңістігі",
        summary:
          "Бұл лекцияда оқытушының цифрлық ортадағы рөлі, студент дерегін қорғау және қауіпсіз жұмыс ережелері қарастырылады.",
        bullets: [
          "Студент файлдарына кімнің қолжетімділігі бар екенін алдын ала белгілеу.",
          "Ортақ сілтемелердің орнына рөл бойынша шектелген бумаларды қолдану.",
          "Сабақ басында цифрлық қауіпсіздік ережесін қысқаша таныстыру.",
        ],
        scenario:
          "Сіз жаңа топқа Google Drive бумасын ашқалы отырсыз. Барлық студентке бір ашық сілтеме жіберудің орнына қандай қолжетімділік моделін қолданасыз?",
        modelAnswer:
          "Ең қауіпсіз шешім: тек топ мүшелеріне рөл бойынша шектеу беру, редактор мен көруші құқықтарын бөлек орнату.",
      },
      {
        title: "2-дәріс. Дереккөзді тексеру және фейкті тану",
        duration: "22 мин",
        status: "now",
        format: "Визуал + ситуациялық талдау",
        image: getThemeImage("digital-literacy", 1),
        alt: "Әртүрлі ақпарат көздерін салыстырып отырған адам",
        summary:
          "Лекция сенімді дереккөзді анықтау, автор мен жарияланған күнді тексеру, визуалды манипуляцияны байқау тәсілдерін түсіндіреді.",
        bullets: [
          "Кез келген материалдың авторын, күнін және мақсатын тексеру.",
          "Кемінде екі тәуелсіз дереккөзбен салыстыру.",
          "Даулы визуал көрсеңіз, оны кері іздеу арқылы растау.",
        ],
        scenario:
          "Студент әлеуметтік желіден табылған инфографиканы презентациясына қоспақ. Сіз одан қандай үш тексеру қадамын сұрайсыз?",
        modelAnswer:
          "Авторын, жарияланған күнін және деректің түпнұсқа қайдан алынғанын тексеру; кейін тағы бір тәуелсіз дерекпен салыстыру.",
      },
      {
        title: "3-дәріс. Student privacy және дерек қорғау",
        duration: "20 мин",
        status: "next",
        format: "Фото-дәріс + қолданбалы кеңес",
        image: getThemeImage("digital-literacy", 2),
        alt: "Экранда қорғалған құжаттар мен құпия ақпарат",
        summary:
          "Student records, бағалар, фото және жеке мәліметтерді сақтауда неге мұқият болу керегін мысалмен түсіндіреді.",
        bullets: [
          "Фото немесе бейне жариялар алдында міндетті түрде рұқсат алу.",
          "Бағаларды ашық чатқа емес, жабық жүйе арқылы жіберу.",
          "Дерек таралып кетсе, қолжетімділікті бірден өзгерту.",
        ],
        scenario:
          "Әріптесіңіз бағаларды топтық чатқа скриншотпен салуды ұсынды. Сіз бұл жағдайды қалай қауіпсіз шешер едіңіз?",
        modelAnswer:
          "Бағаларды жеке LMS арқылы немесе студентке жеке хабарлама ретінде жіберу қауіпсіз әрі этикалық шешім болады.",
      },
      {
        title: "4-дәріс. AI және цифрлық этика",
        duration: "24 мин",
        status: "next",
        format: "Лекция + мысал визуал",
        image: getThemeImage("digital-literacy", 3),
        alt: "AI құралдарын оқу материалына бейімдеп отырған оқытушы",
        summary:
          "AI құралдары оқу материалын жылдам әзірлеуге көмектеседі, бірақ фактчекинг пен педагогикалық жауапкершілік оқытушыда қалатынын көрсетеді.",
        bullets: [
          "AI мәтінін тексермей жарияламау.",
          "Материалды өз тобыңыздың тіл деңгейіне бейімдеу.",
          "AI қай жерде көмектескенін ашық көрсету.",
        ],
        scenario:
          "Сіз AI арқылы тест құрастырдыңыз. Жариялар алдында қандай педагогикалық тексерулер жасайсыз?",
        modelAnswer:
          "Сұрақтың тіл деңгейін, дұрыс жауаптың анықтығын және оқу мақсатына сәйкестігін қолмен қарап шығамын.",
      },
    ],
    tasks: [
      { title: "Қауіпсіз цифрлық сынып ережесінің қысқа нұсқасын жасаңыз.", due: "22 сәу" },
      { title: "Екі онлайн дереккөзді салыстырып, сенімділік картасын толтырыңыз.", due: "24 сәу" },
      { title: "Student privacy бойынша бір бет нұсқаулық дайындаңыз.", due: "26 сәу" },
    ],
    resources: [
      {
        id: "dl-r1",
        title: "Қауіпсіз аккаунт картасы",
        description: "Қол жеткізу, құпиясөз және рұқсат деңгейлерін түсіндіретін көрнекі сурет.",
        url: getThemeImage("digital-literacy", 4),
      },
      {
        id: "dl-r2",
        title: "Фактчекинг визуалы",
        description: "Дереккөзді тексерудің 3 қадамын көрсетуге арналған иллюстрация.",
        url: getThemeImage("digital-literacy", 1),
      },
      {
        id: "dl-r3",
        title: "AI этикасы бойынша мысал",
        description: "Материалды AI көмегімен дайындағанда не тексеру керегін түсіндіреді.",
        url: getThemeImage("digital-literacy", 3),
      },
    ],
  },
  {
    id: "edtech-tools",
    accent: "violet",
    emoji: "🧰",
    participants: ["AR", "TZ", "SK", "+9"],
    title: "EdTech Tools",
    description:
      "Quizizz, Google Forms, Padlet, Canva және AI құралдарын сабақ мақсатына сай таңдау және қолдану.",
    coverImage: getThemeImage("edtech-tools", 0),
    coverAlt: "Планшет пен ноутбуктағы оқу құралдары интерфейстері",
    lectures: [
      {
        title: "1-дәріс. Сабақты бастауға арналған интерактив құралдар",
        duration: "17 мин",
        status: "done",
        format: "Көрнекі шолу + мысал",
        image: getThemeImage("edtech-tools", 0),
        alt: "Сабаққа арналған интерактив платформалар интерфейсі",
        summary:
          "Бұл лекцияда warm-up, poll және жылдам рефлексия үшін тиімді EdTech құралдарын қысқа әрі мақсатқа сай қолдану жолдары көрсетіледі.",
        bullets: [
          "Әр сабақта бір негізгі құралды ғана таңдаңыз.",
          "Жаңа сервисті 2 минуттық нақты нұсқаулықпен таныстырыңыз.",
          "Құрал мазмұнды алмастырмай, оны қолдауы керек.",
        ],
        scenario:
          "Сабақ басында 3 минуттық ой қозғау жасағыңыз келеді. Қандай құрал және қандай формат тиімді болады?",
        modelAnswer:
          "Мақсатқа сай live poll немесе қысқа сөз бұлтын қолдану тиімді, себебі ол тез қосылып, барлығын бірден тартады.",
      },
      {
        title: "2-дәріс. Quizizz және Google Forms арқылы formative assessment",
        duration: "21 мин",
        status: "now",
        format: "Суретті лекция + mini-case",
        image: getThemeImage("edtech-tools", 1),
        alt: "Оқушылар тест нәтижелерін қарап отырған EdTech интерфейсі",
        summary:
          "Лекция қысқа тесттерден жедел дерек алу, сұрақ бойынша аналитика көру және feedback-ті бірден беруді түсіндіреді.",
        bullets: [
          "Сұрақ мақсаты, құрал және нәтиже форматы бір-біріне сай болуы керек.",
          "Қате жауапқа бірден түсіндірме беретін quiz тиімдірек.",
          "Жалпы балдан бөлек, сұрақ деңгейіндегі қатені талдау маңызды.",
        ],
        scenario:
          "Сізге сабақ соңында 5 минутта кім түсінді, кім қиналды деген дерек керек. Қай құрал және қай функцияны таңдайсыз?",
        modelAnswer:
          "Quizizz немесе Google Forms-тың жедел нәтиже көрсететін қысқа тесті ең ыңғайлы, себебі сұрақ бойынша нақты дерек береді.",
      },
      {
        title: "3-дәріс. Padlet және бірлескен жұмыс",
        duration: "19 мин",
        status: "next",
        format: "Фото-лекция + collaborative үлгі",
        image: getThemeImage("edtech-tools", 2),
        alt: "Padlet стиліндегі бірлескен жұмыс тақтасы",
        summary:
          "Padlet, Jamboard және ортақ құжаттар арқылы топтық идея жинау, peer feedback және бірлескен жазуды ұйымдастыру тәсілдері беріледі.",
        bullets: [
          "Тақта құрылымын алдын ала дайындау уақытты үнемдейді.",
          "Әр топқа нақты рөл беру collaboration сапасын көтереді.",
          "Кері байланыс критерийін алдын ала көрсету керек.",
        ],
        scenario:
          "Топтар бір тақырып бойынша мысал жинауы керек. Қатысушылар шатаспау үшін Padlet-ті қалай құрылымдайсыз?",
        modelAnswer:
          "Бағандар мен рөлдерді алдын ала белгілеп, әр топқа өз бөлігін беріп, жауап форматын біріздендірген жөн.",
      },
      {
        title: "4-дәріс. AI арқылы оқу материалы дайындау",
        duration: "25 мин",
        status: "next",
        format: "Визуал + практикалық схема",
        image: getThemeImage("edtech-tools", 3),
        alt: "AI көмегімен карточкалар мен тапсырмалар дайындау көрінісі",
        summary:
          "AI көмегімен жұмыс парағы, карточка, рубрика және қысқа тапсырма дайындағанда prompt -> draft -> teacher review циклі қалай жұмыс істейтіні түсіндіріледі.",
        bullets: [
          "AI-дан шыққан мәтінді деңгейге бейімдеу қажет.",
          "Дайын материалды бірден емес, редакциялап қолдану дұрыс.",
          "Сәтті prompt үлгілерін қор ретінде сақтап қойыңыз.",
        ],
        scenario:
          "AI сізге өте күрделі мәтін ұсынды. Оны бірден қолданбай, қандай үш редакция қадамын жасайсыз?",
        modelAnswer:
          "Тіл деңгейін жеңілдетемін, тапсырма мақсатына сай түзетемін және дұрыс жауаптың айқындығын тексеремін.",
      },
    ],
    tasks: [
      { title: "Бір мақсатқа сай 2 EdTech құралын салыстырып кесте жасаңыз.", due: "23 сәу" },
      { title: "Quizizz немесе Forms арқылы 5 сұрақтық mini-quiz дайындаңыз.", due: "25 сәу" },
      { title: "Padlet-пен топтық талқылау шаблонын жасаңыз.", due: "27 сәу" },
    ],
    resources: [
      {
        id: "et-r1",
        title: "EdTech интерфейс картасы",
        description: "Сабақтағы құралдардың рөлін түсіндіретін фото-визуал.",
        url: getThemeImage("edtech-tools", 4),
      },
      {
        id: "et-r2",
        title: "Formative assessment көрнекісі",
        description: "Quiz нәтижесін бірден көрсетуге арналған экран үлгісі.",
        url: getThemeImage("edtech-tools", 1),
      },
      {
        id: "et-r3",
        title: "Collaborative board мысалы",
        description: "Padlet секілді ортақ тақтаның қолданылуын көрсетеді.",
        url: getThemeImage("edtech-tools", 2),
      },
    ],
  },
  {
    id: "blended-learning",
    accent: "indigo",
    emoji: "🌐",
    participants: ["ER", "MB", "AI", "+5"],
    title: "Blended Learning",
    description:
      "Онлайн мен офлайн әрекеттерді тең үйлестіру, hybrid classroom басқару және flipped lesson design.",
    coverImage: getThemeImage("blended-learning", 0),
    coverAlt: "Онлайн және офлайн қатысушылар бірге отырған сынып",
    lectures: [
      {
        title: "1-дәріс. Blended learning үлгілері",
        duration: "20 мин",
        status: "done",
        format: "Суретті лекция + инфографика",
        image: getThemeImage("blended-learning", 0),
        alt: "Blended learning форматындағы аудитория көрінісі",
        summary:
          "Station rotation, flipped classroom және flex format секілді blended модельдердің айырмашылығы мен қолдану контексті көрсетіледі.",
        bullets: [
          "Әр модельдің мақсаты мен шектеуін бөлек түсіну керек.",
          "Синхронды және асинхронды тапсырма бір-бірін толықтыруы тиіс.",
          "Модельді курс мақсатына сай таңдау маңызды.",
        ],
        scenario:
          "Сізде сыныптағы және үйдегі жұмыс уақыты бар. Тілдік практикаға қай бөлікті қалдырған дұрыс?",
        modelAnswer:
          "Түсіндірмеге қарағанда практика мен кері байланысты сыныптағы уақытқа қалдыру әлдеқайда тиімді.",
      },
      {
        title: "2-дәріс. Hybrid classroom басқару",
        duration: "23 мин",
        status: "now",
        format: "Фото-дәріс + classroom flow",
        image: getThemeImage("blended-learning", 1),
        alt: "Гибридті сабақтағы онлайн және офлайн қатысушылар",
        summary:
          "Hybrid сабақта дыбыс, кезек беру, экран көрсету, remote student voice және бір ортақ коммуникация арнасын басқару жолдары түсіндіріледі.",
        bullets: [
          "Онлайн және офлайн топқа бірдей нұсқау берілуі керек.",
          "Бір байланыс арнасын ғана қолдану шатасуды азайтады.",
          "Remote топқа бөлек facilitator рөлін беру пайдалы.",
        ],
        scenario:
          "Онлайн қатысушылар үнсіз қалып қойды. Оларды сабаққа тең қосу үшін не істейсіз?",
        modelAnswer:
          "Ортақ чат/тақта ашып, remote топқа рөл беріп, әр кезеңде сөз алу тәртібін алдын ала белгілеймін.",
      },
      {
        title: "3-дәріс. Flipped lesson design",
        duration: "21 мин",
        status: "next",
        format: "Визуал + pre-class жоспар",
        image: getThemeImage("blended-learning", 2),
        alt: "Сабаққа дейінгі дайындық пен сынып ішіндегі практика жоспары",
        summary:
          "Flipped форматта студентке сабаққа дейін қандай қысқа контент беру керек және live-сабақта қандай әрекет қалдыру керегі мысалмен көрсетіледі.",
        bullets: [
          "Pre-class материал қысқа, нақты және өлшенетін болуы тиіс.",
          "Сыныптағы уақыт талқылау мен практикаға арналуы керек.",
          "Сабақ басында readiness-check қолданған дұрыс.",
        ],
        scenario:
          "Сабаққа дейін видео бердіңіз, бірақ бір бөлігі көрмей келді. Live-сабақты бұзбай не істейсіз?",
        modelAnswer:
          "Сабақ басында 3 минуттық қысқа readiness-check өткізіп, кейін негізгі практиканы соған сүйеніп жалғастырамын.",
      },
      {
        title: "4-дәріс. Blended бағалау және кері байланыс",
        duration: "26 мин",
        status: "next",
        format: "Сурет + rubric үлгісі",
        image: getThemeImage("blended-learning", 3),
        alt: "Бағалау рубрикасы мен қашықтан/офлайн evidence жинау процесі",
        summary:
          "Blended және hybrid сабақтарда evidence жинау, процесс пен нәтижені бөлек бағалау, rubric-ті алдын ала көрсету жолдары беріледі.",
        bullets: [
          "Бағалау критерийі тапсырма алдында көрінгені дұрыс.",
          "Онлайн және офлайн evidence бір жерде жиналуы керек.",
          "Процесс пен нәтиже бөлек бағаланса, кері байланыс айқынырақ болады.",
        ],
        scenario:
          "Бір студент тапсырманы онлайн орындады, екіншісі офлайн тапсырды. Екеуін әділ бағалау үшін қандай evidence тәсілін таңдайсыз?",
        modelAnswer:
          "Ортақ rubric пен бірдей evidence талаптарын қолданамын: өнім, қатысу және қысқа рефлексия.",
      },
    ],
    tasks: [
      { title: "Бір blended lesson plan құрастырып, онлайн/офлайн қадамдарын бөліңіз.", due: "24 сәу" },
      { title: "Hybrid сабаққа ортақ коммуникация арнасының схемасын жасаңыз.", due: "26 сәу" },
      { title: "Flipped lesson үшін pre-class және in-class бөлінуін жазыңыз.", due: "28 сәу" },
    ],
    resources: [
      {
        id: "bl-r1",
        title: "Hybrid classroom мысалы",
        description: "Онлайн мен офлайнның бір кеңістікте қатар жүруін көрсететін сурет.",
        url: getThemeImage("blended-learning", 1),
      },
      {
        id: "bl-r2",
        title: "Flipped сабақ визуалы",
        description: "Pre-class және in-class кезеңдерін түсіндіруге арналған фото.",
        url: getThemeImage("blended-learning", 2),
      },
      {
        id: "bl-r3",
        title: "Бағалау рубрикасының көрнекісі",
        description: "Evidence-based feedback идеясын таныстыруға арналған визуал.",
        url: getThemeImage("blended-learning", 3),
      },
    ],
  },
];

const presentationDeck = {
  "digital-literacy": {
    intro:
      "Бұл толық лекция цифрлық қауіпсіздік тақырыбын жай ереже ретінде емес, күнделікті оқу сценарийі ретінде ашады: мұғалім не көреді, қандай тәуекелді байқайды және оны classroom decision-ге қалай айналдырады.",
    narrative:
      "Негізгі идея: student privacy, фактчекинг және AI-мен жұмыс бір-бірінен бөлек емес. Олар бір ортақ жауапты цифрлық мінез-құлыққа жиналады. Сондықтан лекцияда техникадан бұрын оқу қауіпсіздігі мен сенім атмосферасы көрсетіледі.",
    simulationLead: "Төмендегі қысқа flow цифрлық қатені байқаудан қауіпсіз шешімге дейінгі жолды көрсетеді.",
    simulation: [
      {
        title: "1. Сигналды байқау",
        detail:
          "Студент әлеуметтік желіден алынған визуалды презентацияға қоспақ. Мұғалім бірден мазмұнды емес, дереккөзді тексеру қажеттігін байқайды.",
        cue: "Тәуекел: сенімсіз ақпарат",
      },
      {
        title: "2. Қауіпсіз әрекет",
        detail:
          "Оқытушы автор, күн, түпнұсқа дерек және визуалдың контекстін тексеретін қысқа чек-парақ ұсынады. Ашық чат орнына LMS не шектеулі орта қолданылады.",
        cue: "Әрекет: тексеру + privacy",
      },
      {
        title: "3. Оқу нәтижесі",
        detail:
          "Студент дайын жауапты жаттамайды, ақпаратты сұрыптап, өз таңдауын дәлелдеуді үйренеді. Сыныпта цифрлық сенім мен жауапкершілік артады.",
        cue: "Нәтиже: саналы цифрлық мінез",
      },
    ],
    examples: [
      {
        title: "Mini-case: student privacy",
        detail:
          "Бағаларды ашық чатқа емес, жеке қолжетімділікпен жіберу student-ке сенім береді және қателіктен қорықпай feedback алуға көмектеседі.",
      },
      {
        title: "Mini-case: AI мәтіні",
        detail:
          "AI draft қолданылса, мұғалім оны факт, тіл деңгейі және аудитория контексті бойынша міндетті түрде қайта қарап шығады.",
      },
    ],
    usefulNotes: [
      "Сабақ басында 60 секундтық digital safety reminder беру жеткілікті әрі тиімді.",
      "Фишинг, fake news және privacy тақырыптарын бір ортақ checklist-пен байланыстыруға болады.",
      "Student-ке тек тыйым емес, неге бұл маңызды екенін мысалмен көрсету есте жақсы қалады.",
    ],
    snapshot:
      "Қысқа мысал: студент күмәнді сайттан ақпарат әкелсе, бірден 'қате' деудің орнына 3 тексеру қадамын бірге жүргізіңіз.",
  },
  "edtech-tools": {
    intro:
      "Бұл лекция EdTech құралын жай тізім ретінде емес, оқу мақсатына қызмет ететін таңдау жүйесі ретінде көрсетеді. Мұнда 'қай құрал әдемі' емес, 'қай құрал осы сабақта шынымен көмектеседі' деген сұрақ алға шығады.",
    narrative:
      "Негізгі идея: бір сабақта аз құрал, анық нұсқау және жедел feedback болса, технология learning flow-ды күшейтеді. Керісінше, тым көп платформа когнитивтік жүктемені өсіреді.",
    simulationLead: "Бұл flow мұғалімнің құрал таңдауды мақсатпен байланыстыру жолын көрсетеді.",
    simulation: [
      {
        title: "1. Мақсатты нақтылау",
        detail:
          "Мұғалім сабақ басында warm-up, quick check немесе collaborative board керек пе, соны бір сөйлеммен анықтайды.",
        cue: "Фокус: learning goal",
      },
      {
        title: "2. Құралды қысқарту",
        detail:
          "Quizizz, Forms, Padlet немесе Canva ішінен тек бір негізгі құрал таңдалады. Студентке кіру жолы 2-3 қадамнан аспайды.",
        cue: "Әрекет: ең аз құрал",
      },
      {
        title: "3. Feedback айналымы",
        detail:
          "Құралдан алынған нәтиже бірден талқылауға, қате тұсты көруге және келесі әрекетті белгілеуге қолданылады.",
        cue: "Нәтиже: айқын feedback",
      },
    ],
    examples: [
      {
        title: "Mini-case: 5 минуттық интерактив",
        detail:
          "Сабақ басында Quizizz не live poll тек қызық үшін емес, алдыңғы білімді жылдам белсендіру үшін қолданылады.",
      },
      {
        title: "Mini-case: AI + teacher review",
        detail:
          "Prompt -> draft -> teacher review циклі материалды тездетеді, бірақ соңғы педагогикалық сапаны мұғалім сақтайды.",
      },
    ],
    usefulNotes: [
      "Бір сабаққа бір негізгі және бір қосалқы цифрлық құрал жеткілікті.",
      "Жаңа сервисті алғаш қолданғанда demo-ны өте қысқа ұстаған дұрыс.",
      "Қолжетімді дизайн: контраст, қысқа нұсқау және анық белгіше студентке көп көмектеседі.",
    ],
    snapshot:
      "Қысқа мысал: егер топ пассив болса, ұзын түсіндіруден бұрын quick vote не one-question poll әлдеқайда тиімді.",
  },
  "blended-learning": {
    intro:
      "Бұл лекция blended және hybrid форматты техникалық араласу емес, біртұтас learning path ретінде ашады. Яғни онлайн мен офлайн бөлік бір-бірін толықтырып, ортақ мақсатқа жұмыс істеуі керек.",
    narrative:
      "Негізгі идея: қай әрекет live сәтте жақсы жүреді, ал қай әрекет алдын ала не кейін орындалса тиімді болады деген педагогикалық бөлу жасау. Сол кезде blended формат шынымен күшейеді.",
    simulationLead: "Бұл қысқа сценарий online және offline бөліктердің қалай байланысатынын көрсетеді.",
    simulation: [
      {
        title: "1. Pre-class дайындық",
        detail:
          "Студент қысқа видео, one-page note не readiness-check арқылы негізгі ұғыммен алдын ала танысады.",
        cue: "Фокус: қысқа дайындық",
      },
      {
        title: "2. Live практика",
        detail:
          "Сыныпта не hybrid кездесуде уақыт талқылауға, қолдануға және кері байланысқа беріледі. Remote student voice арнайы ескертіледі.",
        cue: "Әрекет: practice + voice",
      },
      {
        title: "3. Evidence және reflection",
        detail:
          "Онлайн және офлайн evidence бір жерде жиналып, шағын reflection арқылы келесі қадам анықталады.",
        cue: "Нәтиже: байланысқан цикл",
      },
    ],
    examples: [
      {
        title: "Mini-case: flipped lesson",
        detail:
          "Сабаққа дейін қысқа түсіндіру, сабақ ішінде тәжірибе мен discussion беру live уақыттың сапасын өсіреді.",
      },
      {
        title: "Mini-case: hybrid теңдік",
        detail:
          "Remote топ үнсіз қалмас үшін бір ортақ чат, moderator рөлі және алдын ала сөз алу ережесі көмектеседі.",
      },
    ],
    usefulNotes: [
      "Онлайн мен офлайн уақытын жай тең бөлу емес, міндетке қарай бөлу керек.",
      "Hybrid форматта бір ортақ коммуникация арнасы шатасуды азайтады.",
      "Readiness-check live сабақтың басында gap-ты жылдам жабуға көмектеседі.",
    ],
    snapshot:
      "Қысқа мысал: pre-class видеоны көрмей келгендерге 3 минуттық readiness-check беріп, live сабақтың қарқынын сақтауға болады.",
  },
};

function getPresentationCourse(user) {
  const courses = getCoursesForUser(user);
  return courses.find((course) => course.id === appState.selectedPresentationCourseId) || courses[0];
}

function getPresentationDeck(courseId) {
  return presentationDeck[courseId] || presentationDeck["digital-literacy"];
}

const presentationSlideGroups = [
  {
    id: "digital-literacy",
    title: "Digital Literacy",
    badge: "Қауіпсіз цифрлық орта",
    slides: [
      {
        title: "Цифрлық ортада сенім құру",
        description:
          "Цифрлық сауат тек құрал қолдану емес, student-ке қауіпсіз, түсінікті және сенімді онлайн орта жасау мәдениеті.",
        bullets: [
          "Сабақ басында қысқа digital safety rule беру.",
          "Student-ке қандай ортада не бөлісуге болатынын нақтылау.",
          "Қауіпсіздік пен learning goal қатар жүруі керек.",
        ],
        image: getThemeImage("digital-literacy", 0),
        tag: "Foundation",
      },
      {
        title: "Фактчекингтің 3 негізгі сұрағы",
        description:
          "Кез келген ақпаратты қабылдамас бұрын авторы, уақыты және контексті тексерілсе, фейк материалдың ықпалы бірден азаяды.",
        bullets: [
          "Автор кім және не үшін жариялады?",
          "Ақпарат қашан шықты және қазір өзекті ме?",
          "Тағы екі тәуелсіз дерекпен салыстырыңыз.",
        ],
        image: getThemeImage("digital-literacy", 1),
        tag: "Fact Check",
      },
      {
        title: "Фишингті жылдам тану",
        description:
          "Фишинг көбіне асықтыратын tone, күмәнді сілтеме және құпия дерек сұрау арқылы білінеді. Student-ке оны мысалмен көрсеткен тиімді.",
        bullets: [
          "Бейтаныс жіберуші мен қысым жасайтын мәтінге қарау.",
          "Сілтемені баспай тұрып тексеру.",
          "Құпиясөз не код сұралса, тоқтау.",
        ],
        image: getThemeImage("digital-literacy", 2),
        tag: "Phishing",
      },
      {
        title: "Student privacy не үшін маңызды",
        description:
          "Жеке дерек қорғалса, student кері байланыс алудан қорықпайды және оқу процесіне сенімдірек қатысады.",
        bullets: [
          "Бағаларды ашық чатқа жібермеу.",
          "Фото не видеоға алдын ала рұқсат алу.",
          "Қолжетімділікті рөл бойынша шектеу.",
        ],
        image: getThemeImage("digital-literacy", 3),
        tag: "Privacy",
      },
      {
        title: "Күшті құпиясөз стратегиясы",
        description:
          "Күшті құпиясөз бен екі факторлы тексеру мұғалім мен student аккаунтын қорғаудың ең қарапайым әрі тиімді жолы.",
        bullets: [
          "Ұзын және бірегей пароль қолдану.",
          "Барлық сервисте бір парольді қайталамау.",
          "MFA қосу қауіпсіздікті күшейтеді.",
        ],
        image: getThemeImage("digital-literacy", 4),
        tag: "Passwords",
      },
      {
        title: "AI мәтінімен жауапты жұмыс",
        description:
          "AI draft уақытты үнемдейді, бірақ факт, тіл деңгейі және аудиторияға сәйкестік мұғалім тарапынан қайта қаралуы керек.",
        bullets: [
          "Draft-ты факті бойынша тексеру.",
          "Тілді student деңгейіне бейімдеу.",
          "Қай жерде AI көмектескенін ашық көрсету.",
        ],
        image: getThemeImage("digital-literacy", 5),
        tag: "AI Ethics",
      },
      {
        title: "Қоғамдық желіде қауіпсіз жұмыс",
        description:
          "Қоғамдық Wi‑Fi не ортақ құрылғы қолданылса, сезімтал дерекпен жұмыс істеу алдында қосымша сақтық керек.",
        bullets: [
          "VPN не қорғалған желі қолдану.",
          "Сабақ деректерін ашық құрылғыда сақтамау.",
          "Жұмыс соңында аккаунттан шығу.",
        ],
        image: getThemeImage("digital-literacy", 6),
        tag: "Cyber Basics",
      },
      {
        title: "Интернетті жауапты пайдалану",
        description:
          "Соңғы мақсат тыйым емес, student-тің цифрлық кеңістікте ойланып таңдау жасай алатын әдетін қалыптастыру.",
        bullets: [
          "Контентті бөлісерде оның салдарын ойлау.",
          "Даулы материалға эмоциямен емес, дәлелмен қарау.",
          "Digital footprint туралы үнемі еске салу.",
        ],
        image: getThemeImage("digital-literacy", 7),
        tag: "Responsible Use",
      },
    ],
  },
  {
    id: "edtech-tools",
    title: "EdTech Tools",
    badge: "Заманауи оқу құралдары",
    slides: [
      {
        title: "Құралды емес, мақсатты таңдаудан бастау",
        description:
          "EdTech дұрыс жұмыс істеуі үшін алдымен learning goal анықталады, содан кейін ғана оған сай платформа таңдалады.",
        bullets: [
          "Мақсатты бір сөйлеммен нақтылау.",
          "Тек сол мақсатқа көмектесетін құралды қалдыру.",
          "Құрал мазмұнды алмастырмауы керек.",
        ],
        image: getThemeImage("edtech-tools", 0),
        tag: "Strategy",
      },
      {
        title: "Сабақ басындағы 5 минуттық интерактив",
        description:
          "Warm-up, poll немесе quick check студентті бірден іске қосып, алдыңғы білімді белсендіруге көмектеседі.",
        bullets: [
          "Quick poll арқылы focus жинау.",
          "One-question quiz-пен prior knowledge ашу.",
          "Нұсқауды өте қысқа ұстау.",
        ],
        image: getThemeImage("edtech-tools", 1),
        tag: "Warm-up",
      },
      {
        title: "Quizizz пен Forms айырмасы",
        description:
          "Quizizz көбіне энергия мен жылдам feedback үшін, ал Forms құрылымды тексеру мен кейін қаралатын жауап үшін ыңғайлы.",
        bullets: [
          "Quizizz: жылдам, ойынға жақын rhythm.",
          "Forms: тыныш, талдауға ыңғайлы формат.",
          "Таңдау сабақ мақсатына тәуелді.",
        ],
        image: getThemeImage("edtech-tools", 2),
        tag: "Comparison",
      },
      {
        title: "Padlet пен collaborative board",
        description:
          "Ортақ тақта student voice-ты көруге, идея жинауға және қысымсыз қатысу форматын құруға көмектеседі.",
        bullets: [
          "Prompt нақты болса, жауап сапасы өседі.",
          "Бағандар не санаттар шатасуды азайтады.",
          "Anonymous mode кейде қауіпсіз қатысу береді.",
        ],
        image: getThemeImage("edtech-tools", 3),
        tag: "Collaboration",
      },
      {
        title: "Canva және визуалды түсіндіру",
        description:
          "Көрнекі карточка, қысқа схема және инфографика күрделі ойды student-ке тезірек жеткізуге көмектеседі.",
        bullets: [
          "Бір слайдқа бір негізгі ой беру.",
          "Контраст пен бос кеңістік сақтау.",
          "Тек безендіру емес, түсіндіру мақсатын ұстану.",
        ],
        image: getThemeImage("edtech-tools", 4),
        tag: "Visual Design",
      },
      {
        title: "LMS ішіндегі айқын құрылым",
        description:
          "LMS беті түсінікті болса, student күшін навигацияға емес, мазмұнды меңгеруге жұмсайды.",
        bullets: [
          "Апта, тақырып не модуль бойынша бөлу.",
          "Бірдей атау логикасын сақтау.",
          "Келесі қадам әрдайым көрініп тұруы керек.",
        ],
        image: getThemeImage("edtech-tools", 5),
        tag: "LMS",
      },
      {
        title: "AI assistant + teacher review",
        description:
          "AI көмекші идея, draft не құрылым береді, ал мұғалім соңғы сапаны, этиканы және аудиторияға сәйкестікті бекітеді.",
        bullets: [
          "Prompt-та role, goal, format көрсету.",
          "Draft-ты қолмен сүзгіден өткізу.",
          "Готовый материалды бірден жарияламау.",
        ],
        image: getThemeImage("edtech-tools", 6),
        tag: "AI Workflow",
      },
      {
        title: "Backup plan әрқашан керек",
        description:
          "Негізгі сервис істемей қалса, сабақ тоқтап қалмауы үшін жеңіл балама шешім дайын болуы керек.",
        bullets: [
          "Low-tech нұсқа дайындау.",
          "Қысқа офлайн тапсырма қоры болуы.",
          "Техникалық ақауды learning flow-дан бөлу.",
        ],
        image: getThemeImage("edtech-tools", 7),
        tag: "Backup",
      },
    ],
  },
  {
    id: "blended-learning",
    title: "Blended / Hybrid Learning",
    badge: "Аралас оқу форматы",
    slides: [
      {
        title: "Blended learning мәні",
        description:
          "Blended формат дегеніміз онлайн мен офлайнды жай араластыру емес, біртұтас learning path ретінде байланыстыру.",
        bullets: [
          "Әр режимнің өз рөлі болуы керек.",
          "Мақсат пен әрекет логикасы байланысуы тиіс.",
          "Сабақтың жалпы ағыны бөлінбеуі керек.",
        ],
        image: getThemeImage("blended-learning", 0),
        tag: "Concept",
      },
      {
        title: "Қай әрекет қай форматқа лайық",
        description:
          "Алдын ала меңгеруге болатын контент онлайнға, ал талқылау, қолдану және feedback live форматқа тиімдірек беріледі.",
        bullets: [
          "Түсіндірудің бір бөлігін pre-class беру.",
          "Practice пен discussion-ды сыныпта өткізу.",
          "Екі бөлікті бір мақсатқа бағындыру.",
        ],
        image: getThemeImage("blended-learning", 1),
        tag: "Design",
      },
      {
        title: "Flipped classroom логикасы",
        description:
          "Flipped lesson student-ті сабаққа дейін қысқа таныстырып, сыныптағы уақытты тереңірек практикаға босатады.",
        bullets: [
          "Pre-class материал қысқа болуы тиіс.",
          "Readiness-check live сабақ басында беріледі.",
          "Сыныптағы уақыт қолдануға арналады.",
        ],
        image: getThemeImage("blended-learning", 2),
        tag: "Flipped",
      },
      {
        title: "Hybrid сабақта тең қатысу",
        description:
          "Remote және physical топтың екеуі де көрінетін, естілетін және әрекетке қосылатын құрылым керек.",
        bullets: [
          "Бір ортақ коммуникация арнасын сақтау.",
          "Remote student voice үшін рөл бөлу.",
          "Нұсқауды екі топқа да бірдей беру.",
        ],
        image: getThemeImage("blended-learning", 3),
        tag: "Hybrid",
      },
      {
        title: "Transition-ды жеңіл басқару",
        description:
          "Формат ауысатын сабақта шатасу көбіне нұсқаудан туады, сондықтан әр кезең қысқа әрі көрінетін болуы маңызды.",
        bullets: [
          "Қадамдарды numbered flow түрінде көрсету.",
          "Уақыт пен next step-ті анық жазу.",
          "Чат, экран және тапсырма бір-біріне сай болуы керек.",
        ],
        image: getThemeImage("blended-learning", 4),
        tag: "Flow",
      },
      {
        title: "Evidence-based бағалау",
        description:
          "Онлайн да, офлайн да орындалған жұмыс бір ортақ rubric пен evidence логикасымен бағаланса, әділдік артады.",
        bullets: [
          "Критерийлерді тапсырма алдында көрсету.",
          "Өнім мен процесті бөлек қарау.",
          "Reflection evidence-ін қоса жинау.",
        ],
        image: getThemeImage("blended-learning", 5),
        tag: "Assessment",
      },
      {
        title: "Пассив топпен жұмыс",
        description:
          "Blended ортада кейде online топ үнсіз қалады, сондықтан low-risk қатысу формалары алдын ала жоспарлануы керек.",
        bullets: [
          "Quick response не emoji check-in қолдану.",
          "Чаттағы қысқа жауапты normal form ету.",
          "Алдымен кіші қадам, кейін ашық пікірге шығу.",
        ],
        image: getThemeImage("blended-learning", 6),
        tag: "Engagement",
      },
      {
        title: "Біріккен learning experience",
        description:
          "Сәтті blended модуль соңында student онлайн мен офлайн бөлікті бөлек емес, бір оқу тәжірибесі ретінде сезінеді.",
        bullets: [
          "Әр бөліктің байланысын ашық айту.",
          "Сабақ соңында қысқа reflection жасау.",
          "Келесі модульге көпір құру.",
        ],
        image: getThemeImage("blended-learning", 7),
        tag: "Outcome",
      },
    ],
  },
];

function getPresentationGroupsForUser(user) {
  const allowedCourseIds = new Set(getCoursesForUser(user).map((course) => course.id));
  return presentationSlideGroups.filter((group) => allowedCourseIds.has(group.id));
}

function getSelectedPresentationSlideIndex(courseId, totalSlides) {
  const storedIndex = appState.selectedPresentationSlideIndexByCourse[courseId] || 0;
  return Math.max(0, Math.min(storedIndex, Math.max(0, totalSlides - 1)));
}

function buildPracticeQuestion(courseId, index, question, options, correctIndex, explanation, visualIndex = 0) {
  return {
    id: `${courseId}-q${index + 1}`,
    courseId,
    question,
    options,
    correctIndex,
    explanation,
    image: getThemeImage(courseId, index),
    caption: getPracticeCaption(courseId, index),
  };
}

function buildGestureQuestion(id, courseId, statement, correctValue, explanation, visualIndex = 0) {
  return {
    id,
    courseId,
    statement,
    correctValue,
    explanation,
    image: getThemeImage(courseId, visualIndex),
    caption: getPracticeCaption(courseId, visualIndex),
  };
}

const practiceCatalog = {
  "digital-literacy": [
    buildPracticeQuestion(
      "digital-literacy",
      0,
      "Оқытушы student бағаларын бөліскісі келеді. Ең қауіпсіз жол қайсы?",
      [
        "Бағаларды ашық топтық чатқа жіберу",
        "Бағаларды LMS ішіндегі жеке қолжетімділікпен беру",
        "Барлығын ортақ кестеге жариялау",
      ],
      1,
      "Жеке қолжетімділік пен рөл бойынша шектеу student privacy-ді қорғайды.",
      0
    ),
    buildPracticeQuestion(
      "digital-literacy",
      1,
      "Онлайн дереккөзді тексеруде ең бірінші неге қарау керек?",
      [
        "Авторына, күніне және шыққан платформасына",
        "Сайттың түсі мен дизайнына",
        "Оны қанша адам бөліскеніне",
      ],
      0,
      "Сенімділік алдымен автор, уақыт және контекст арқылы тексеріледі.",
      1
    ),
    buildPracticeQuestion(
      "digital-literacy",
      2,
      "Фишинг хаттың ең айқын белгісі қайсы?",
      [
        "Мәтінде эмодзи көп болуы",
        "Хаттың қысқа болуы",
        "Бейтаныс сілтеме арқылы құпиясөз сұрауы",
      ],
      2,
      "Құпия деректі талап ететін күмәнді сілтеме фишингтің негізгі белгісі.",
      2
    ),
    buildPracticeQuestion(
      "digital-literacy",
      3,
      "Күшті құпиясөз стратегиясы қайсы?",
      [
        "Барлық сервисте бір құпиясөз қолдану",
        "Ұзын, бірегей құпиясөз және екі факторлы тексеру",
        "Тек туған күнді қолдану",
      ],
      1,
      "Бірегей құпиясөз бен MFA аккаунт қауіпсіздігін күшейтеді.",
      3
    ),
    buildPracticeQuestion(
      "digital-literacy",
      4,
      "Student фотосын курс парағына жүктемес бұрын не істеу керек?",
      [
        "Алдын ала рұқсат алу",
        "Дереу жүктеу",
        "Тек мұғалім рұқсат берсе жеткілікті",
      ],
      0,
      "Кез келген жеке фотоға рұқсат сұрау этикалық және құқықтық талап.",
      4
    ),
    buildPracticeQuestion(
      "digital-literacy",
      5,
      "AI арқылы дайындалған мәтінмен жұмыс істегенде дұрыс әрекет қайсы?",
      [
        "Еш тексерусіз бірден жариялау",
        "Фактіні тексеріп, тіл деңгейіне бейімдеу",
        "Оқытушы редакциясын мүлде қоспау",
      ],
      1,
      "AI көмектеседі, бірақ мазмұнның дәлдігіне мұғалім жауап береді.",
      0
    ),
    buildPracticeQuestion(
      "digital-literacy",
      6,
      "Қоғамдық Wi‑Fi арқылы бағалау кестесін ашу қажет болса, ең қауіпсіз шешім қайсы?",
      [
        "Қорғаныссыз желіде жұмыс істей беру",
        "Бағаларды ашық чатқа жіберу",
        "Қауіпсіз желіге ауысу немесе VPN қолдану",
      ],
      2,
      "Сезімтал дерекпен жұмыс істегенде қорғалған желі қолдану керек.",
      1
    ),
    buildPracticeQuestion(
      "digital-literacy",
      7,
      "Цифрлық із дегеніміз не?",
      [
        "Құрылғының батарея деңгейі",
        "Интернеттегі әрекеттерден қалатын ұзақмерзімді із",
        "Тек браузер тарихы",
      ],
      1,
      "Желіде жасалған әрекеттер кейін де көрінуі мүмкін, сондықтан оны студенттерге түсіндіру маңызды.",
      2
    ),
    buildPracticeQuestion(
      "digital-literacy",
      8,
      "Материалдардың резервтік көшірмесін сақтау үшін қай ұстаным тиімді?",
      [
        "Бір ғана құрылғыда сақтау",
        "Тек мессенджерге жіберу",
        "Бірнеше қорғалған жерде сақтау",
      ],
      2,
      "Кемінде екі-үш жердегі қорғалған көшірме жоғалтудың алдын алады.",
      3
    ),
    buildPracticeQuestion(
      "digital-literacy",
      9,
      "Авторлық құқықты сақтаудың дұрыс жолы қайсы?",
      [
        "Кез келген суретті авторын көрсетпей қолдану",
        "Тек әлеуметтік желіден алу",
        "Авторын және лицензиясын көрсету",
      ],
      2,
      "Контентті қолданғанда авторы мен лицензиясын көрсету қажет.",
      4
    ),
    buildPracticeQuestion(
      "digital-literacy",
      10,
      "Фейк жаңалықтың белгісі қайсы?",
      [
        "Өте эмоциялық тақырып және нақты дереккөздің болмауы",
        "Ғылыми журналдағы сілтеме болуы",
        "Автор туралы толық мәлімет берілуі",
      ],
      0,
      "Эмоцияға құрылған, бірақ дереккөзі белгісіз материал күмәнді болады.",
      1
    ),
    buildPracticeQuestion(
      "digital-literacy",
      11,
      "Бұлтты буманы student-пен қауіпсіз бөлісу үшін не маңызды?",
      [
        "Сілтемені ашық қалдыру",
        "Тек шақырылған қолданушыларға рұқсат беру",
        "Буманы жария вебке шығару",
      ],
      1,
      "Шақырылған адамдарға ғана қолжетімділік беру қауіпсіздік деңгейін көтереді.",
      2
    ),
    buildPracticeQuestion(
      "digital-literacy",
      12,
      "Дерек тарап кеткеніне күмәндансаңыз, бірінші қадам қандай?",
      [
        "Ештеңе істемеу",
        "Тек чатқа жазу",
        "Қолжетімділікті өзгертіп, әкімшіге хабарлау",
      ],
      2,
      "Жылдам реакция таралу ауқымын қысқартады.",
      3
    ),
    buildPracticeQuestion(
      "digital-literacy",
      13,
      "Сабақ үстінде экранда жеке мәлімет көрінбеуі үшін не істейсіз?",
      [
        "Қосымша терезелерді жауып, тек керекті құжатты көрсету",
        "Барлық хаттарды ашық қалдыру",
        "Толық жұмыс үстелін көрсету",
      ],
      0,
      "Экранмен бөлісу алдында жеке дерек бар терезелерді жабу керек.",
      4
    ),
    buildPracticeQuestion(
      "digital-literacy",
      14,
      "Медиасауатты дамытуға арналған ең дұрыс тапсырма қайсы?",
      [
        "Екі тәуелсіз дереккөзді салыстырып қорытынды жазу",
        "Тек бір сайттың пікірін жаттау",
        "Әдемі инфографиканы тексермей қабылдау",
      ],
      0,
      "Салыстыру, тексеру және қорытынды жасау медиасауат дағдысын дамытады.",
      0
    ),
  ],
  "edtech-tools": [
    buildPracticeQuestion(
      "edtech-tools",
      0,
      "EdTech құралын таңдаудың ең дұрыс реті қайсы?",
      [
        "Алдымен оқу мақсатын, кейін құралды анықтау",
        "Алдымен ең сәнді платформаны ашу",
        "Алдымен логотипі әдемі құралды таңдау",
      ],
      0,
      "Құрал оқу мақсатына қызмет етуі керек.",
      0
    ),
    buildPracticeQuestion(
      "edtech-tools",
      1,
      "Сабақ соңындағы қысқа formative assessment үшін не лайық?",
      [
        "Жедел feedback беретін Quizizz немесе Google Forms",
        "Сұрақсыз PDF файл",
        "Тек ұзын дәріс конспектісі",
      ],
      0,
      "Жедел кері байланыс пен аналитика беретін құрал жақсырақ.",
      1
    ),
    buildPracticeQuestion(
      "edtech-tools",
      2,
      "Padlet қай жағдайда ең пайдалы?",
      [
        "Емтихан прокторингі үшін",
        "Бірлескен идея жинау мен пікір алмасу үшін",
        "Құпиясөз сақтау үшін",
      ],
      1,
      "Padlet collaborative board ретінде тиімді.",
      2
    ),
    buildPracticeQuestion(
      "edtech-tools",
      3,
      "Canva-ны сабақта не үшін қолданған тиімді?",
      [
        "Күрделі сервер баптауы үшін",
        "Нұсқаулық, карточка және визуалды түсіндіру үшін",
        "Тек бағалау журналын жүргізу үшін",
      ],
      1,
      "Canva көрнекі материалды тез дайындауға ыңғайлы.",
      3
    ),
    buildPracticeQuestion(
      "edtech-tools",
      4,
      "LMS басты беті қандай болғаны дұрыс?",
      [
        "Өте күрделі және көп бөлімді",
        "Қысқа, түсінікті және бағыттаушы құрылыммен",
        "Тек суреттен тұратын",
      ],
      1,
      "Қарапайым құрылым student navigation-ді жеңілдетеді.",
      4
    ),
    buildPracticeQuestion(
      "edtech-tools",
      5,
      "Бір сабақта тым көп платформа қолданудың қаупі қандай?",
      [
        "Студенттердің когнитивтік жүктемесі артады",
        "Барлығы тезірек түсінеді",
        "Интернет жылдамдайды",
      ],
      0,
      "Құрал көп болса, сабақ мақсаты көмескіленуі мүмкін.",
      0
    ),
    buildPracticeQuestion(
      "edtech-tools",
      6,
      "AI көмегімен материал дайындаудың ең дұрыс схемасы қайсы?",
      [
        "Prompt -> draft -> teacher review",
        "AI output -> бірден жариялау",
        "Draft жоқ, тек автоматты жауап",
      ],
      0,
      "Мұғалімнің соңғы редакциясы сапаны сақтайды.",
      1
    ),
    buildPracticeQuestion(
      "edtech-tools",
      7,
      "Цифрлық қолжетімділікті жақсартатын әрекет қайсы?",
      [
        "Нұсқауды тек ұзын мәтінмен беру",
        "Контраст, қысқа нұсқау және айқын белгішелер қолдану",
        "Барлық тапсырманы тек ұсақ қаріппен жазу",
      ],
      1,
      "Қолжетімді дизайн көбірек студентке ыңғайлы болады.",
      2
    ),
    buildPracticeQuestion(
      "edtech-tools",
      8,
      "Wordwall немесе ұқсас құрал қай кезде пайдалы?",
      [
        "Жылдам қайталау мен белсендіру кезеңінде",
        "Тек сервер көшіру кезінде",
        "Тек әкімшілік құжатта",
      ],
      0,
      "Қысқа ойын форматы қайталауды жандандырады.",
      3
    ),
    buildPracticeQuestion(
      "edtech-tools",
      9,
      "Google Forms-тың пайдалы жағы қайсы?",
      [
        "Сұрақ бойынша қате мен дұрыс жауапты көруге болады",
        "Интернетсіз бейне монтаж жасайды",
        "Автоматты түрде сабақ өтеді",
      ],
      0,
      "Forms сұрақтық аналитика ұсынады.",
      4
    ),
    buildPracticeQuestion(
      "edtech-tools",
      10,
      "Бірлескен жазу тапсырмасы үшін қай құрал ыңғайлы?",
      [
        "Жабық скриншот",
        "Ортақ құжат немесе collaborative board",
        "Тек оқытушының жеке ноутбугы",
      ],
      1,
      "Ортақ құжат қатысушылардың бір мәтінмен қатар жұмыс істеуіне мүмкіндік береді.",
      0
    ),
    buildPracticeQuestion(
      "edtech-tools",
      11,
      "Жаңа платформаны студенттерге қалай енгізген дұрыс?",
      [
        "Бірден 10 функциясын көрсету",
        "Қысқа demo және бір нақты тапсырма арқылы",
        "Нұсқаусыз қалдыру",
      ],
      1,
      "Алғашқы қадам неғұрлым қысқа болса, бейімделу соғұрлым жеңіл.",
      1
    ),
    buildPracticeQuestion(
      "edtech-tools",
      12,
      "Егер негізгі цифрлық құрал істемей қалса, дұрыс шешім қандай?",
      [
        "Сабақты тоқтату",
        "Тек шағым жазу",
        "Балама low-tech немесе backup жоспар қолдану",
      ],
      2,
      "Қосалқы жоспар сабақ қарқынын сақтайды.",
      2
    ),
    buildPracticeQuestion(
      "edtech-tools",
      13,
      "Бағалау рубрикасын қашан көрсету тиімді?",
      [
        "Тапсырма біткеннен кейін",
        "Тапсырма басталмай тұрып",
        "Мүлде көрсетпеу",
      ],
      1,
      "Алдын ала rubric student-ке күтілетін нәтижені түсіндіреді.",
      3
    ),
    buildPracticeQuestion(
      "edtech-tools",
      14,
      "Асинхронды талқылау үшін қай орта тиімді?",
      [
        "Тек бос чат",
        "Ешқандай жауапсыз пост",
        "Форум немесе Padlet-та нақты prompt-пен талқылау",
      ],
      2,
      "Асинхронды талқылау үшін құрылымы анық орта керек.",
      4
    ),
  ],
  "blended-learning": [
    buildPracticeQuestion(
      "blended-learning",
      0,
      "Blended learning ұғымының дұрыс анықтамасы қайсы?",
      [
        "Онлайн және офлайн әрекеттердің бір learning path ішінде үйлесуі",
        "Тек онлайн оқу",
        "Тек сыныптағы жұмыс",
      ],
      0,
      "Blended формат екі режимді бір мақсатқа біріктіреді.",
      0
    ),
    buildPracticeQuestion(
      "blended-learning",
      1,
      "Station rotation қай жағдайда тиімді?",
      [
        "Барлық студент тек лекция тыңдағанда",
        "Топтар әртүрлі станция арқылы кезектесіп өткенде",
        "Мұғалім ғана сөйлегенде",
      ],
      1,
      "Бұл модельде студенттер тапсырма станциялары арасында ауысып отырады.",
      1
    ),
    buildPracticeQuestion(
      "blended-learning",
      2,
      "Flipped classroom-та сабаққа дейін не берген дұрыс?",
      [
        "Қорытынды емтихан",
        "Тек үй жұмысының бағасы",
        "Қысқа түсіндіру мен негізгі ұғымдар",
      ],
      2,
      "Алдын ала қысқа контент сыныптағы практиканы тереңдетеді.",
      2
    ),
    buildPracticeQuestion(
      "blended-learning",
      3,
      "Hybrid сабақта ең маңызды қағида қайсы?",
      [
        "Онлайн және офлайн топқа тең қатысу мүмкіндігін беру",
        "Тек аудиториядағы топпен жұмыс істеу",
        "Remote студенттерді тыңдамау",
      ],
      0,
      "Hybrid формат әділ болу үшін екі топтың да дауысы естілуі керек.",
      3
    ),
    buildPracticeQuestion(
      "blended-learning",
      4,
      "Асинхронды дайындық материалы қандай болуы тиіс?",
      [
        "Өте ұзын және анық емес",
        "Қысқа, мақсатқа сай және өлшенетін",
        "Тек көңіл көтеруге арналған",
      ],
      1,
      "Асинхронды тапсырма нақты мақсатқа жұмыс істеуі керек.",
      4
    ),
    buildPracticeQuestion(
      "blended-learning",
      5,
      "Blended сабақтағы қатысуды дәлелдеу үшін не қолдануға болады?",
      [
        "Тек мұғалімнің есі",
        "Ешқандай evidence қажет емес",
        "Онлайн және офлайн artifact, reflection және тапсырма ізі",
      ],
      2,
      "Әртүрлі evidence қатысуды әділ бағалауға көмектеседі.",
      0
    ),
    buildPracticeQuestion(
      "blended-learning",
      6,
      "Режим ауысатын сабақта нұсқау қандай болуы керек?",
      [
        "Қысқа, кезең-кезеңімен және екі топқа да түсінікті",
        "Тек ауызша және бір рет қана",
        "Мүлде нұсқаусыз",
      ],
      0,
      "Transition айқын болмаса, hybrid/blended сабақта уақыт жоғалады.",
      1
    ),
    buildPracticeQuestion(
      "blended-learning",
      7,
      "Hybrid сабақта неге бір ортақ коммуникация арнасын сақтау керек?",
      [
        "Шатасуды азайтып, барлық топты бір кеңістікке біріктіреді",
        "Тек мұғалімге ыңғайлы болғаны үшін",
        "Студенттерді үнсіз ұстау үшін",
      ],
      0,
      "Ортақ арна нұсқау мен материалды бәріне бірдей жеткізеді.",
      2
    ),
    buildPracticeQuestion(
      "blended-learning",
      8,
      "Pre-class видеодан кейін сыныптағы уақытты неге арнаған тиімді?",
      [
        "Сол видеоны толық қайта қарауға",
        "Тек қатысу белгілеуге",
        "Практика, талқылау және қолдануға",
      ],
      2,
      "Flipped формат live-сабақтағы тәжірибені күшейту үшін қолданылады.",
      3
    ),
    buildPracticeQuestion(
      "blended-learning",
      9,
      "Blended бағалауда неге процесс пен нәтижені бөлек қарау пайдалы?",
      [
        "Екеуін шатастыру оңай болуы үшін",
        "Кері байланыс нақтыланып, әділдік артады",
        "Бағалауды ұзарту үшін",
      ],
      1,
      "Бөлек қаралған өлшемдер student-ке нақты қай тұста өсу керегін көрсетеді.",
      4
    ),
    buildPracticeQuestion(
      "blended-learning",
      10,
      "Hybrid сабақ басталар алдында қандай техникалық қадам маңызды?",
      [
        "Дыбыс пен камераны алдын ала тексеру",
        "Тек презентация атын өзгерту",
        "Чатты жабу",
      ],
      0,
      "Техникалық тексеру remote student-тердің тең қатысуын қамтамасыз етеді.",
      0
    ),
    buildPracticeQuestion(
      "blended-learning",
      11,
      "Онлайн топқа facilitator рөлін берудің пайдасы қандай?",
      [
        "Олар мүлде сөйлемейді",
        "Remote student voice сақталып, сұрақтар жоғалмайды",
        "Мұғалімнің жұмысы артады",
      ],
      1,
      "Facilitator remote топтың белсенділігін сақтайды.",
      1
    ),
    buildPracticeQuestion(
      "blended-learning",
      12,
      "Blended course дегеніміз барлық қадамды цифрландыру ма?",
      [
        "Иә, міндетті түрде бәрі цифрлық болуы керек",
        "Жоқ, тек мақсатқа пайдалы бөлігін ғана цифрландыру қажет",
        "Тек офлайн қалдыру керек",
      ],
      1,
      "Мақсат маңызды, ал формат соған қызмет етеді.",
      2
    ),
    buildPracticeQuestion(
      "blended-learning",
      13,
      "Blended модуль соңындағы пайдалы рефлексия қайсы?",
      [
        "Онлайн және офлайн бөліктің қайсысы көбірек көмектескенін талдау",
        "Ешқандай ойланбау",
        "Тек баға сұрау",
      ],
      0,
      "Рефлексия келесі модульді жақсартуға нақты дерек береді.",
      3
    ),
    buildPracticeQuestion(
      "blended-learning",
      14,
      "Learning path балансын қалай анықтаған дұрыс?",
      [
        "Онлайн мен офлайн уақытын жай тең бөлу",
        "Мақсат пен тапсырма логикасына қарап бөлу",
        "Кездейсоқ таңдау",
      ],
      1,
      "Уақыт теңдігі емес, оқу мақсаты мен әрекет сәйкестігі маңызды.",
      4
    ),
  ],
};

const gestureCatalog = [
  buildGestureQuestion(
    "gesture-1",
    "digital-literacy",
    "Мұғалім student бағаларын ашық топтық чатқа жіберді. Бұл дұрыс әрекет пе?",
    false,
    "Бағалар жабық және жеке арнамен берілуі керек.",
    0
  ),
  buildGestureQuestion(
    "gesture-2",
    "edtech-tools",
    "Quizizz қысқа қалыптастырушы бағалауға жарайды. Бұл дұрыс па?",
    true,
    "Иә, ол жедел feedback пен нәтиже береді.",
    1
  ),
  buildGestureQuestion(
    "gesture-3",
    "blended-learning",
    "Blended learning дегеніміз тек толық онлайн формат. Дұрыс па?",
    false,
    "Жоқ, blended learning онлайн мен офлайнды біріктіреді.",
    0
  ),
  buildGestureQuestion(
    "gesture-4",
    "digital-literacy",
    "Student фотосын жариялар алдында рұқсат алу керек. Бұл дұрыс па?",
    true,
    "Иә, рұқсат алу student privacy үшін маңызды.",
    2
  ),
  buildGestureQuestion(
    "gesture-5",
    "edtech-tools",
    "Бір сабақта 6 жаңа платформаны қатар қолдану тиімді. Бұл дұрыс па?",
    false,
    "Көп платформа когнитивтік жүктемені арттырады.",
    3
  ),
  buildGestureQuestion(
    "gesture-6",
    "blended-learning",
    "Flipped classroom-та негізгі түсіндірудің бір бөлігін сабаққа дейін беруге болады. Дұрыс па?",
    true,
    "Иә, сонда сыныптағы уақыт практикаға қалады.",
    2
  ),
  buildGestureQuestion(
    "gesture-7",
    "blended-learning",
    "Hybrid сабақта онлайн топ үнсіз қалса да болады. Бұл дұрыс па?",
    false,
    "Hybrid форматта екі топқа да тең қатысу мүмкіндігі берілуі керек.",
    1
  ),
  buildGestureQuestion(
    "gesture-8",
    "digital-literacy",
    "AI дайындаған материалды мұғалім тексермей жариялай алады. Бұл дұрыс па?",
    false,
    "Жоқ, фактчекинг пен педагогикалық сүзгі міндетті.",
    4
  ),
  buildGestureQuestion(
    "gesture-9",
    "edtech-tools",
    "Padlet бірлескен идея жинауға ыңғайлы. Дұрыс па?",
    true,
    "Иә, ол collaborative activity үшін өте қолайлы.",
    2
  ),
  buildGestureQuestion(
    "gesture-10",
    "digital-literacy",
    "Қолжетімділікті рөл бойынша шектеу дерек қауіпсіздігін күшейтеді. Бұл дұрыс па?",
    true,
    "Иә, role-based access таралу қаупін азайтады.",
    1
  ),
];

const chatbotPromptTemplates = [
  "Digital Literacy тақырыбында студент деректерін қалай қорғауға болады?",
  "EdTech Tools бойынша сабақ басына 5 минуттық интерактив ұсын.",
  "Blended Learning сабағын жоспарлаудың қарапайым құрылымын бер.",
  "Quizizz пен Google Forms-ты қай кезде таңдаған дұрыс?",
  "Hybrid classroom-та онлайн және офлайн топты тең ұстау жолын түсіндір.",
  "AI көмегімен материал дайындағанда қандай этикалық тексеру керек?",
  "Студент уайымдап тұрса, оны қысымсыз қалай қолдауға болады?",
  "Қате жауап берген оқушы ұялып қалса, мұғалім не деп жауап бергені дұрыс?",
  "Мотивациясы төмен топты психологиялық қауіпсіздікпен қалай белсендіремін?",
];

const chatbotExampleQuestions = [
  "Digital Literacy бөлімінде фактчекингті студентке қалай үйретуге болады?",
  "EdTech Tools бойынша бір сабақта қанша платформа қолданған дұрыс?",
  "Blended Learning үшін flipped classroom үлгісін қалай бастауға болады?",
  "Student privacy бұзылмас үшін қандай ережелер қажет?",
  "Padlet-ті collaborative жұмысқа қалай құрылымдаймын?",
  "Hybrid сабақта бағалауды қалай әділ ұйымдастыруға болады?",
  "Студент қате жіберіп, сөйлемей қалса не істеген дұрыс?",
  "Сабақта мазасызданып отырған адамға қалай тіл табысамын?",
  "Үндемейтін не пассив топты қысымсыз қалай ашамын?",
];

const chatbotKnowledgeBase = {
  general: {
    keywords: [],
    focus:
      "Бұл платформадағы чат бот үш негізгі тақырыпқа жауап береді: Digital Literacy, EdTech Tools және Blended Learning.",
    explanation:
      "Егер сұрақ осы үш тақырыптың біріне немесе бірнешеуіне қатысты болса, мен оны қысқа анықтамамен шектемей, педагогикалық мәні бар толық жауапқа айналдырамын. Мысалы, тек анықтама беріп қоймай, оны сабақ үстінде қалай қолдануға болатынын, қандай қателіктерден сақтану керегін, қандай визуал немесе тапсырма жақсы көмектесетінін және студентке қалай түсіндіруге болатынын қоса беремін. Сондықтан бұл бөлім жай ғана FAQ емес, практикалық кеңес беретін көмекші ретінде жасалды.",
    steps: [
      "алдымен сұрағыңыздың қай тақырыпқа жақын екенін анықтаңыз",
      "содан кейін сабақ мақсатын, топ деңгейін және қолданылатын форматты көрсетіңіз",
      "егер нақты өнім керек болса, lesson plan, rubric, quiz, prompt немесе explanation деп жазыңыз",
    ],
    example:
      "Мысалы, сіз blended learning сабағын жоспарлау, student privacy ережесін құрастыру немесе Quizizz қолдану логикасын сұрай аласыз.",
    pitfalls:
      [
        "тақырыпты тым жалпы қою",
        "оқу мақсатын атамау",
        "қай формат керек екенін көрсетпеу",
      ],
    followUp:
      "Егер сұрақ өте кең болса, бот жауапты ең жақын тақырыпқа бейімдеп береді және келесі нақтылаушы сұрақтарды ұсынады.",
  },
  "digital-literacy": {
    keywords: [
      "digital literacy",
      "цифр",
      "дерек",
      "қауіпсіз",
      "privacy",
      "факт",
      "ақпарат",
      "медиа",
      "пароль",
      "фишинг",
      "этика",
      "ai",
    ],
    focus:
      "Digital Literacy бойынша негізгі назар ақпараттық қауіпсіздікке, student privacy-ге, дереккөзді тексеруге және цифрлық этикаға аударылады.",
    explanation:
      "Бұл тақырыпта оқытушы тек технологияны қолдануды емес, оны жауапкершілікпен қолдануды үйретеді. Яғни студент қай контентке сенуге болатынын, қандай платформада қандай мәліметпен бөлісуге болмайтынын, фишинг пен жалған ақпаратты қалай тану керегін және AI құралын пайдаланғанда қандай тексерулер міндетті екенін түсінуі керек. Егер мұғалім осы бөлікті жақсы түсіндірсе, студенттің цифрлық мінез-құлқы да тұрақтанады. Сондықтан жауаптарымда мен әрдайым қауіпсіздік ережесін, нақты classroom practice ұсынымын және жиі кездесетін қатені бірге беремін.",
    steps: [
      "дерекке кім қол жеткізетінін анықтау",
      "рөл бойынша шектелген жүйе таңдау",
      "автор, күн, дереккөз және контекст тексеру",
      "AI output-ты міндетті түрде қолмен қарау",
    ],
    example:
      "Мысалы, егер сіз student бағасын бөлісу жолын сұрасаңыз, бот ашық чаттан бас тартып, LMS немесе жеке қолжетімділікке негізделген шешім ұсынады.",
    pitfalls: ["ашық сілтеме тарату", "жеке мәліметті жария ортаға шығару", "AI мәтінін тексермей қолдану"],
    followUp:
      "Қаласаңыз, осы тақырыпта мен сізге ереже тізімі, сабаққа арналған түсіндіру мәтіні немесе шағын quiz те құрастырып бере аламын.",
  },
  "edtech-tools": {
    keywords: [
      "edtech",
      "quizizz",
      "forms",
      "padlet",
      "canva",
      "lms",
      "құрал",
      "платформа",
      "интерактив",
      "assessment",
      "prompt",
    ],
    focus:
      "EdTech Tools бөлімі құралдың өзін емес, оның сабақ мақсатына қаншалық сай таңдалғанын түсіндіруге бағытталады.",
    explanation:
      "Көп жағдайда мұғалімдер жаңа платформа тапса, соны бірден қолданғысы келеді. Бірақ дұрыс педагогикалық шешім керісінше болады: әуелі мақсат анықталады, содан кейін ғана құрал таңдалады. Сондықтан менің жауаптарымда қай кезде Quizizz тиімді, қай кезде Google Forms қарапайым әрі дұрыс, Padlet-ті collaborative жұмысқа қалай құрылымдау керек, Canva-ны визуалды түсіндіруге қалай қолдануға болады деген сұрақтарға нақты сценариймен жауап беріледі. Бұл бөлімдегі бот ұсыныстары құралды көбейтуге емес, оқуды жеңілдетуге көмектеседі.",
    steps: [
      "алдымен оқу мақсатын атау",
      "сол мақсатқа ең аз құрал таңдау",
      "студентке кіру нұсқауын қысқа беру",
      "жедел feedback және дерек алу мүмкіндігін тексеру",
    ],
    example:
      "Егер сіз сабақ соңында 5 минуттық қалыптастырушы бағалау сұрасаңыз, бот Quizizz немесе Forms-тың тиімді жағын салыстырып береді.",
    pitfalls: ["бір сабақта тым көп платформа ашу", "нұсқауды күрделендіру", "құралды мақсаттың орнына қою"],
    followUp:
      "Қажет болса, мен осы бөлім бойынша warm-up идеясы, mini-quiz, collaborative board құрылымы немесе prompt үлгісін де ұсынамын.",
  },
  "blended-learning": {
    keywords: [
      "blended",
      "hybrid",
      "flipped",
      "online",
      "offline",
      "station",
      "rotation",
      "synchronous",
      "asynchronous",
      "рубрик",
      "гибрид",
    ],
    focus:
      "Blended Learning тақырыбы онлайн мен офлайнды тең ұйымдастыру, hybrid classroom басқару және flipped lesson design логикасын ашуға көмектеседі.",
    explanation:
      "Бұл жерде ең маңызды сұрақ: қай әрекетті қай форматқа беру керек? Егер мұғалім онлайн мен офлайн бөлікті жай ғана екіге бөліп қойса, оқу әлсіреп кетеді. Ал егер олар бір learning path болып байланысса, blended format өте күшті жұмыс істейді. Сондықтан менің жауаптарымда pre-class пен in-class balance, remote student voice, communication flow, бағалау rubric-і және evidence-based feedback секілді мәселелер бірге қаралады. Бот теорияны ғана емес, сабақ үстіндегі нақты сценарийді де ұсынады.",
    steps: [
      "мақсатты синхронды және асинхронды бөлікке бөлу",
      "remote және in-class студентке тең рөл беру",
      "бір ортақ коммуникация арнасын сақтау",
      "бағалау evidence-ін алдын ала белгілеу",
    ],
    example:
      "Мысалы, flipped classroom сұрағында бот сабаққа дейінгі қысқа контент, 3 минуттық readiness-check және сыныптағы практика құрылымын ұсынады.",
    pitfalls: ["онлайн топты пассив күйде қалдыру", "тым ұзын pre-class материал беру", "рубрикасыз бағалау"],
    followUp:
      "Егер қаласаңыз, осы бөлім бойынша lesson plan, hybrid flow немесе rubric үлгісін қадамдап құрып беремін.",
  },
};

const chatbotIntentCatalog = {
  explain: {
    label: "ұғымды түсіндіру",
    keywords: ["түсіндір", "explain", "анықтама", "деген не", "мәні", "не үшін"],
    steps: [
      "алдымен негізгі ұғымды бір сөйлеммен ашу",
      "содан кейін оны classroom practice-пен байланыстыру",
      "пайдасы мен тәуекелін қатар көрсету",
      "оқушыға түсінікті шағын мысал беру",
    ],
    offers: ["student-friendly explanation", "қарапайым аналогия", "2 минуттық teacher script"],
  },
  plan: {
    label: "жоспар не құрылым құру",
    keywords: ["жоспар", "plan", "қадам", "құрылым", "бастау", "структура", "flow"],
    steps: [
      "мақсатты бір нақты нәтижемен белгілеу",
      "кіріспе мен негізгі әрекетті бөлу",
      "feedback алатын сәтті алдын ала белгілеу",
      "сабақ соңына қысқа reflection қосу",
    ],
    offers: ["10 минуттық plan", "40 минуттық lesson flow", "үй тапсырмасымен толық нұсқа"],
  },
  compare: {
    label: "екі нұсқаны салыстыру",
    keywords: ["салыстыр", "айырмашылық", "қай кезде", "vs", "қайсысы", "немесе"],
    steps: [
      "алдымен таңдау өлшемдерін белгілеу",
      "әр нұсқаны оқу мақсатына қатысты қарау",
      "уақыт пен cognitive load айырмасын есепке алу",
      "соңында бір қысқа таңдау ережесін шығару",
    ],
    offers: ["қысқа comparison", "таңдау чек-парағы", "артықшылық-кемшілік тізімі"],
  },
  troubleshoot: {
    label: "мәселені шешу",
    keywords: ["қате", "мәселе", "не істеу", "болмай", "істемей", "қиын", "error", "шатастым"],
    steps: [
      "симптомды нақты атау",
      "ықтимал себепті оқшаулау",
      "ең шағын түзету қадамын тексеру",
      "қайта қайталанбауы үшін ереже бекіту",
    ],
    offers: ["error fix plan", "тексеру чек-листі", "қауіпсіз балама шешім"],
  },
  support: {
    label: "психологиялық және ситуациялық қолдау",
    keywords: [
      "қолдау",
      "тыныштандыр",
      "уайым",
      "қорқ",
      "сенімсіз",
      "ұял",
      "стресс",
      "күйзел",
      "мотивация",
      "психология",
      "жанжал",
      "агресс",
      "ренж",
      "эмоция",
      "пассив",
    ],
    steps: [
      "алдымен адамның күйін мойындау",
      "қысымды азайтатын қысқа жауап беру",
      "бір шағын next step ұсыну",
      "қолдайтын фраза не teacher script қосу",
    ],
    offers: ["қолдау репликасы", "teacher response script", "ситуациялық қолдау жоспары"],
  },
  assessment: {
    label: "бағалау тәсілін құру",
    keywords: ["бағалау", "assessment", "feedback", "тексеру", "check", "monitoring"],
    steps: [
      "не дәлел жиналатынын анықтау",
      "қысқа критерий не indicator құру",
      "жедел feedback форматын белгілеу",
      "келесі қадамды student-ке түсінікті етіп жазу",
    ],
    offers: ["formative check", "feedback sentence bank", "exit ticket үлгісі"],
  },
  prompt: {
    label: "prompt құрастыру",
    keywords: ["prompt", "промпт", "сұраныс", "ai prompt"],
    steps: [
      "рөлді анық жазу",
      "мақсат пен audience-ті көрсету",
      "шығыс форматын шектеу",
      "тексеру талабын соңына қосу",
    ],
    offers: ["дайын prompt", "prompt template", "prompt improve нұсқасы"],
  },
  rubric: {
    label: "рубрика құру",
    keywords: ["rubric", "рубрика", "критерий", "criteria"],
    steps: [
      "3-4 өлшемнен аспау",
      "әр өлшемге байқалатын әрекет жазу",
      "деңгейлер арасын нақты ажырату",
      "student-ке түсінікті тіл қолдану",
    ],
    offers: ["4 критерийлік rubric", "жеңілдетілген rubric", "self-assessment нұсқасы"],
  },
  scenario: {
    label: "сабақ жағдаятын құру",
    keywords: ["scenario", "жағдаят", "ситуация", "case", "мысал сабақ"],
    steps: [
      "контексті екі сөйлеммен беру",
      "негізгі шешім нүктесін көрсету",
      "екі ықтимал әрекетті қарсы қою",
      "debrief сұрағын қосу",
    ],
    offers: ["classroom scenario", "role-play", "discussion case"],
  },
  quiz: {
    label: "тест не mini-quiz құру",
    keywords: ["quiz", "тест", "мини-quiz", "5 сұрақ", "сұрақ құрастыр"],
    steps: [
      "бір learning goal таңдау",
      "факт және reasoning сұрағын араластыру",
      "дұрыс жауапқа қысқа feedback жазу",
      "қателескенде неге екенін түсіндіру",
    ],
    offers: ["5 сұрақтық quiz", "true/false set", "error-spotting сұрақтары"],
  },
};

const chatbotAudienceCatalog = [
  {
    id: "teacher",
    label: "мұғалімге ыңғайлы тілде",
    keywords: ["мұғалім", "оқытушы", "teacher", "сабақ", "lesson"],
    note: "шешімді сабақ құрылымына бейімдеймін",
  },
  {
    id: "student",
    label: "student-friendly тілде",
    keywords: ["студент", "оқушы", "student", "сынып", "балалар"],
    note: "тілді қарапайымдатып, түсіндіруді жұмсартамын",
  },
  {
    id: "admin",
    label: "ұйымдастыру және саясат фокусымен",
    keywords: ["әкімші", "admin", "координатор", "ереже", "policy", "процесс"],
    note: "процеске, ережеге және қауіпсіздікке көбірек назар аударамын",
  },
];

const chatbotMoodCatalog = [
  {
    id: "supportive",
    keywords: ["көмек", "түсінбедім", "шатастым", "қиын", "білмеймін", "уайым", "қорқамын"],
    note: "Жауапты тыныш, қолдайтын және қысымды азайтатын тілде беремін.",
  },
  {
    id: "urgent",
    keywords: ["тез", "жедел", "срочно", "қазір", "қысқа", "қысқаша", "шұғыл"],
    note: "Алдымен ең қысқа және дереу қолданылатын шешімді алға шығарамын.",
  },
  {
    id: "reflective",
    keywords: ["неге", "why", "мәні", "қаншалық", "deep", "терең"],
    note: "Жауапта себеп-салдар мен педагогикалық логиканы көбірек ашамын.",
  },
];

const chatbotSituationCatalog = [
  {
    id: "anxiety",
    keywords: ["уайым", "қобалж", "қорқ", "үрей", "мазасыз", "сенімсіз", "panic", "паника"],
    frame: "адам мазасызданып не сенімсізденіп тұрған сияқты",
    need: "Мұндай кезде алдымен қысымды азайтып, қауіпсіз және шағын келесі қадам ұсыну маңызды.",
    steps: [
      "сезімді жоққа шығармай, қысқа мойындау",
      "тапсырманы не әрекетті кішірейту",
      "таңдау беріп, бақылау сезімін қайтару",
      "дауыс ырғағын тыныш және нақты ұстау",
    ],
    teacherLine: "Қазір бәрін бірден мінсіз істеудің қажеті жоқ, кішкентай қадамнан бастайық.",
    example: "Мысалы, жауаптан қорқып тұрған студентке бірден тақтаға шығармай, алдымен жұппен ойлану не anonymous poll ұсынуға болады.",
    pitfalls: ["сезімді жоққа шығару", "асықтыру", "қателесуге орын бермеу"],
    offers: ["қолдайтын teacher script", "қысымды азайтатын response bank", "anxiety-friendly activity"],
  },
  {
    id: "shame",
    keywords: ["ұял", "ыңғайсыз", "қате жібер", "күліп", "масқара", "сөйлемей қал", "намыстан"],
    frame: "адам қателіктен кейін қысылып немесе ұялып қалғанға ұқсайды",
    need: "Мұнда қателікті қауіп емес, learning point ретінде қайта жақтау маңызды.",
    steps: [
      "қателікті қалыпты оқу бөлігі ретінде атау",
      "адамды емес, әрекетті ғана талқылау",
      "қайта көруге болатын жеңіл нұсқа ұсыну",
      "құрдастар алдында shame-ды күшейтпеу",
    ],
    teacherLine: "Бұл қате емес, ойлануға жақсы белгі. Қай жерін бірге түзетсек болады?",
    example: "Мысалы, оқушы қате жауап беріп үнсіз қалса, ашық түзетудің орнына 'тағы бір дәлел іздеп көрейік' деген жұмсақ бұрылыс жақсы жұмыс істейді.",
    pitfalls: ["көпшілік алдында ұялту", "сарказм", "адамның өзіне баға беру"],
    offers: ["қате жағдайға teacher response", "қолдайтын кері байланыс сөйлемдері", "recovery script"],
  },
  {
    id: "motivation",
    keywords: ["мотивация", "ынта жоқ", "қызықпай", "селқос", "пассив", "үндемей", "қатыспай", "жалқау"],
    frame: "топта не адамда engagement төмендеп тұрғанға ұқсайды",
    need: "Бұл кезде қысымнан гөрі мағына, шағын жеңіс және қатысуға жеңіл кіру нүктесі керек.",
    steps: [
      "әрекетті мағынамен байланыстыру",
      "кіруді оңайлататын micro-task беру",
      "дауыстап емес, low-risk қатысу форматын ұсыну",
      "бір шағын progress-ті бірден байқау",
    ],
    teacherLine: "Алдымен өте шағын қадам жасайық: бір ой, бір белгі, бір мысал жеткілікті.",
    example: "Мысалы, үндемейтін топқа ұзын сұрақтың орнына reaction card, quick vote немесе one-sentence response беру тиімді.",
    pitfalls: ["ұзақ морализаторлық сөйлеу", "бәрін бірдей белсенді етуге қысым жасау", "тек қатты сөйлейтіндерді мадақтау"],
    offers: ["engagement script", "low-pressure warm-up", "пассив топқа арналған activity"],
  },
  {
    id: "conflict",
    keywords: ["жанжал", "дау", "агресс", "ашулы", "ренж", "қарсы", "ұрысып", "тәртіп"],
    frame: "ситуацияда эмоциялық шиеленіс не қақтығыс бар сияқты",
    need: "Алдымен escalation-ды тоқтатып, tone-ды бәсеңдетіп, шекараны тыныш бекіту маңызды.",
    steps: [
      "алдымен қауіпсіздік пен тыныш tone сақтау",
      "адамды емес, нақты әрекетті атау",
      "қысқа pause не reset ұсыну",
      "кейін жеке сөйлесуге көшу",
    ],
    teacherLine: "Қазір дауды ұлғайтпайық, алдымен тоқтап, не болғанын тыныш анықтап алайық.",
    example: "Мысалы, hybrid сабақта чатта реніш шықса, көпшілік алдында таластырмай, ережені қысқа еске салып, кейін жеке follow-up жасаған дұрыс.",
    pitfalls: ["көпшілік алдында қысыммен сынау", "эмоцияға эмоциямен жауап беру", "бәрін бірден шешуге тырысу"],
    offers: ["de-escalation script", "қақтығысқа жауап жоспары", "boundary-setting phrases"],
  },
  {
    id: "overload",
    keywords: ["шарша", "күйзел", "стресс", "burnout", "жүктеме", "басы жетпей", "too much", "шамадан тыс"],
    frame: "адам шамадан тыс жүктеліп, шаршап тұрған сияқты",
    need: "Бұл жағдайда ақпаратты қысқарту, басымдықты бөлу және cognitively light next step беру жақсырақ жұмыс істейді.",
    steps: [
      "ең маңызды бір міндетті бөлу",
      "қалғанын кейінге қалдыруға рұқсат беру",
      "ақпарат пен нұсқауды қысқарту",
      "бір қысқа демалыс не pause нүктесін енгізу",
    ],
    teacherLine: "Қазір бәрін қатар шешпейміз, ең маңызды бір қадамды ғана таңдап алайық.",
    example: "Мысалы, бірнеше платформа мен ұзын нұсқау шаршатқанда, бір құралға түсіп, 2 қадамдық clear instruction беру әлдеқайда тиімді.",
    pitfalls: ["тағы да көп тапсырма қосу", "ұзын түсіндіру", "prioritization жасамау"],
    offers: ["қысқарту жоспары", "overload-friendly lesson flow", "2 қадамдық support script"],
  },
];

const chatbotResponseBank = {
  openers: [
    "Сұрағыңыздың өзегін ұқтым.",
    "Мұнда сізге жай анықтама емес, іске жарайтын жауап керек болып тұр.",
    "Бұл жақсы сұрақ, себебі оның артында нақты педагогикалық шешім тұр.",
    "Сұрақтың бағыты анық көрініп тұр, енді оны қолданбалы жауапқа айналдырайық.",
    "Мұндай сұрақта ең маңыздысы дұрыс фокусты жоғалтпау.",
  ],
  supportiveOpeners: [
    "Мұнда шатасу қалыпты, бірге жеңілдетіп алайық.",
    "Бұл жерде қиналу түсінікті, сондықтан жауабымды қарапайым құрылыммен беремін.",
    "Уайымдамай-ақ қояйық, мәселені бөлшектеп алсақ, шешімі тез табылады.",
  ],
  urgentOpeners: [
    "Тікелей іске кірісетін нұсқаны бірден беремін.",
    "Қысқа да нысанаға дәл жауапқа көшейін.",
    "Алдымен тез қолданылатын шешімді шығарып алайық.",
  ],
  recognitionFrames: [
    "Сұрағыңыз контекстке қарағанда",
    "Мазмұнына сүйенсек, бұл",
    "Сөз таңдауыңызға қарағанда, бұл",
    "Контекст бойынша бұл",
  ],
  stepLeadIns: [
    "Жауапты практикаға айналдыру үшін мына ретті ұстаныңыз:",
    "Егер мұны бірден іске асырғыңыз келсе, қысқа алгоритм былай жүреді:",
    "Сабақта қолдануға ыңғайлы реттілік мынадай:",
  ],
  exampleLeadIns: [
    "Қарапайым classroom example ретінде",
    "Практикада бұл көбіне былай көрінеді:",
    "Ең түсінікті мысал мынаған ұқсайды:",
  ],
  cautionLeadIns: [
    "Ал мына қателер жиі кездеседі:",
    "Әсіресе төмендегі тәуекелдерді ескеріңіз:",
    "Көбіне міне осы жерден қате кетеді:",
  ],
  closeLeadIns: [
    "Қаласаңыз, келесі қадамда",
    "Осыны жалғастырсақ, мен сізге әрі қарай",
    "Егер ыңғайлы болса, келесі хабарламада",
  ],
};

const chatbotQuestionGeneratorConfig = {
  topicPhrases: [
    { topicId: "digital-literacy", variants: ["Digital Literacy бойынша", "цифрлық сауаттылық тақырыбында", "student privacy бағыты бойынша"] },
    { topicId: "edtech-tools", variants: ["EdTech Tools бойынша", "цифрлық құралдар тақырыбында", "интерактив платформалар бойынша"] },
    { topicId: "blended-learning", variants: ["Blended Learning бойынша", "hybrid classroom тақырыбында", "аралас оқу форматы бойынша"] },
  ],
  goalPhrases: [
    { intentId: "plan", text: "қысқа сабақ жоспарын қалай құруға болады" },
    { intentId: "explain", text: "осыны student-friendly тілде қалай түсіндіремін" },
    { intentId: "compare", text: "екі тәсілдің қайсысын қашан таңдаған дұрыс" },
    { intentId: "assessment", text: "қалыптастырушы бағалауды қалай ұйымдастырамын" },
    { intentId: "support", text: "уайымдап тұрған студентке қалай жауап беремін" },
    { intentId: "prompt", text: "AI-ға дұрыс prompt қалай жазылады" },
    { intentId: "rubric", text: "бағалау рубрикасын қалай жасаймын" },
    { intentId: "scenario", text: "classroom scenario-ны қалай құрастырамын" },
    { intentId: "quiz", text: "5 сұрақтық mini-quiz қалай дайындаймын" },
    { intentId: "troubleshoot", text: "қиындық шықса не істеу керек" },
    { intentId: "plan", text: "10 минуттық белсенділік қалай жоспарланады" },
    { intentId: "support", text: "мотивациясы төмен топты қысымсыз қалай белсендіремін" },
  ],
  audiencePhrases: [
    "жаңа бастаған мұғалім үшін",
    "тәжірибелі мұғалім үшін",
    "7-сыныпқа арнап",
    "ЖОО тобына бейімдеп",
    "аралас деңгейлі топ үшін",
    "student voice әлсіз топқа арнап",
  ],
  constraintPhrases: [
    "5 минут ішінде",
    "бір сабақ аясында",
    "онлайн форматта",
    "офлайн форматта",
    "hybrid форматта",
    "үй тапсырмасымен байланыстырып",
    "қысқа және түсінікті етіп",
    "қадамдап түсіндіріп",
    "ата-анаға да түсінікті тілде",
  ],
};

function buildChatbotExampleQuestionBank() {
  const questions = [];
  const seen = new Set();

  chatbotQuestionGeneratorConfig.topicPhrases.forEach((topicEntry, topicIndex) => {
    chatbotQuestionGeneratorConfig.goalPhrases.forEach((goalEntry, goalIndex) => {
      chatbotQuestionGeneratorConfig.audiencePhrases.forEach((audiencePhrase, audienceIndex) => {
        chatbotQuestionGeneratorConfig.constraintPhrases.forEach((constraintPhrase, constraintIndex) => {
          const topicPhrase =
            topicEntry.variants[(goalIndex + audienceIndex + constraintIndex) % topicEntry.variants.length];
          const text = `${topicPhrase} ${audiencePhrase} ${constraintPhrase} ${goalEntry.text}?`
            .replace(/\s+/g, " ")
            .trim();

          if (!seen.has(text)) {
            seen.add(text);
            questions.push({
              text,
              topicId: topicEntry.topicId,
              intentId: goalEntry.intentId,
              weight: 1 + ((topicIndex + goalIndex + audienceIndex + constraintIndex) % 3),
            });
          }
        });
      });
    });
  });

  return questions;
}

const chatbotExampleQuestionBank = buildChatbotExampleQuestionBank();

const seedData = {
  users: [
    {
      id: "u-admin",
      name: "Admin Instructor",
      username: "admin",
      password: "admin",
      role: "admin",
      access: "active",
      courseIds: courseCatalog.map((course) => course.id),
      progress: {
        "digital-literacy": 92,
        "edtech-tools": 88,
        "blended-learning": 84,
      },
      lastActive: "2026-04-20T08:45:00.000Z",
      score: 95,
    },
    {
      id: "u-student-1",
      name: "Aruzhan Tulegen",
      username: "student1",
      password: "1234",
      role: "participant",
      access: "active",
      courseIds: ["digital-literacy", "edtech-tools", "blended-learning"],
      progress: {
        "digital-literacy": 72,
        "edtech-tools": 61,
        "blended-learning": 54,
      },
      lastActive: "2026-04-20T06:15:00.000Z",
      score: 84,
    },
    {
      id: "u-student-2",
      name: "Dastan Mukhan",
      username: "student2",
      password: "1234",
      role: "participant",
      access: "limited",
      courseIds: ["digital-literacy", "blended-learning"],
      progress: {
        "digital-literacy": 65,
        "edtech-tools": 0,
        "blended-learning": 49,
      },
      lastActive: "2026-04-19T15:20:00.000Z",
      score: 76,
    },
    {
      id: "u-student-3",
      name: "Madina Baizhan",
      username: "student3",
      password: "1234",
      role: "participant",
      access: "active",
      courseIds: ["edtech-tools", "blended-learning"],
      progress: {
        "digital-literacy": 0,
        "edtech-tools": 81,
        "blended-learning": 78,
      },
      lastActive: "2026-04-18T11:05:00.000Z",
      score: 88,
    },
  ],
  customResources: [],
};

const gestureController = {
  stream: null,
  video: null,
  canvas: null,
  context: null,
  previousFrame: null,
  frameHistory: [],
  previousMotionCenterX: null,
  directionScore: 0,
  sideBiasScore: 0,
  motionConfidence: 0,
  armedChoice: null,
  armedStreak: 0,
  previewChoice: null,
  frameId: 0,
  lastDetectionAt: 0,
  warmupUntil: 0,
};

function resetGestureTracking() {
  gestureController.previousFrame = null;
  gestureController.frameHistory = [];
  gestureController.previousMotionCenterX = null;
  gestureController.directionScore = 0;
  gestureController.sideBiasScore = 0;
  gestureController.motionConfidence = 0;
  gestureController.armedChoice = null;
  gestureController.armedStreak = 0;
  gestureController.previewChoice = null;
}

function getGestureStatusText() {
  return appState.gestureError || appState.gestureStatus || (appState.gestureCameraActive ? t("gestureWaiting") : t("cameraOffState"));
}

function updateGesturePreview(choice = null) {
  if (gestureController.previewChoice === choice) {
    return;
  }

  gestureController.previewChoice = choice;

  document.querySelectorAll("[data-gesture-answer]").forEach((button) => {
    button.classList.toggle("is-armed", choice !== null && button.dataset.gestureAnswer === String(choice));
  });

  if (isCurrentGestureAnswered()) {
    return;
  }

  const statusLine = document.querySelector(".gesture-status-line");
  if (!statusLine || appState.gestureError) {
    return;
  }

  statusLine.textContent =
    choice === true ? t("gesturePreviewRight") : choice === false ? t("gesturePreviewLeft") : getGestureStatusText();
}

function t(key, variables = {}) {
  let text = UI_TEXT[key] || key;
  Object.entries(variables).forEach(([name, value]) => {
    text = text.replaceAll(`{${name}}`, String(value));
  });
  return text;
}

function cloneSeedData() {
  return JSON.parse(JSON.stringify(seedData));
}

function ensureSeedData() {
  const initial = cloneSeedData();
  localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(initial));
  localStorage.setItem(STORAGE_KEYS.version, APP_VERSION);
  return initial;
}

function getData() {
  if (localStorage.getItem(STORAGE_KEYS.version) !== APP_VERSION) {
    return ensureSeedData();
  }

  const raw = localStorage.getItem(STORAGE_KEYS.data);
  if (!raw) {
    return ensureSeedData();
  }

  try {
    return JSON.parse(raw);
  } catch (error) {
    return ensureSeedData();
  }
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEYS.data, JSON.stringify(data));
  localStorage.setItem(STORAGE_KEYS.version, APP_VERSION);
}

function getCurrentUserId() {
  return localStorage.getItem(STORAGE_KEYS.sessionUser);
}

function setCurrentUserId(userId) {
  if (userId) {
    localStorage.setItem(STORAGE_KEYS.sessionUser, userId);
    return;
  }
  localStorage.removeItem(STORAGE_KEYS.sessionUser);
}

function getCurrentUser(data) {
  const currentUserId = getCurrentUserId();
  return data.users.find((user) => user.id === currentUserId) || null;
}

function normalizeUsername(username) {
  return String(username || "")
    .trim()
    .toLowerCase();
}

function createProgressRecord(initialValues = {}) {
  return {
    ...Object.fromEntries(courseCatalog.map((course) => [course.id, 0])),
    ...initialValues,
  };
}

function buildParticipantUser({ name, username, password, courseIds, progress = {}, score = 0, access = "active" }) {
  return {
    id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: String(name || "").trim(),
    username: normalizeUsername(username),
    password: String(password || "").trim(),
    role: "participant",
    access,
    courseIds,
    progress: createProgressRecord(progress),
    lastActive: new Date().toISOString(),
    score,
  };
}

function getCourse(courseId) {
  return courseCatalog.find((course) => course.id === courseId) || courseCatalog[0];
}

function getCoursesForUser(user) {
  const courseIds = user.role === "admin" ? courseCatalog.map((course) => course.id) : user.courseIds;
  return courseCatalog.filter((course) => courseIds.includes(course.id));
}

function getSelectedCourseForUser(user) {
  const availableCourses = getCoursesForUser(user);
  return availableCourses.find((course) => course.id === appState.selectedCourseId) || availableCourses[0];
}

function getPracticeCourse(user) {
  const availableCourses = getCoursesForUser(user);
  return availableCourses.find((course) => course.id === appState.selectedPracticeCourseId) || availableCourses[0];
}

function getSelectedLessonIndex(course) {
  const storedIndex = appState.selectedLessonIndexByCourse[course.id];
  if (Number.isInteger(storedIndex) && storedIndex >= 0 && storedIndex < course.lectures.length) {
    return storedIndex;
  }
  const currentIndex = course.lectures.findIndex((lecture) => lecture.status === "now");
  return currentIndex >= 0 ? currentIndex : 0;
}

function getSelectedQuestionIndex(courseId) {
  const questions = practiceCatalog[courseId] || [];
  const storedIndex = appState.selectedQuestionIndexByCourse[courseId] || 0;
  return Math.max(0, Math.min(storedIndex, questions.length - 1));
}

function getAnswerKey(courseId, questionIndex) {
  return `${courseId}:${questionIndex}`;
}

function getQuizSummary(courseIds) {
  let total = 0;
  let answered = 0;
  let correct = 0;

  courseIds.forEach((courseId) => {
    const questions = practiceCatalog[courseId] || [];
    questions.forEach((question, index) => {
      total += 1;
      const answerKey = getAnswerKey(courseId, index);
      if (Object.prototype.hasOwnProperty.call(appState.quizAnswers, answerKey)) {
        answered += 1;
        if (appState.quizAnswers[answerKey] === question.correctIndex) {
          correct += 1;
        }
      }
    });
  });

  return {
    total,
    answered,
    correct,
    accuracy: answered ? Math.round((correct / answered) * 100) : 0,
    points: correct * 10,
  };
}

function getGestureSummary() {
  const answered = gestureCatalog.filter((item) =>
    Object.prototype.hasOwnProperty.call(appState.gestureAnswers, item.id)
  );
  const correct = answered.filter((item) => appState.gestureAnswers[item.id] === item.correctValue).length;

  return {
    total: gestureCatalog.length,
    answered: answered.length,
    correct,
    accuracy: answered.length ? Math.round((correct / answered.length) * 100) : 0,
  };
}

function ensureChatbotMessages() {
  if (appState.chatbotMessages.length) {
    return;
  }

  appState.chatbotMessages = [
    {
      role: "assistant",
      text: [
        `${t("chatbotWelcomeTitle")} Мен сұрағыңызды тек тақырып бойынша емес, ниетіңіз бойынша да талдауға тырысамын: сізге түсіндіру керек пе, қысқа жоспар керек пе, салыстыру керек пе, әлде қате жағдайдан шығу жолы керек пе — соған қарай жауап форматын өзгертемін.`,
        "Менің жауабым әр жолы бірдей болмауы үшін ішкі түрде 500-ден аса мысал сұрақтар банкі, бірнеше жауап стилі және контексті оқитын қарапайым ережелер қолданылады. Сол себепті бір сұраққа кейде қадамдық жоспар, кейде student-friendly explanation, кейде rubric, prompt, mini-quiz немесе classroom scenario түрінде жауап бере аламын.",
        "Енді мен адамға қатысты ситуацияны да көбірек ескеремін: егер студент уайымдап тұрса, қате үшін ұялып қалса, мотивациясы түссе, топ пассив болса немесе шиеленіс туындаса, жауапты психологиялық қауіпсіздік тұрғысынан жұмсартып беремін.",
        "Сіз қысқа да жаза аласыз, толық та жаза аласыз. Мысалы: «5 минуттық warm-up бер», «student privacy-ді қарапайым тілде түсіндір», «Quizizz бен Forms-ты салыстыр», «hybrid сабаққа rubric керек», «AI мәтінін тексеру алгоритмін бер». Мен жауапты соған бейімдеймін.",
      ].join("\n\n"),
    },
  ];
}

function getLastChatbotUserQuestion() {
  for (let index = appState.chatbotMessages.length - 1; index >= 0; index -= 1) {
    if (appState.chatbotMessages[index].role === "user") {
      return appState.chatbotMessages[index].text;
    }
  }

  return "";
}

function detectChatbotTopic(question) {
  const normalized = question.toLowerCase();
  let bestTopicId = "general";
  let bestScore = 0;

  Object.entries(chatbotKnowledgeBase).forEach(([topicId, topic]) => {
    if (topicId === "general") {
      return;
    }

    const score = topic.keywords.reduce((sum, keyword) => {
      return sum + (normalized.includes(keyword) ? 1 : 0);
    }, 0);

    if (score > bestScore) {
      bestScore = score;
      bestTopicId = topicId;
    }
  });

  return bestScore > 0 ? bestTopicId : "general";
}

function getTopicLabel(topicId) {
  if (topicId === "general") {
    return "Жалпы оқу бағыты";
  }
  return getCourse(topicId).title;
}

function normalizeChatbotText(text) {
  return String(text || "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

function tokenizeChatbotText(text) {
  return normalizeChatbotText(text)
    .split(/[^a-z0-9а-яәіңғүұқөһ]+/i)
    .filter((token) => token.length > 2);
}

function hashChatbotSeed(value) {
  let hash = 0;
  for (let index = 0; index < value.length; index += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(index);
    hash |= 0;
  }
  return Math.abs(hash);
}

function pickChatbotVariant(items, seed, offset = 0) {
  if (!items.length) {
    return "";
  }
  return items[(hashChatbotSeed(`${seed}:${offset}`) + offset) % items.length];
}

function scoreChatbotKeywordSet(normalized, keywords) {
  return keywords.reduce((score, keyword) => {
    if (!keyword) {
      return score;
    }
    return score + (normalized.includes(keyword) ? (keyword.includes(" ") ? 3 : 2) : 0);
  }, 0);
}

function detectChatbotIntent(question) {
  const normalized = normalizeChatbotText(question);
  let bestIntentId = "explain";
  let bestScore = 0;

  Object.entries(chatbotIntentCatalog).forEach(([intentId, intent]) => {
    const score = scoreChatbotKeywordSet(normalized, intent.keywords);
    if (score > bestScore) {
      bestScore = score;
      bestIntentId = intentId;
    }
  });

  if (!bestScore && normalized.includes("қалай")) {
    return "plan";
  }

  return bestIntentId;
}

function detectChatbotAudience(question) {
  const normalized = normalizeChatbotText(question);
  let bestAudienceId = "teacher";
  let bestScore = 0;

  chatbotAudienceCatalog.forEach((audience) => {
    const score = scoreChatbotKeywordSet(normalized, audience.keywords);
    if (score > bestScore) {
      bestScore = score;
      bestAudienceId = audience.id;
    }
  });

  return bestAudienceId;
}

function detectChatbotMood(question) {
  const normalized = normalizeChatbotText(question);
  let bestMoodId = "default";
  let bestScore = 0;

  chatbotMoodCatalog.forEach((mood) => {
    const score = scoreChatbotKeywordSet(normalized, mood.keywords);
    if (score > bestScore) {
      bestScore = score;
      bestMoodId = mood.id;
    }
  });

  return bestMoodId;
}

function getChatbotAudienceProfile(audienceId) {
  return chatbotAudienceCatalog.find((entry) => entry.id === audienceId) || chatbotAudienceCatalog[0];
}

function getChatbotMoodProfile(moodId) {
  return chatbotMoodCatalog.find((entry) => entry.id === moodId) || null;
}

function detectChatbotSituation(question) {
  const normalized = normalizeChatbotText(question);
  let bestSituationId = null;
  let bestScore = 0;

  chatbotSituationCatalog.forEach((situation) => {
    const score = scoreChatbotKeywordSet(normalized, situation.keywords);
    if (score > bestScore) {
      bestScore = score;
      bestSituationId = situation.id;
    }
  });

  return bestScore > 0 ? bestSituationId : null;
}

function getChatbotSituationProfile(situationId) {
  return chatbotSituationCatalog.find((entry) => entry.id === situationId) || null;
}

function extractChatbotConstraints(question) {
  const normalized = normalizeChatbotText(question);
  const timeMatch = normalized.match(/(\d+)\s*(мин|минут|min)/);
  const gradeMatch = normalized.match(/(\d+)\s*[- ]?(сынып|класс)/);

  return {
    wantsShort: ["қысқа", "қысқаша", "brief", "тез"].some((keyword) => normalized.includes(keyword)),
    wantsSteps: ["қадам", "step", "алгоритм", "ретімен"].some((keyword) => normalized.includes(keyword)),
    wantsExample: ["мысал", "example", "үлгі"].some((keyword) => normalized.includes(keyword)),
    timeHint: timeMatch ? `${timeMatch[1]} минут` : "",
    gradeHint: gradeMatch ? `${gradeMatch[1]}-сынып` : "",
  };
}

function findSimilarChatbotExamples(question, topicId, intentId, limit = 3) {
  const tokens = new Set(tokenizeChatbotText(question));

  return chatbotExampleQuestionBank
    .map((entry) => {
      let score = 0;
      tokenizeChatbotText(entry.text).forEach((token) => {
        if (tokens.has(token)) {
          score += 1;
        }
      });
      if (entry.topicId === topicId) {
        score += 3;
      }
      if (entry.intentId === intentId) {
        score += 2;
      }
      score += entry.weight || 0;
      return { ...entry, score };
    })
    .filter((entry) => entry.score > 3)
    .sort((left, right) => right.score - left.score)
    .slice(0, limit);
}

function getChatbotPromptSuggestions(limit = 8) {
  const recentQuestion = getLastChatbotUserQuestion();
  const promptPool = [];

  if (recentQuestion) {
    const topicId = detectChatbotTopic(recentQuestion);
    const intentId = detectChatbotIntent(recentQuestion);
    findSimilarChatbotExamples(recentQuestion, topicId, intentId, limit).forEach((entry) => {
      promptPool.push(entry.text);
    });
  }

  chatbotPromptTemplates.forEach((prompt) => {
    promptPool.push(prompt);
  });

  chatbotExampleQuestions.forEach((prompt) => {
    promptPool.push(prompt);
  });

  const seen = new Set();
  return promptPool
    .filter((prompt) => {
      const normalized = normalizeChatbotText(prompt);
      if (!normalized || seen.has(normalized)) {
        return false;
      }
      seen.add(normalized);
      return true;
    })
    .slice(0, limit);
}

function mergeChatbotSteps(primarySteps, secondarySteps, limit) {
  const merged = [...primarySteps, ...secondarySteps];
  const unique = [];

  merged.forEach((step) => {
    if (step && !unique.includes(step)) {
      unique.push(step);
    }
  });

  return unique.slice(0, limit);
}

function buildChatbotCoreParagraph(context, knowledge, seed) {
  const intentId = context.intentId;
  const topicLead = knowledge.focus;
  const situationProfile = context.situationProfile;

  if (intentId === "compare") {
    return [
      "Мұнда таңдауды құрал не формат атауына қарап емес, шешетін оқу міндетіне қарап жасау маңызды.",
      topicLead,
      "Егер сізге жылдам feedback пен белсенділік керек болса, бір шешім басым болады; ал егер құрылымды жауап пен кейін қаралатын дәлел керек болса, басқа шешім тиімдірек шығады.",
    ].join(" ");
  }

  if (intentId === "plan") {
    const timeNote = context.constraints.timeHint
      ? `Жоспарды ${context.constraints.timeHint} шеңберіне сыйдыру маңызды.`
      : "Жоспарды кезең-кезеңмен бөлсеңіз, іске асыру әлдеқайда жеңіл болады.";
    return [topicLead, knowledge.explanation, timeNote].join(" ");
  }

  if (intentId === "prompt") {
    return [
      "Жақсы prompt әдетте төрт бөліктен тұрады: рөл, мақсат, шектеу және шығатын нәтиже форматы.",
      topicLead,
      "Сұрау тым жалпы болса, AI жауабы да жалпы болады; ал контекст пен тексеру шарты нақты болса, нәтиже сапасы өседі.",
    ].join(" ");
  }

  if (intentId === "rubric") {
    return [
      "Жеңіл rubric көбіне 3-4 өлшемнен тұрады және әр өлшем observable behavior-мен жазылады.",
      topicLead,
      "Рубрика student-ке не күтілетінін алдын ала ашық көрсетсе, бағалау да тыныш әрі әділ өтеді.",
    ].join(" ");
  }

  if (intentId === "scenario") {
    return [
      "Жағдаят пайдалы болуы үшін онда контекст, таңдау нүктесі және қысқа талқылау сұрағы болуы керек.",
      topicLead,
      "Сонда student тек дұрыс жауапты жаттамай, неге сол шешім дұрыс екенін түсінеді.",
    ].join(" ");
  }

  if (intentId === "quiz") {
    return [
      "Mini-quiz сапалы шығуы үшін факт сұрағы, reasoning сұрағы және қателікті тану сұрағы араласқаны дұрыс.",
      topicLead,
      "Әр сұрақтан кейін қысқа feedback берілсе, quiz жай тексеру емес, оқыту құралына айналады.",
    ].join(" ");
  }

  if (intentId === "assessment") {
    return [
      "Бағалау тек балл қою емес, student келесіде не түзетуі керек екенін көрсететін сигнал болуы тиіс.",
      topicLead,
      "Сондықтан evidence, қысқа критерий және бір нақты feedback сөйлемі бірге жүргені тиімді.",
    ].join(" ");
  }

  if (intentId === "troubleshoot") {
    return [
      "Мәселе шыққанда бірден үлкен өзгеріс жасамай, алдымен симптомды, кейін ықтимал себепті бөлу тиімді.",
      knowledge.explanation,
      "Осындай тәсіл қате қай жерде тұрғанын тез табуға көмектеседі және артық стресс азаяды.",
    ].join(" ");
  }

  if (intentId === "support") {
    return [
      "Мұнда тек мазмұнды түсіндіру жеткіліксіз, алдымен адамның эмоциялық күйін қауіпсіз арнаға түсіру маңызды.",
      topicLead,
      situationProfile
        ? situationProfile.need
        : "Қысымсыз tone, бір шағын next step және қолдайтын language көбіне ең жақсы бастау болады.",
    ].join(" ");
  }

  return [
    pickChatbotVariant(
      [
        "Қарапайым тілмен айтқанда, мәселенің өзегі мынада:",
        "Негізгі ойды қысқа ашсақ, мәні мынаған тіреледі:",
        "Осының педагогикалық түбірі мына жерде:",
      ],
      seed,
      11
    ),
    knowledge.explanation,
  ].join(" ");
}

function buildChatbotActionParagraph(context, knowledge, intent, seed) {
  const steps = mergeChatbotSteps(
    context.situationProfile ? context.situationProfile.steps : [],
    mergeChatbotSteps(intent.steps, knowledge.steps, context.constraints.wantsShort ? 4 : 5),
    context.constraints.wantsShort ? 3 : 4
  );

  const stepLines = steps.map((step, index) => `${index + 1}. ${step}.`).join("\n");
  return `${pickChatbotVariant(chatbotResponseBank.stepLeadIns, seed, 21)}\n${stepLines}`;
}

function buildChatbotExampleParagraph(context, knowledge, seed) {
  const exampleLine = `${pickChatbotVariant(chatbotResponseBank.exampleLeadIns, seed, 31)} ${knowledge.example}`;
  const situationLine = context.situationProfile
    ? `Психологиялық тұрғыдан жұмсақ жауап үлгісі: "${context.situationProfile.teacherLine}" ${context.situationProfile.example}`
    : "";
  const cautionLine = `${pickChatbotVariant(chatbotResponseBank.cautionLeadIns, seed, 32)} ${knowledge.pitfalls
    .concat(context.situationProfile ? context.situationProfile.pitfalls : [])
    .slice(0, 3)
    .join(", ")}.`;
  const relatedExamples = context.similarExamples.length
    ? `Осы сұрағыңызға жақын ішкі мысалдар банкінен мынадай бағыттар да табылды: ${context.similarExamples
        .map((entry) => `"${entry.text}"`)
        .join("; ")}.`
    : "";

  return [exampleLine, situationLine, relatedExamples, cautionLine].filter(Boolean).join(" ");
}

function buildChatbotClosingParagraph(context, knowledge, intent, seed) {
  const offerPool = mergeChatbotSteps(
    context.situationProfile ? context.situationProfile.offers : [],
    mergeChatbotSteps(intent.offers, chatbotPromptTemplates, 5),
    3
  );
  const offerText = offerPool.join(", ");
  const moodProfile = getChatbotMoodProfile(context.moodId);
  const audienceProfile = getChatbotAudienceProfile(context.audienceId);
  const gradeText = context.constraints.gradeHint
    ? ` Қажет болса, оны ${context.constraints.gradeHint} деңгейіне бейімдеймін.`
    : "";
  const moodText = moodProfile ? ` ${moodProfile.note}` : "";
  const situationText = context.situationProfile
    ? ` Егер жағдай эмоциялық тұрғыдан нәзік болса, жауапты pressure-free форматта беремін.`
    : "";

  return [
    `${pickChatbotVariant(chatbotResponseBank.closeLeadIns, seed, 41)} ${knowledge.followUp}`,
    `Келесі хабарламада мен сізге мына форматтардың бірін бірден жасап бере аламын: ${offerText}.`,
    `Жауапты ${audienceProfile.label} жалғастыра аламын.${gradeText}${moodText}${situationText}`,
  ].join(" ");
}

function buildChatbotReply(question, turnIndex = 0) {
  const topicId = detectChatbotTopic(question);
  const intentId = detectChatbotIntent(question);
  const audienceId = detectChatbotAudience(question);
  const moodId = detectChatbotMood(question);
  const situationId = detectChatbotSituation(question);
  const constraints = extractChatbotConstraints(question);
  const knowledge = chatbotKnowledgeBase[topicId];
  const intent = chatbotIntentCatalog[intentId] || chatbotIntentCatalog.explain;
  const situationProfile = getChatbotSituationProfile(situationId);
  const similarExamples = findSimilarChatbotExamples(question, topicId, intentId, constraints.wantsShort ? 2 : 3);
  const seed = `${question}|${turnIndex}|${topicId}|${intentId}|${audienceId}|${moodId}|${situationId || "none"}`;
  const audienceProfile = getChatbotAudienceProfile(audienceId);

  const openerBank =
    moodId === "supportive" || intentId === "support" || situationProfile
      ? chatbotResponseBank.supportiveOpeners
      : moodId === "urgent"
        ? chatbotResponseBank.urgentOpeners
        : chatbotResponseBank.openers;

  const context = {
    topicId,
    intentId,
    audienceId,
    moodId,
    situationId,
    situationProfile,
    constraints,
    similarExamples,
  };

  const introParagraph = [
    pickChatbotVariant(openerBank, seed, 1),
    `${pickChatbotVariant(chatbotResponseBank.recognitionFrames, seed, 2)} ${getTopicLabel(topicId)} бағытына және ${intent.label} сұранысына жақын.`,
    situationProfile ? `Сонымен қатар мұнда ${situationProfile.frame}, сондықтан жауабым tone жағынан да жұмсақ болады.` : "",
    `Жауапты ${audienceProfile.label} беремін.`,
  ]
    .filter(Boolean)
    .join(" ");

  return [
    introParagraph,
    buildChatbotCoreParagraph(context, knowledge, seed),
    buildChatbotActionParagraph(context, knowledge, intent, seed),
    buildChatbotExampleParagraph(context, knowledge, seed),
    buildChatbotClosingParagraph(context, knowledge, intent, seed),
  ].join("\n\n");
}

function pushChatbotMessage(role, text) {
  appState.chatbotMessages.push({ role, text });
}

function submitChatbotQuestion(question) {
  const normalized = String(question || "").trim();
  if (!normalized) {
    return;
  }

  ensureChatbotMessages();
  pushChatbotMessage("user", normalized);
  appState.chatbotReplyCount += 1;
  pushChatbotMessage("assistant", buildChatbotReply(normalized, appState.chatbotReplyCount));
  appState.chatbotInput = "";
  renderApp();
}

function renderChatMessageText(text) {
  return text
    .split("\n\n")
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br />")}</p>`)
    .join("");
}

function syncChatbotThreadToBottom() {
  const thread = document.querySelector(".chatbot-thread");
  if (!thread) {
    return;
  }

  requestAnimationFrame(() => {
    thread.scrollTop = thread.scrollHeight;
  });
}

function getAverageProgress(user) {
  const courses = getCoursesForUser(user);
  if (!courses.length) {
    return 0;
  }
  const total = courses.reduce((sum, course) => sum + (user.progress[course.id] || 0), 0);
  return Math.round(total / courses.length);
}

function getTotalLectures(user) {
  return getCoursesForUser(user).reduce((sum, course) => sum + course.lectures.length, 0);
}

function getCompletedLectures(user) {
  return Math.round((getTotalLectures(user) * getAverageProgress(user)) / 100);
}

function getContinueCourse(user) {
  const courses = getCoursesForUser(user);
  const inProgress = courses
    .filter((course) => (user.progress[course.id] || 0) < 100)
    .sort((left, right) => (user.progress[right.id] || 0) - (user.progress[left.id] || 0));

  return inProgress[0] || courses[0] || courseCatalog[0];
}

function updateCurrentUserProgress(courseId, progressDelta = 0, scoreDelta = 0) {
  const data = getData();
  const currentUser = getCurrentUser(data);
  if (!currentUser || currentUser.role !== "participant") {
    return;
  }

  currentUser.progress[courseId] = Math.min(
    100,
    Math.max(0, (currentUser.progress[courseId] || 0) + progressDelta)
  );
  currentUser.score = Math.min(100, Math.max(0, Math.round((currentUser.score || 0) + scoreDelta)));
  currentUser.lastActive = new Date().toISOString();
  saveData(data);
}

function getAllResources(courseId, data) {
  return [
    ...getCourse(courseId).resources,
    ...data.customResources.filter((resource) => resource.courseId === courseId),
  ];
}

function isLimitedUser(user) {
  return user.role === "participant" && user.access === "limited";
}

function isSuspendedUser(user) {
  return user.role === "participant" && user.access === "suspended";
}

function isSectionBlocked(user, section) {
  return isLimitedUser(user) && ["practice", "certificate"].includes(section);
}

function initials(name) {
  return name
    .split(" ")
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");
}

function formatDate(dateString) {
  return new Intl.DateTimeFormat("kk-KZ", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(dateString));
}

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function setGlobalMessage(message, type = "success") {
  appState.globalMessage = message;
  appState.globalMessageType = type;
}

function clearGlobalMessage() {
  appState.globalMessage = "";
}

function createPdfBlobFromJpeg(jpegBytes, width, height) {
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [0];
  const header = new Uint8Array([37, 80, 68, 70, 45, 49, 46, 51, 10, 37, 255, 255, 255, 255, 10]);

  const contentStream = `q\n${width} 0 0 ${height} 0 0 cm\n/Im0 Do\nQ\n`;
  const objects = [
    null,
    encoder.encode("1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n"),
    encoder.encode("2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n"),
    encoder.encode(
      `3 0 obj\n<< /Type /Page /Parent 2 0 R /Resources << /XObject << /Im0 4 0 R >> /ProcSet [/PDF /ImageC] >> /MediaBox [0 0 ${width} ${height}] /Contents 5 0 R >>\nendobj\n`
    ),
    null,
    encoder.encode(
      `5 0 obj\n<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`
    ),
  ];

  const imageHeader = encoder.encode(
    `4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${width} /Height ${height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`
  );
  const imageFooter = encoder.encode("\nendstream\nendobj\n");
  objects[4] = new Uint8Array(imageHeader.length + jpegBytes.length + imageFooter.length);
  objects[4].set(imageHeader, 0);
  objects[4].set(jpegBytes, imageHeader.length);
  objects[4].set(imageFooter, imageHeader.length + jpegBytes.length);

  let offset = header.length;
  parts.push(header);

  for (let index = 1; index < objects.length; index += 1) {
    offsets[index] = offset;
    parts.push(objects[index]);
    offset += objects[index].length;
  }

  const xrefOffset = offset;
  let xref = `xref\n0 ${objects.length}\n0000000000 65535 f \n`;

  for (let index = 1; index < objects.length; index += 1) {
    xref += `${String(offsets[index]).padStart(10, "0")} 00000 n \n`;
  }

  const trailer = `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  parts.push(encoder.encode(`${xref}${trailer}`));

  return new Blob(parts, { type: "application/pdf" });
}

function downloadCertificatePdf(user, course) {
  const canvas = document.createElement("canvas");
  canvas.width = 1400;
  canvas.height = 990;
  const context = canvas.getContext("2d");

  context.fillStyle = "#f8fafc";
  context.fillRect(0, 0, canvas.width, canvas.height);

  const gradient = context.createLinearGradient(0, 0, canvas.width, canvas.height);
  gradient.addColorStop(0, "rgba(245, 158, 11, 0.16)");
  gradient.addColorStop(1, "rgba(249, 115, 22, 0.16)");
  context.fillStyle = gradient;
  context.fillRect(60, 60, canvas.width - 120, canvas.height - 120);

  context.fillStyle = "#ffffff";
  context.fillRect(86, 86, canvas.width - 172, canvas.height - 172);

  context.strokeStyle = "rgba(249, 115, 22, 0.24)";
  context.lineWidth = 4;
  context.strokeRect(110, 110, canvas.width - 220, canvas.height - 220);

  context.fillStyle = "#f97316";
  context.beginPath();
  context.arc(1210, 170, 120, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  context.font = "700 30px Manrope, sans-serif";
  context.fillText("Оқу сертификаты", 150, 180);

  context.fillStyle = "#0f172a";
  context.font = "700 72px Space Grotesk, Manrope, sans-serif";
  context.fillText("EdTech оқу платформасы", 150, 300);

  context.font = "500 32px Manrope, sans-serif";
  context.fillStyle = "#475569";
  context.fillText("Осы қатысушы курсты сәтті аяқтағанын растайды", 150, 365);

  context.fillStyle = "#0f172a";
  context.font = "800 68px Space Grotesk, Manrope, sans-serif";
  context.fillText(user.name, 150, 500);

  context.font = "600 38px Manrope, sans-serif";
  context.fillStyle = "#f59e0b";
  context.fillText(course.title, 150, 585);

  context.font = "500 28px Manrope, sans-serif";
  context.fillStyle = "#475569";
  context.fillText(`Берілген күні: ${formatDate(new Date().toISOString())}`, 150, 695);
  context.fillText(`Прогресс: ${user.progress[course.id] || 0}%`, 150, 740);
  context.fillText("Digital Literacy • EdTech Tools • Blended Learning", 150, 785);

  context.strokeStyle = "#0f172a";
  context.lineWidth = 2;
  context.beginPath();
  context.moveTo(960, 760);
  context.lineTo(1210, 760);
  context.stroke();

  context.fillStyle = "#0f172a";
  context.font = "700 26px Manrope, sans-serif";
  context.fillText("Оқу үйлестірушісі", 1000, 808);

  const jpegDataUrl = canvas.toDataURL("image/jpeg", 0.92);
  const jpegBase64 = jpegDataUrl.split(",")[1];
  const binary = atob(jpegBase64);
  const jpegBytes = new Uint8Array(binary.length);

  for (let index = 0; index < binary.length; index += 1) {
    jpegBytes[index] = binary.charCodeAt(index);
  }

  const pdfBlob = createPdfBlobFromJpeg(jpegBytes, canvas.width, canvas.height);
  const downloadUrl = URL.createObjectURL(pdfBlob);
  const anchor = document.createElement("a");
  anchor.href = downloadUrl;
  anchor.download = `${course.id}-certificate.pdf`;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
}

function pauseGestureAnalysis() {
  if (gestureController.frameId) {
    cancelAnimationFrame(gestureController.frameId);
    gestureController.frameId = 0;
  }
  gestureController.video = null;
  resetGestureTracking();
  updateGesturePreview(null);
}

function releaseGestureCamera(updateState = true) {
  pauseGestureAnalysis();
  if (gestureController.stream) {
    gestureController.stream.getTracks().forEach((track) => track.stop());
  }
  gestureController.stream = null;
  gestureController.canvas = null;
  gestureController.context = null;
  gestureController.lastDetectionAt = 0;
  gestureController.warmupUntil = 0;
  resetGestureTracking();

  if (updateState) {
    appState.gestureCameraActive = false;
    appState.gestureLoading = false;
    appState.gestureError = "";
    appState.gestureStatus = t("gestureCameraStopped");
  }
}

async function startGestureCamera() {
  if (appState.gestureLoading || appState.gestureCameraActive) {
    return;
  }

  if (window.location.protocol === "file:") {
    appState.gestureError = t("gestureCameraNeedHttp");
    appState.gestureStatus = "";
    renderApp();
    return;
  }

  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    appState.gestureError = t("gestureCameraError");
    appState.gestureStatus = "";
    renderApp();
    return;
  }

  appState.gestureLoading = true;
  appState.gestureError = "";
  appState.gestureStatus = t("gestureCameraLoading");
  renderApp();

  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: {
        facingMode: "user",
        width: { ideal: 640 },
        height: { ideal: 480 },
        frameRate: { ideal: 30, max: 30 },
      },
      audio: false,
    });

    gestureController.stream = stream;
    appState.gestureLoading = false;
    appState.gestureCameraActive = true;
    appState.gestureError = "";
    appState.gestureStatus = t("gestureReady");
    renderApp();
  } catch (error) {
    releaseGestureCamera(false);
    appState.gestureLoading = false;
    appState.gestureCameraActive = false;
    appState.gestureError = t("gestureCameraError");
    appState.gestureStatus = "";
    renderApp();
  }
}

function stopGestureCamera() {
  releaseGestureCamera(true);
  renderApp();
}

function getCurrentGestureItem() {
  return gestureCatalog[appState.gestureQuestionIndex] || gestureCatalog[0];
}

function isCurrentGestureAnswered() {
  const item = getCurrentGestureItem();
  return Object.prototype.hasOwnProperty.call(appState.gestureAnswers, item.id);
}

function submitGestureAnswer(selectedValue, source = "manual") {
  const item = getCurrentGestureItem();
  if (!item || Object.prototype.hasOwnProperty.call(appState.gestureAnswers, item.id)) {
    return;
  }

  appState.gestureAnswers[item.id] = selectedValue;
  const isCorrect = selectedValue === item.correctValue;
  appState.gestureFeedback = isCorrect ? t("gestureCorrect") : t("gestureWrong");
  appState.gestureFeedbackType = isCorrect ? "success" : "error";
  appState.gestureStatus =
    source === "camera"
      ? selectedValue
        ? t("gestureDetectedRight")
        : t("gestureDetectedLeft")
      : t("gestureManualHint");

  if (isCorrect) {
    updateCurrentUserProgress(item.courseId, 1, 1);
  }

  resetGestureTracking();
  updateGesturePreview(null);
  renderApp();
}

function goToNextGestureQuestion() {
  appState.gestureQuestionIndex = Math.min(appState.gestureQuestionIndex + 1, gestureCatalog.length - 1);
  appState.gestureFeedback = "";
  appState.gestureFeedbackType = "success";
  appState.gestureError = "";
  appState.gestureStatus = appState.gestureCameraActive ? t("gestureWaiting") : t("cameraOffState");
  resetGestureTracking();
  updateGesturePreview(null);
  gestureController.lastDetectionAt = Date.now();
  renderApp();
}

function restartGestureQuiz() {
  appState.gestureQuestionIndex = 0;
  appState.gestureAnswers = {};
  appState.gestureFeedback = "";
  appState.gestureFeedbackType = "success";
  appState.gestureError = "";
  appState.gestureStatus = appState.gestureCameraActive ? t("gestureReady") : t("cameraOffState");
  resetGestureTracking();
  updateGesturePreview(null);
  gestureController.lastDetectionAt = 0;
  renderApp();
}

function analyzeGestureMotion() {
  const video = gestureController.video;
  if (!video || !gestureController.stream || !appState.gestureCameraActive) {
    gestureController.frameId = 0;
    return;
  }

  if (appState.activeSection !== "gesture") {
    gestureController.frameId = 0;
    return;
  }

  if (isCurrentGestureAnswered()) {
    gestureController.frameId = requestAnimationFrame(analyzeGestureMotion);
    return;
  }

  if (video.readyState < 2 || !video.videoWidth || !video.videoHeight) {
    gestureController.frameId = requestAnimationFrame(analyzeGestureMotion);
    return;
  }

  if (!gestureController.canvas) {
    gestureController.canvas = document.createElement("canvas");
    gestureController.canvas.width = 160;
    gestureController.canvas.height = 120;
    gestureController.context = gestureController.canvas.getContext("2d", { willReadFrequently: true });
  }

  const width = gestureController.canvas.width;
  const height = gestureController.canvas.height;
  const sampleStep = 3;
  const diffThreshold = 20;

  gestureController.context.save();
  gestureController.context.clearRect(0, 0, width, height);
  gestureController.context.scale(-1, 1);
  gestureController.context.drawImage(video, -width, 0, width, height);
  gestureController.context.restore();
  const frame = gestureController.context.getImageData(0, 0, width, height).data;
  const samples = [];
  const referenceFrame = gestureController.frameHistory[0] || gestureController.previousFrame;
  let leftMotion = 0;
  let rightMotion = 0;
  let motionWeight = 0;
  let motionCenterXWeighted = 0;
  let motionCells = 0;
  let leftMotionCells = 0;
  let rightMotionCells = 0;

  for (let y = 0; y < height; y += sampleStep) {
    for (let x = 0; x < width; x += sampleStep) {
      const pixelIndex = (y * width + x) * 4;
      const gray = Math.round((frame[pixelIndex] + frame[pixelIndex + 1] + frame[pixelIndex + 2]) / 3);
      samples.push(gray);

      if (referenceFrame) {
        const sampleIndex = samples.length - 1;
        const diff = Math.abs(gray - referenceFrame[sampleIndex]);
        if (diff > diffThreshold) {
          const xRatio = x / width;
          const yRatio = y / height;
          const edgeWeight =
            xRatio < 0.16 || xRatio > 0.84
              ? 1.7
              : xRatio < 0.32 || xRatio > 0.68
                ? 1.3
                : 0.6;
          const upperWeight = yRatio < 0.72 ? 1.15 : 0.6;
          const centerPenalty = xRatio > 0.34 && xRatio < 0.66 && yRatio > 0.24 ? 0.32 : 1;
          const weightedDiff = diff * edgeWeight * upperWeight * centerPenalty;

          if (weightedDiff <= 18) {
            continue;
          }

          motionCells += 1;
          motionWeight += weightedDiff;
          motionCenterXWeighted += x * weightedDiff;

          if (x < width / 2) {
            leftMotion += weightedDiff;
            leftMotionCells += 1;
          } else {
            rightMotion += weightedDiff;
            rightMotionCells += 1;
          }
        }
      }
    }
  }

  gestureController.previousFrame = samples;
  gestureController.frameHistory.push(samples);
  if (gestureController.frameHistory.length > 3) {
    gestureController.frameHistory.shift();
  }

  const totalMotion = leftMotion + rightMotion;
  const motionCenterX = motionWeight > 0 ? motionCenterXWeighted / motionWeight : null;
  const motionBias = motionWeight > 0 ? (rightMotion - leftMotion) / motionWeight : 0;

  if (motionCenterX === null) {
    gestureController.previousMotionCenterX = null;
    gestureController.directionScore *= 0.58;
    gestureController.sideBiasScore *= 0.58;
    gestureController.motionConfidence *= 0.52;
  } else if (gestureController.previousMotionCenterX !== null) {
    const deltaX = motionCenterX - gestureController.previousMotionCenterX;
    const filteredDeltaX = Math.abs(deltaX) > 0.28 ? deltaX : 0;
    gestureController.directionScore = gestureController.directionScore * 0.66 + filteredDeltaX * 2.15 + motionBias * 1.15;
    gestureController.previousMotionCenterX = motionCenterX;
    gestureController.sideBiasScore = gestureController.sideBiasScore * 0.68 + motionBias * 15;
    gestureController.motionConfidence =
      gestureController.motionConfidence * 0.62 + motionCells * 0.22 + motionWeight / 1500;
  } else {
    gestureController.previousMotionCenterX = motionCenterX;
    gestureController.directionScore *= 0.5;
    gestureController.sideBiasScore = gestureController.sideBiasScore * 0.75 + motionBias * 9;
    gestureController.motionConfidence =
      gestureController.motionConfidence * 0.7 + motionCells * 0.16 + motionWeight / 1800;
  }

  const motionToRightSide = motionCenterX !== null && motionCenterX > width * 0.54;
  const motionToLeftSide = motionCenterX !== null && motionCenterX < width * 0.46;
  const rightBias = motionBias > 0.1 || rightMotion > leftMotion * 1.16 || rightMotionCells > leftMotionCells + 3;
  const leftBias = motionBias < -0.1 || leftMotion > rightMotion * 1.16 || leftMotionCells > rightMotionCells + 3;
  const enoughHandMotion = motionCells > 14 && motionWeight > 900;
  const strongRightGesture = rightMotion > 520 && rightMotionCells >= 7;
  const strongLeftGesture = leftMotion > 520 && leftMotionCells >= 7;
  const sideDominance = totalMotion > 0 ? Math.abs(rightMotion - leftMotion) / totalMotion : 0;
  let candidateChoice = null;

  if (enoughHandMotion && gestureController.motionConfidence > 2.2 && sideDominance > 0.18) {
    if (strongRightGesture && rightMotion > leftMotion * 1.18 && (motionToRightSide || rightBias || motionCenterX > width / 2)) {
      candidateChoice = true;
    } else if (
      strongLeftGesture &&
      leftMotion > rightMotion * 1.18 &&
      (motionToLeftSide || leftBias || motionCenterX < width / 2)
    ) {
      candidateChoice = false;
    }
  }

  if (candidateChoice === gestureController.armedChoice) {
    gestureController.armedStreak = candidateChoice === null ? 0 : gestureController.armedStreak + 1;
  } else {
    gestureController.armedChoice = candidateChoice;
    gestureController.armedStreak = candidateChoice === null ? 0 : 1;
  }

  updateGesturePreview(candidateChoice);
  const now = Date.now();

  if (now > gestureController.warmupUntil && now - gestureController.lastDetectionAt > 1400) {
    if (enoughHandMotion && totalMotion > 1200) {
      if (
        candidateChoice === true &&
        gestureController.armedStreak >= 2 &&
        strongRightGesture &&
        gestureController.motionConfidence > 3.2
      ) {
        gestureController.lastDetectionAt = now;
        submitGestureAnswer(true, "camera");
        return;
      }

      if (
        candidateChoice === false &&
        gestureController.armedStreak >= 2 &&
        strongLeftGesture &&
        gestureController.motionConfidence > 3.2
      ) {
        gestureController.lastDetectionAt = now;
        submitGestureAnswer(false, "camera");
        return;
      }
    }
  }

  appState.gestureStatus = t("gestureWaiting");
  gestureController.frameId = requestAnimationFrame(analyzeGestureMotion);
}

function mountGestureCamera() {
  if (!appState.gestureCameraActive || !gestureController.stream) {
    return;
  }

  const video = document.getElementById("gesture-video");
  if (!video) {
    return;
  }

  gestureController.video = video;
  if (video.srcObject !== gestureController.stream) {
    video.srcObject = gestureController.stream;
  }
  video.play().catch(() => {});

  if (!gestureController.frameId) {
    gestureController.lastDetectionAt = Date.now();
    gestureController.warmupUntil = Date.now() + 1000;
    resetGestureTracking();
    gestureController.frameId = requestAnimationFrame(analyzeGestureMotion);
  }
}

function renderAccessNotice(title, body) {
  return `
    <section>
      <div class="panel">
        <div class="empty-state">
          <strong>${escapeHtml(title)}</strong>
          <p>${escapeHtml(body)}</p>
        </div>
      </div>
    </section>
  `;
}

function renderLogin() {
  const root = document.getElementById("app");
  root.innerHTML = `
    <div class="page-shell">
      <div class="login-layout">
        <section class="login-cover">
          <div>
            <div class="brand-pill">${t("appTitle")}</div>
            <h1 class="cover-title">${t("loginTitle")}</h1>
            <p class="cover-text">${t("appSubtitle")}</p>
          </div>
          <div class="cover-grid">
            <div class="cover-stat">
              <strong>3</strong>
              <span class="muted">${t("totalCourses")}</span>
            </div>
            <div class="cover-stat">
              <strong>12</strong>
              <span class="muted">${t("totalLectures")}</span>
            </div>
            <div class="cover-stat">
              <strong>45</strong>
              <span class="muted">Тест сұрақтары</span>
            </div>
            <div class="cover-stat">
              <strong>10</strong>
              <span class="muted">Қимыл сұрағы</span>
            </div>
          </div>
        </section>
        <section class="login-panel">
          ${
            appState.loginMessage ? `<div class="message error">${escapeHtml(appState.loginMessage)}</div>` : ""
          }
          <div class="login-card">
            <h2>${t("loginSubtitle")}</h2>
            <p class="muted">${t("loginCaption")}</p>
            <form class="login-form" id="login-form">
              <div class="field">
                <label for="username">${t("username")}</label>
                <input id="username" name="username" placeholder="${t("username")}" required />
              </div>
              <div class="field">
                <label for="password">${t("password")}</label>
                <input id="password" name="password" type="password" placeholder="${t("password")}" required />
              </div>
              <button class="btn btn-primary" type="submit">${t("signIn")}</button>
            </form>
          </div>

          <div class="login-card">
            <h3>${t("registerTitle")}</h3>
            <p class="muted">${t("registerSubtitle")}</p>
            <form class="login-form register-form" id="register-form">
              <div class="register-form-grid">
                <div class="field">
                  <label for="register-name">${t("fullName")}</label>
                  <input id="register-name" name="name" placeholder="${t("fullName")}" required />
                </div>
                <div class="field">
                  <label for="register-username">${t("username")}</label>
                  <input id="register-username" name="username" placeholder="${t("username")}" required />
                </div>
                <div class="field">
                  <label for="register-password">${t("password")}</label>
                  <input
                    id="register-password"
                    name="password"
                    type="password"
                    placeholder="${t("password")}"
                    required
                  />
                </div>
                <div class="field">
                  <label for="register-password-confirm">${t("confirmPassword")}</label>
                  <input
                    id="register-password-confirm"
                    name="confirmPassword"
                    type="password"
                    placeholder="${t("confirmPassword")}"
                    required
                  />
                </div>
              </div>
              <p class="form-hint muted">${t("registerHint")}</p>
              <button class="btn btn-primary" type="submit">${t("registerButton")}</button>
            </form>
            <div class="demo-box">
              <strong>${t("demoTitle")}</strong>
              <div class="demo-credentials">
                <span><strong>Қатысушы 1:</strong> ${t("demoLearner")}</span>
                <span><strong>Қатысушы 2:</strong> ${t("demoLearner2")}</span>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  `;
}

function renderSidebar(user) {
  const items = [
    ["dashboard", t("dashboard"), iconDashboard()],
    ["presentation", t("presentationSection"), iconPresentation()],
    ["courses", t("courses"), iconCourses()],
    ["practice", t("practice"), iconPractice()],
    ["analytics", t("analytics"), iconAnalytics()],
    ["certificate", t("certificate"), iconCertificate()],
    ["gesture", t("gestureSection"), iconGesture()],
    ["chatbot", t("chatbotSection"), iconChatbot()],
  ];

  return `
    <aside class="sidebar">
      <div class="sidebar-brand">
        <div class="brand-mark" aria-hidden="true"></div>
        <div>
          <h2 class="app-title">${t("appTitle")}</h2>
          <div class="muted">${user.role === "admin" ? t("roleAdminShort") : t("roleParticipantShort")}</div>
        </div>
      </div>
      <nav class="sidebar-nav">
        ${items
          .map(
            ([key, label, icon]) => `
              <button
                class="nav-button ${appState.activeSection === key ? "active" : ""}"
                type="button"
                data-section="${key}"
                ${isSectionBlocked(user, key) ? "disabled" : ""}
              >
                ${icon}
                <span>${label}</span>
              </button>
            `
          )
          .join("")}
      </nav>
      <div class="sidebar-footer">
        <div class="support-card">
          <strong>${t("trackedByAdmin")}</strong>
          <p class="muted">
            ${
              user.role === "admin"
                ? t("adminHint")
                : isLimitedUser(user)
                  ? t("limitedAccessNotice")
                  : t("participantHint")
            }
          </p>
        </div>
        <button type="button" class="btn btn-ghost" data-action="logout">${t("logout")}</button>
      </div>
    </aside>
  `;
}

function renderTopbar(user) {
  return `
    <header class="topbar">
      <div>
        <div class="mini-pill">${t("goodMorning")}</div>
        <h1>${escapeHtml(user.name)}</h1>
        <p class="muted">${t("welcomeDashboard")}</p>
      </div>
      <div class="topbar-actions">
        <label class="search-box">
          ${iconSearch()}
          <input type="text" placeholder="${t("searchPlaceholder")}" readonly />
        </label>
        <div class="profile-badge">
          <div class="avatar">${initials(user.name)}</div>
          <div>
            <strong>${escapeHtml(user.name)}</strong>
            <div class="muted">${user.role === "admin" ? t("roleAdmin") : t("roleParticipant")}</div>
          </div>
        </div>
      </div>
    </header>
  `;
}

function renderMetricCard(icon, label, value) {
  return `
    <article class="metric-card">
      <div class="metric-label">
        <span>${escapeHtml(label)}</span>
        <span class="icon-badge">${icon}</span>
      </div>
      <strong>${escapeHtml(String(value))}</strong>
      <div class="metric-mini-bars">
        <span style="height: 40%"></span>
        <span style="height: 66%"></span>
        <span style="height: 78%"></span>
        <span style="height: 92%"></span>
      </div>
    </article>
  `;
}

function renderCourseCard(course, user) {
  const progress = user.progress[course.id] || 0;

  return `
    <article class="card course-card" data-accent="${course.accent}">
      <div class="course-card-media">
        <img src="${escapeHtml(course.coverImage)}" alt="${escapeHtml(course.coverAlt)}" />
      </div>
      <div class="card-head">
        <span class="tag">${course.emoji} ${t("overview")}</span>
        <span class="tag">${course.lectures.length} ${t("lectureUnit")}</span>
      </div>
      <h3 class="course-title">${escapeHtml(course.title)}</h3>
      <p class="muted">${escapeHtml(course.description)}</p>
      <div class="progress-row">
        <span>${t("progressLabel")}</span>
        <strong>${progress}%</strong>
      </div>
      <div class="progress-bar">
        <span style="width: ${progress}%"></span>
      </div>
      <div class="course-mini-chart">
        <span style="height: 32%"></span>
        <span style="height: 48%"></span>
        <span style="height: 65%"></span>
        <span style="height: ${Math.max(24, progress)}%"></span>
      </div>
      <div class="course-actions">
        <div class="avatars">
          ${course.participants.map((item) => `<span>${item}</span>`).join("")}
        </div>
        <button type="button" class="btn btn-primary" data-start-course="${course.id}">
          ${progress > 0 ? t("continueLearning") : t("startJourney")}
        </button>
      </div>
    </article>
  `;
}

function renderDashboardSection(user, data) {
  const courses = getCoursesForUser(user);
  const average = getAverageProgress(user);
  const continueCourse = getContinueCourse(user);
  const currentLecture = continueCourse.lectures[getSelectedLessonIndex(continueCourse)];
  const quizSummary = getQuizSummary(courses.map((course) => course.id));
  const activeParticipants = data.users.filter(
    (entry) => entry.role === "participant" && entry.access === "active"
  ).length;

  return `
    <section>
      <div class="hero-grid">
        <article class="panel hero-panel hero-panel-strong">
          <div class="hero-shell">
            <div class="hero-copy">
              <div class="brand-pill">${t("todaysFocus")}</div>
              <h2>${escapeHtml(continueCourse.title)}</h2>
              <p class="muted">${escapeHtml(continueCourse.description)}</p>
              <div class="hero-highlight-row">
                <span class="hero-highlight">${escapeHtml(currentLecture.title)}</span>
                <span class="hero-highlight">${escapeHtml(getThemeCaption(continueCourse.id))}</span>
                <span class="hero-highlight">${quizSummary.points} ${t("quizPoints")}</span>
              </div>
              <div class="hero-actions">
                <button class="btn btn-primary" type="button" data-start-course="${continueCourse.id}">
                  ${t("openCourse")}
                </button>
                <button class="btn btn-secondary" type="button" data-section-jump="practice">
                  ${t("openPractice")}
                </button>
              </div>
            </div>
            <div class="hero-visual hero-photo-visual">
              <img src="${escapeHtml(continueCourse.coverImage)}" alt="${escapeHtml(continueCourse.coverAlt)}" />
              <div class="hero-visual-card hero-main-card">
                <div class="hero-course-icon">${continueCourse.emoji}</div>
                <h3>${escapeHtml(currentLecture.title)}</h3>
                <p class="muted">${escapeHtml(currentLecture.summary)}</p>
              </div>
              <div class="hero-visual-card hero-float-card top">
                <strong>${user.progress[continueCourse.id] || 0}%</strong>
                <span>${t("progressLabel")}</span>
              </div>
              <div class="hero-visual-card hero-float-card bottom">
                <strong>${quizSummary.accuracy}%</strong>
                <span>${t("quizAccuracy")}</span>
              </div>
            </div>
          </div>
        </article>
        <aside class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("nextSteps")}</h3>
              <p class="muted">${t("courseFocus")}: ${escapeHtml(continueCourse.title)}</p>
            </div>
          </div>
          <div class="timeline-grid">
            ${continueCourse.tasks
              .slice(0, 3)
              .map(
                (task, index) => `
                  <article class="timeline-item">
                    <div class="row-between">
                      <span class="task-check">${index + 1}</span>
                      <span class="tag">${task.due}</span>
                    </div>
                    <p><strong>${escapeHtml(task.title)}</strong></p>
                  </article>
                `
              )
              .join("")}
          </div>
        </aside>
      </div>

      <div class="metrics-grid">
        ${renderMetricCard("📚", t("totalCourses"), courses.length)}
        ${renderMetricCard("🖼️", t("totalLectures"), getTotalLectures(user))}
        ${renderMetricCard("📈", t("completion"), `${average}%`)}
        ${renderMetricCard("👥", t("activeUsers"), activeParticipants)}
      </div>

      <div class="course-grid">
        ${courses.map((course) => renderCourseCard(course, user)).join("")}
      </div>

      <div class="content-grid">
        <article class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("recentActivity")}</h3>
              <p class="muted">${escapeHtml(currentLecture.title)}</p>
            </div>
          </div>
          <div class="timeline-grid">
            ${currentLecture.bullets
              .map(
                (bullet, index) => `
                  <article class="timeline-item">
                    <div class="row-between">
                      <span class="task-check">${index + 1}</span>
                      <span class="tag">${t("photoLesson")}</span>
                    </div>
                    <p>${escapeHtml(bullet)}</p>
                  </article>
                `
              )
              .join("")}
          </div>
        </article>
        <article class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("imageGallery")}</h3>
              <p class="muted">${escapeHtml(getThemeCaption(continueCourse.id))}</p>
            </div>
          </div>
          <div class="resource-grid">
            ${continueCourse.resources
              .slice(0, 2)
              .map((resource) => renderResourceCard(resource))
              .join("")}
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderResourceCard(resource) {
  return `
    <article class="resource-card">
      <div class="resource-preview">
        <img src="${escapeHtml(resource.url)}" alt="${escapeHtml(resource.title)}" />
      </div>
      <div style="padding-top: 16px;">
        <div class="row-between">
          <strong>${escapeHtml(resource.title)}</strong>
          <span class="tag">Фото</span>
        </div>
        <p class="resource-meta">${escapeHtml(resource.description)}</p>
        <a class="btn btn-secondary" href="${escapeHtml(resource.url)}" target="_blank" rel="noreferrer">
          ${t("resourcesOpen")}
        </a>
      </div>
    </article>
  `;
}

function renderPresentationSection() {
  return `
    <section>
      <div id="presentation-react-root" class="presentation-react-root"></div>
    </section>
  `;
}

function unmountPresentationModule() {
  if (!presentationReactRoot) {
    return;
  }

  try {
    presentationReactRoot.unmount();
  } catch (error) {
    // Ignore mount lifecycle issues when the main app re-renders quickly.
  }

  presentationReactRoot = null;
  presentationReactContainer = null;
}

function openPresentationCourse(courseId) {
  appState.selectedCourseId = courseId;
  appState.selectedPracticeCourseId = courseId;
  appState.activeSection = "courses";
  clearGlobalMessage();
  renderApp();
}

function mountPresentationModule(user) {
  const container = document.getElementById("presentation-react-root");
  if (!container) {
    return;
  }

  if (!window.React || !window.ReactDOM) {
    container.innerHTML = `<div class="panel"><div class="empty-state"><strong>${escapeHtml(
      t("presentationTitle")
    )}</strong><p>${escapeHtml(t("presentationReactFallback"))}</p></div></div>`;
    return;
  }

  const groups = getPresentationGroupsForUser(user);
  if (!groups.length) {
    container.innerHTML = `<div class="panel"><div class="empty-state"><strong>${escapeHtml(
      t("presentationTitle")
    )}</strong><p>${escapeHtml(t("limitedAccessNotice"))}</p></div></div>`;
    return;
  }

  if (!presentationReactRoot || presentationReactContainer !== container) {
    presentationReactRoot = ReactDOM.createRoot(container);
    presentationReactContainer = container;
  }

  presentationReactRoot.render(React.createElement(PresentationModule, { groups }));
}

function PresentationModule(props) {
  const h = React.createElement;
  const groups = props.groups || [];
  const initialGroup = groups.find((group) => group.id === appState.selectedPresentationCourseId) || groups[0];
  const [activeGroupId, setActiveGroupId] = React.useState(initialGroup ? initialGroup.id : "");
  const [slideIndex, setSlideIndex] = React.useState(
    initialGroup ? getSelectedPresentationSlideIndex(initialGroup.id, initialGroup.slides.length) : 0
  );

  const activeGroup = groups.find((group) => group.id === activeGroupId) || groups[0];
  const totalSlides = activeGroup ? activeGroup.slides.length : 0;
  const currentSlide = activeGroup ? activeGroup.slides[slideIndex] : null;
  const progressValue = totalSlides ? ((slideIndex + 1) / totalSlides) * 100 : 0;

  const selectGroup = React.useCallback(
    (groupId) => {
      const group = groups.find((entry) => entry.id === groupId);
      if (!group) {
        return;
      }

      const nextIndex = getSelectedPresentationSlideIndex(group.id, group.slides.length);
      appState.selectedPresentationCourseId = group.id;
      appState.selectedPresentationSlideIndexByCourse[group.id] = nextIndex;
      setActiveGroupId(group.id);
      setSlideIndex(nextIndex);
    },
    [groups]
  );

  const selectSlide = React.useCallback(
    (nextIndex) => {
      if (!activeGroup) {
        return;
      }

      const clampedIndex = Math.max(0, Math.min(nextIndex, activeGroup.slides.length - 1));
      appState.selectedPresentationCourseId = activeGroup.id;
      appState.selectedPresentationSlideIndexByCourse[activeGroup.id] = clampedIndex;
      setSlideIndex(clampedIndex);
    },
    [activeGroup]
  );

  const goPrevious = React.useCallback(() => {
    selectSlide(slideIndex - 1);
  }, [selectSlide, slideIndex]);

  const goNext = React.useCallback(() => {
    selectSlide(slideIndex + 1);
  }, [selectSlide, slideIndex]);

  React.useEffect(() => {
    if (!groups.length) {
      return;
    }

    if (!groups.find((group) => group.id === activeGroupId)) {
      selectGroup(groups[0].id);
    }
  }, [activeGroupId, groups, selectGroup]);

  React.useEffect(() => {
    const handleKeyDown = (event) => {
      const tagName = event.target && event.target.tagName ? event.target.tagName.toUpperCase() : "";
      if (["INPUT", "TEXTAREA", "SELECT"].includes(tagName) || event.target?.isContentEditable) {
        return;
      }

      if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious]);

  if (!activeGroup || !currentSlide) {
    return h(
      "div",
      { className: "panel" },
      h("div", { className: "empty-state" }, h("strong", null, t("presentationTitle")))
    );
  }

  return h(
    "div",
    { className: "presentation-react-shell" },
    h(
      "div",
      { className: "panel presentation-react-header" },
      h(
        "div",
        { className: "section-head" },
        h(
          "div",
          null,
          h("h2", { className: "section-title" }, t("presentationTitle")),
          h("p", { className: "muted" }, t("presentationSubtitle"))
        )
      ),
      h(
        "div",
        { className: "presentation-react-tabs", role: "tablist", "aria-label": t("presentationGroupTabs") },
        groups.map((group) =>
          h(
            "button",
            {
              key: group.id,
              type: "button",
              className: `presentation-react-tab ${group.id === activeGroup.id ? "active" : ""}`,
              onClick: () => selectGroup(group.id),
            },
            h("span", { className: "presentation-react-tab-title" }, group.title),
            h(
              "span",
              { className: "presentation-react-tab-meta" },
              `${group.slides.length} ${t("presentationSlidesCount")}`
            )
          )
        )
      )
    ),
    h(
      "div",
      { className: "presentation-react-module" },
      h(
        "article",
        { className: "panel presentation-react-viewer" },
        h(
          "div",
          { className: "presentation-react-slide-stage", key: `${activeGroup.id}-${slideIndex}` },
          h(
            "div",
            { className: "presentation-react-slide-copy" },
            h("div", { className: "mini-pill" }, currentSlide.tag || activeGroup.badge),
            h("h3", { className: "presentation-react-slide-title" }, currentSlide.title),
            h("p", { className: "presentation-react-slide-text" }, currentSlide.description),
            h(
              "ul",
              { className: "presentation-react-bullets" },
              currentSlide.bullets.map((bullet, bulletIndex) =>
                h(
                  "li",
                  { key: `${activeGroup.id}-${slideIndex}-bullet-${bulletIndex}` },
                  h("span", { className: "presentation-react-bullet-index" }, String(bulletIndex + 1).padStart(2, "0")),
                  h("span", null, bullet)
                )
              )
            )
          ),
          h(
            "div",
            { className: "presentation-react-visual" },
            h("img", {
              src: currentSlide.image,
              alt: currentSlide.title,
              className: "presentation-react-image",
            }),
            h(
              "div",
              { className: "presentation-react-badge-card" },
              h("span", { className: "mini-pill" }, activeGroup.badge),
              h("strong", null, activeGroup.title),
              h("p", null, t("presentationKeyboardHint"))
            )
          )
        ),
        h(
          "div",
          { className: "presentation-react-footer" },
          h(
            "div",
            { className: "presentation-react-nav" },
            h(
              "button",
              {
                type: "button",
                className: "btn btn-secondary presentation-react-control",
                onClick: goPrevious,
                disabled: slideIndex === 0,
              },
              t("presentationPrevious")
            ),
            h(
              "button",
              {
                type: "button",
                className: "btn btn-primary presentation-react-control",
                onClick: goNext,
                disabled: slideIndex === totalSlides - 1,
              },
              t("presentationNext")
            )
          ),
          h(
            "div",
            { className: "presentation-react-progress-wrap" },
            h(
              "div",
              { className: "presentation-react-progress-head" },
              h("strong", null, t("presentationSlideCounter", { current: slideIndex + 1, total: totalSlides })),
              h("span", null, t("presentationProgressLabel"))
            ),
            h(
              "div",
              { className: "presentation-react-progress-track", "aria-hidden": "true" },
              h("span", {
                className: "presentation-react-progress-bar",
                style: { width: `${progressValue}%` },
              })
            )
          ),
          h(
            "button",
            {
              type: "button",
              className: "btn btn-secondary presentation-react-open-course",
              onClick: () => openPresentationCourse(activeGroup.id),
            },
            t("presentationOpenCourse")
          )
        )
      ),
      h(
        "aside",
        { className: "panel presentation-react-thumbnails" },
        h(
          "div",
          { className: "section-head" },
          h(
            "div",
            null,
            h("h3", { className: "section-title" }, t("presentationThumbs")),
            h("p", { className: "muted" }, `${activeGroup.title} • ${activeGroup.badge}`)
          )
        ),
        h(
          "div",
          { className: "presentation-react-thumb-list" },
          activeGroup.slides.map((slide, index) =>
            h(
              "button",
              {
                key: `${activeGroup.id}-thumb-${index}`,
                type: "button",
                className: `presentation-react-thumb ${index === slideIndex ? "active" : ""}`,
                onClick: () => selectSlide(index),
              },
              h("img", {
                src: slide.image,
                alt: slide.title,
                className: "presentation-react-thumb-image",
              }),
              h(
                "div",
                { className: "presentation-react-thumb-copy" },
                h("span", { className: "presentation-react-thumb-index" }, String(index + 1).padStart(2, "0")),
                h("strong", null, slide.title),
                h("span", null, slide.tag || activeGroup.badge)
              )
            )
          )
        )
      )
    )
  );
}

function renderCoursesSection(user, data) {
  const courses = getCoursesForUser(user);
  const selectedCourse = getSelectedCourseForUser(user);
  const selectedLessonIndex = getSelectedLessonIndex(selectedCourse);
  const selectedLecture = selectedCourse.lectures[selectedLessonIndex];
  const resources = getAllResources(selectedCourse.id, data);
  const customCount = Math.max(0, resources.length - selectedCourse.resources.length);
  const isLastLesson = selectedLessonIndex >= selectedCourse.lectures.length - 1;

  return `
    <section>
      <div class="panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">${t("courses")}</h2>
            <p class="muted">${t("courseFocus")}: ${escapeHtml(selectedCourse.title)}</p>
          </div>
          <div class="course-filter">
            ${courses
              .map(
                (course) => `
                  <button type="button" class="${course.id === selectedCourse.id ? "active" : ""}" data-course="${course.id}">
                    ${escapeHtml(course.title)}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="lesson-layout" style="margin-top: 20px;">
        <article class="panel lesson-player">
          <div class="section-head">
            <div>
              <div class="mini-pill">${t("photoLesson")}</div>
              <h3 class="section-title">${escapeHtml(selectedLecture.title)}</h3>
              <p class="muted">${escapeHtml(selectedCourse.description)}</p>
            </div>
            <span class="tag">${user.progress[selectedCourse.id] || 0}%</span>
          </div>
          <div class="lesson-stage lecture-stage-grid">
            <div class="lesson-media">
              <img src="${escapeHtml(selectedLecture.image)}" alt="${escapeHtml(selectedLecture.alt)}" />
            </div>
            <div class="lesson-text-block">
              <div class="tag">${escapeHtml(selectedLecture.format)}</div>
              <p>${escapeHtml(selectedLecture.summary)}</p>
              <ul class="lesson-bullets">
                ${selectedLecture.bullets.map((bullet) => `<li>${escapeHtml(bullet)}</li>`).join("")}
              </ul>
            </div>
          </div>
          <div class="lesson-meta-bar">
            <span class="tag">${t("photoLesson")}</span>
            <span class="tag">${escapeHtml(selectedLecture.format)}</span>
            <span class="tag">${escapeHtml(selectedLecture.duration)}</span>
          </div>
          <div class="lesson-summary">
            <div>
              <h4 class="section-title">${t("lessonSummary")}</h4>
              <p class="muted">${escapeHtml(selectedLecture.summary)}</p>
            </div>
            <div class="scenario-card">
              <div class="mini-pill">${t("scenarioTitle")}</div>
              <p><strong>${t("scenarioPrompt")}:</strong> ${escapeHtml(selectedLecture.scenario)}</p>
              <p class="muted"><strong>${t("scenarioExample")}:</strong> ${escapeHtml(selectedLecture.modelAnswer)}</p>
            </div>
          </div>
          <div class="hero-actions">
            <button
              type="button"
              class="btn btn-primary"
              data-next-lesson="${selectedCourse.id}"
              ${isLastLesson ? "disabled" : ""}
            >
              ${t("nextLesson")}
            </button>
            <button type="button" class="btn btn-secondary" data-section-jump="practice">${t("openPractice")}</button>
          </div>
        </article>

        <aside class="panel lesson-sidebar">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("lessonContent")}</h3>
              <p class="muted">${t("allLessons")}</p>
            </div>
          </div>
          <div class="lesson-outline">
            ${selectedCourse.lectures
              .map(
                (lecture, index) => `
                  <button
                    type="button"
                    class="lesson-outline-item ${index === selectedLessonIndex ? "active" : ""}"
                    data-lesson-course="${selectedCourse.id}"
                    data-lesson-index="${index}"
                  >
                    <div class="lesson-outline-head">
                      <span class="task-check">${index + 1}</span>
                      <span class="lecture-status ${lecture.status}">
                        ${
                          lecture.status === "done"
                            ? "Аяқталды"
                            : lecture.status === "now"
                              ? "Қазір"
                              : "Келесі"
                        }
                      </span>
                    </div>
                    <strong>${escapeHtml(lecture.title)}</strong>
                    <div class="lecture-meta">${escapeHtml(lecture.format)} • ${escapeHtml(lecture.duration)}</div>
                  </button>
                `
              )
              .join("")}
          </div>
        </aside>
      </div>

      <div class="content-grid" style="margin-top: 20px;">
        <div class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("imageGallery")}</h3>
              <p class="muted">
                ${customCount > 0 ? `${customCount} қосымша сурет` : t("noCustomMedia")}
              </p>
            </div>
          </div>
          <div class="resource-grid">
            ${resources.map((resource) => renderResourceCard(resource)).join("")}
          </div>
          ${
            user.role === "admin"
              ? `
                <form id="resource-form" class="resource-form">
                  <div class="section-head" style="margin-top: 20px;">
                    <div>
                      <h4 class="section-title">${t("addMedia")}</h4>
                      <p class="muted">${t("addedByAdmin")}</p>
                    </div>
                  </div>
                  <div class="admin-form-grid">
                    <div class="field">
                      <label for="resource-course">${t("assignCourse")}</label>
                      <select id="resource-course" name="courseId">
                        ${courseCatalog
                          .map(
                            (course) => `
                              <option value="${course.id}" ${course.id === selectedCourse.id ? "selected" : ""}>
                                ${escapeHtml(course.title)}
                              </option>
                            `
                          )
                          .join("")}
                      </select>
                    </div>
                    <div class="field">
                      <label for="resource-title">${t("mediaName")}</label>
                      <input id="resource-title" name="title" required />
                    </div>
                  </div>
                  <div class="field">
                    <label for="resource-url">${t("mediaUrl")}</label>
                    <input id="resource-url" name="url" placeholder="https://..." required />
                  </div>
                  <button class="btn btn-primary" type="submit">${t("add")}</button>
                </form>
              `
              : ""
          }
        </div>
        <div class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("nextSteps")}</h3>
              <p class="muted">${t("currentLesson")}</p>
            </div>
          </div>
          <div class="timeline-grid">
            ${selectedCourse.tasks
              .map(
                (task, index) => `
                  <article class="task-card">
                    <div class="row-between">
                      <span class="task-check">${index + 1}</span>
                      <span class="tag">${task.due}</span>
                    </div>
                    <p><strong>${escapeHtml(task.title)}</strong></p>
                  </article>
                `
              )
              .join("")}
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderPracticeSection(user) {
  const courses = getCoursesForUser(user);
  const practiceCourse = getPracticeCourse(user);
  const questions = practiceCatalog[practiceCourse.id] || [];
  const currentQuestionIndex = getSelectedQuestionIndex(practiceCourse.id);
  const currentQuestion = questions[currentQuestionIndex];
  const questionKey = getAnswerKey(practiceCourse.id, currentQuestionIndex);
  const hasAnswered = Object.prototype.hasOwnProperty.call(appState.quizAnswers, questionKey);
  const selectedAnswer = hasAnswered ? appState.quizAnswers[questionKey] : null;
  const courseSummary = getQuizSummary([practiceCourse.id]);

  return `
    <section>
      <div class="panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">${t("quizHub")}</h2>
            <p class="muted">${t("chooseOption")}</p>
          </div>
          <div class="course-filter">
            ${courses
              .map(
                (course) => `
                  <button
                    type="button"
                    class="${course.id === practiceCourse.id ? "active" : ""}"
                    data-practice-course="${course.id}"
                  >
                    ${escapeHtml(course.title)}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
        <div class="practice-grid" style="margin-top: 20px;">
          <article class="panel quiz-card">
            <div class="row-between">
              <div class="mini-pill">
                ${t("questionLabel")} ${currentQuestionIndex + 1} / ${questions.length}
              </div>
              <span class="tag">${escapeHtml(practiceCourse.title)}</span>
            </div>
            <div class="lesson-media quiz-visual">
              <img src="${escapeHtml(currentQuestion.image)}" alt="${escapeHtml(currentQuestion.caption)}" />
            </div>
            <div class="quiz-visual-caption">
              <strong>${t("quizScenarioTitle")}</strong>
              <span>${escapeHtml(currentQuestion.caption)}</span>
            </div>
            <h3 class="course-title" style="margin-top: 18px;">${escapeHtml(currentQuestion.question)}</h3>
            <p class="muted">${t("quizSituationHint")}</p>
            <div class="quiz-options">
              ${currentQuestion.options
                .map((option, optionIndex) => {
                  let stateClass = "";
                  let prefix = `${optionIndex + 1}`;

                  if (hasAnswered) {
                    if (optionIndex === currentQuestion.correctIndex) {
                      stateClass = "correct";
                      prefix = "✔";
                    } else if (optionIndex === selectedAnswer) {
                      stateClass = "wrong";
                      prefix = "✖";
                    } else {
                      stateClass = "dim";
                    }
                  }

                  return `
                    <button
                      type="button"
                      class="quiz-option ${stateClass}"
                      data-practice-answer-course="${practiceCourse.id}"
                      data-practice-question="${currentQuestionIndex}"
                      data-practice-option="${optionIndex}"
                      ${hasAnswered ? "disabled" : ""}
                    >
                      <span class="quiz-option-mark">${prefix}</span>
                      <span>${escapeHtml(option)}</span>
                    </button>
                  `;
                })
                .join("")}
            </div>
            ${
              hasAnswered
                ? `
                  <div class="quiz-feedback ${selectedAnswer === currentQuestion.correctIndex ? "success" : "error"}">
                    <strong>${selectedAnswer === currentQuestion.correctIndex ? t("correctLabel") : t("wrongLabel")}</strong>
                    <p>${escapeHtml(currentQuestion.explanation)}</p>
                  </div>
                `
                : ""
            }
            <div class="hero-actions">
              ${
                hasAnswered && currentQuestionIndex < questions.length - 1
                  ? `<button class="btn btn-primary" type="button" data-next-question="${practiceCourse.id}">${t(
                      "nextQuestion"
                    )}</button>`
                  : ""
              }
              ${
                courseSummary.answered === questions.length
                  ? `<button class="btn btn-secondary" type="button" data-restart-quiz="${practiceCourse.id}">${t(
                      "retryQuiz"
                    )}</button>`
                  : ""
              }
            </div>
          </article>

          <aside class="panel quiz-sidebar">
            <div class="section-head">
              <div>
                <h3 class="section-title">${t("quizSituation")}</h3>
                <p class="muted">${escapeHtml(practiceCourse.description)}</p>
              </div>
            </div>
            <div class="quiz-stats-grid">
              <article class="timeline-item">
                <strong>${t("quizAnswered")}</strong>
                <p class="muted">${courseSummary.answered} / ${questions.length}</p>
              </article>
              <article class="timeline-item">
                <strong>${t("quizAccuracy")}</strong>
                <p class="muted">${courseSummary.accuracy}%</p>
              </article>
              <article class="timeline-item">
                <strong>${t("quizPoints")}</strong>
                <p class="muted">${courseSummary.points}</p>
              </article>
            </div>
            <div class="question-dots">
              ${questions
                .map((question, index) => {
                  const answerKey = getAnswerKey(practiceCourse.id, index);
                  const answered = Object.prototype.hasOwnProperty.call(appState.quizAnswers, answerKey);
                  const correct = answered && appState.quizAnswers[answerKey] === question.correctIndex;
                  return `
                    <button
                      type="button"
                      class="question-dot ${index === currentQuestionIndex ? "active" : ""} ${answered ? (correct ? "correct" : "wrong") : ""}"
                      data-practice-jump-course="${practiceCourse.id}"
                      data-practice-jump-index="${index}"
                    >
                      ${index + 1}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </aside>
        </div>
      </div>

    </section>
  `;
}

function renderGestureSection(user) {
  const item = getCurrentGestureItem();
  const summary = getGestureSummary();
  const answered = Object.prototype.hasOwnProperty.call(appState.gestureAnswers, item.id);
  const selected = answered ? appState.gestureAnswers[item.id] : null;
  const isCorrect = answered ? selected === item.correctValue : false;
  const cameraStateClass = answered ? (isCorrect ? "is-correct" : "is-wrong") : "";

  return `
    <section>
      <div class="panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">${t("gesturePageTitle")}</h2>
            <p class="muted">${t("gesturePageSubtitle")}</p>
          </div>
        </div>
      </div>

      <div class="panel gesture-panel" style="margin-top: 20px;">
      <div class="section-head">
        <div>
          <h3 class="section-title">${t("gestureTitle")}</h3>
          <p class="muted">${t("gestureSubtitle")}</p>
        </div>
        <div class="hero-actions gesture-control-row">
          <button
            class="btn btn-primary"
            type="button"
            data-gesture-toggle-camera
            ${appState.gestureLoading ? "disabled" : ""}
          >
            ${appState.gestureCameraActive ? t("disableCamera") : t("enableCamera")}
          </button>
          ${
            summary.answered === summary.total
              ? `<button class="btn btn-secondary" type="button" data-gesture-restart>${t("gestureRestart")}</button>`
              : ""
          }
        </div>
      </div>

      <div class="gesture-instructions">
        <div class="gesture-hint-card">
          <strong>${t("gestureMoveRight")}</strong>
          <span>${t("gestureInstructionRight")}</span>
        </div>
        <div class="gesture-hint-card">
          <strong>${t("gestureMoveLeft")}</strong>
          <span>${t("gestureInstructionLeft")}</span>
        </div>
        <div class="gesture-hint-card">
          <strong>${t("result")}</strong>
          <span>${summary.correct} / ${summary.answered} • ${summary.accuracy}%</span>
        </div>
      </div>

      <div class="gesture-stack">
        <div class="gesture-main-layout">
          <div class="gesture-content-column">
            <div class="gesture-question-shell">
              <div class="mini-pill">${t("questionLabel")} ${appState.gestureQuestionIndex + 1} / ${gestureCatalog.length}</div>
              <h3>${escapeHtml(item.statement)}</h3>
              <p class="muted">${escapeHtml(item.caption)}</p>
              <div class="gesture-question-visual">
                <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.caption)}" />
              </div>
            </div>

            <div class="gesture-answer-row">
              <button
                type="button"
                class="gesture-answer-card ${selected === true ? (isCorrect ? "correct" : "wrong") : ""}"
                data-gesture-answer="true"
                ${answered ? "disabled" : ""}
              >
                <span class="gesture-answer-icon">✔️</span>
                <div>
                  <strong>${t("gestureYes")}</strong>
                  <span>${t("gestureInstructionRight")}</span>
                </div>
              </button>
              <button
                type="button"
                class="gesture-answer-card ${selected === false ? (!isCorrect ? "wrong" : "correct") : ""}"
                data-gesture-answer="false"
                ${answered ? "disabled" : ""}
              >
                <span class="gesture-answer-icon">❌</span>
                <div>
                  <strong>${t("gestureNo")}</strong>
                  <span>${t("gestureInstructionLeft")}</span>
                </div>
              </button>
            </div>

            ${
              answered
                ? `
                  <div class="quiz-feedback ${isCorrect ? "success" : "error"}">
                    <strong>${appState.gestureFeedback || (isCorrect ? t("gestureCorrect") : t("gestureWrong"))}</strong>
                    <p>${escapeHtml(item.explanation)}</p>
                  </div>
                `
                : ""
            }

            <div class="hero-actions">
              ${
                answered && appState.gestureQuestionIndex < gestureCatalog.length - 1
                  ? `<button class="btn btn-primary" type="button" data-gesture-next>${t("gestureNext")}</button>`
                  : ""
              }
              ${
                answered && appState.gestureQuestionIndex === gestureCatalog.length - 1
                  ? `<span class="tag">${t("gestureCompleted")}</span>`
                  : ""
              }
            </div>
          </div>

          <div class="gesture-camera-column">
            <div class="gesture-camera-box ${cameraStateClass}">
              <div class="gesture-camera-surface">
                ${
                  appState.gestureCameraActive
                    ? `<video id="gesture-video" class="gesture-camera" autoplay playsinline muted></video>`
                    : `<div class="gesture-empty-camera">
                        <strong>${t("cameraOffState")}</strong>
                        <p>${t("gestureManualHint")}</p>
                      </div>`
                }
              </div>
            </div>

            <div class="gesture-status-line ${appState.gestureError ? "error" : ""}">
              ${escapeHtml(appState.gestureError || appState.gestureStatus || (appState.gestureCameraActive ? t("gestureWaiting") : t("cameraOffState")))}
            </div>
          </div>
        </div>
      </div>
      </div>
    </section>
  `;
}

function renderChatbotSection() {
  ensureChatbotMessages();
  const promptSuggestions = getChatbotPromptSuggestions();
  const capabilityTags = [
    "lesson plan",
    "mini-quiz",
    "rubric",
    "prompt",
    "comparison",
    "scenario",
    "supportive reply",
    "teacher script",
  ];

  return `
    <section>
      <div class="panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">${t("chatbotTitle")}</h2>
            <p class="muted">${t("chatbotSubtitle")}</p>
          </div>
        </div>
      </div>

      <div class="content-grid chatbot-layout" style="margin-top: 20px; grid-template-columns: 1fr;">
        <article class="panel chatbot-main">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("chatbotBotLabel")}</h3>
              <p class="muted">${t("chatbotPromptUse")}</p>
            </div>
          </div>
          <div class="chatbot-helper-card">
            <div>
              <strong>${t("chatbotReadyPrompts")}</strong>
              <p class="muted">${t("chatbotPromptHint")}</p>
            </div>
            <div class="chatbot-capability-row">
              <span class="chatbot-capability-label">${t("chatbotCanHelpWith")}:</span>
              ${capabilityTags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="chatbot-prompt-grid">
              ${promptSuggestions
                .map(
                  (prompt) => `
                    <button type="button" class="chatbot-prompt-chip" data-chatbot-prompt="${escapeHtml(prompt)}">
                      ${escapeHtml(prompt)}
                    </button>
                  `
                )
                .join("")}
            </div>
          </div>
          <div class="chatbot-thread">
            ${appState.chatbotMessages.length
              ? appState.chatbotMessages
                  .map(
                    (message) => `
                      <article class="chat-message ${message.role}">
                        <div class="chat-message-label">${
                          message.role === "assistant" ? t("chatbotBotLabel") : t("chatbotUserLabel")
                        }</div>
                        <div class="chat-message-body">
                          ${renderChatMessageText(message.text)}
                        </div>
                      </article>
                    `
                  )
                  .join("")
              : `<div class="empty-state"><strong>${t("chatbotEmpty")}</strong></div>`}
          </div>
          <form id="chatbot-form" class="chatbot-form">
            <div class="field">
              <label for="chatbot-input">${t("chatbotSubtitle")}</label>
              <textarea
                id="chatbot-input"
                name="question"
                rows="4"
                placeholder="${t("chatbotInputPlaceholder")}"
              >${escapeHtml(appState.chatbotInput)}</textarea>
              <div class="field-hint chatbot-enter-hint">${t("chatbotEnterHint")}</div>
            </div>
            <div class="hero-actions">
              <button type="submit" class="btn btn-primary">${t("chatbotSend")}</button>
            </div>
          </form>
        </article>
      </div>
    </section>
  `;
}

function renderAnalyticsSection(user, data) {
  const courses = getCoursesForUser(user);
  const average = getAverageProgress(user);
  const quizSummary = getQuizSummary(courses.map((course) => course.id));
  const gestureSummary = getGestureSummary();
  const eligibleUsers = data.users.filter((entry) => getAverageProgress(entry) >= 80).length;
  const engagementRate =
    user.role === "admin"
      ? Math.round(
          (data.users.filter((entry) => entry.role === "participant" && entry.access === "active").length /
            Math.max(1, data.users.filter((entry) => entry.role === "participant").length)) *
            100
        )
      : Math.round((average + quizSummary.accuracy + gestureSummary.accuracy) / 3 || 0);

  return `
    <section>
      <div class="analytics-hero-grid">
        <article class="panel progress-ring-card">
          <div class="progress-ring-wrap">
            <div class="radial-progress" style="--value: ${average}">
              <div>
                <strong>${average}%</strong>
                <span>${t("completion")}</span>
              </div>
            </div>
            <div>
              <h2 class="section-title">${user.role === "admin" ? t("groupOverview") : t("yourProgress")}</h2>
              <p class="muted">${t("courseCompletedText", { value: average })}</p>
              <div class="analytics-kpis">
                <div class="timeline-item">
                  <strong>${t("lecturesCompleted")}</strong>
                  <p class="muted">${getCompletedLectures(user)} / ${getTotalLectures(user)}</p>
                </div>
                <div class="timeline-item">
                  <strong>${t("quizAccuracy")}</strong>
                  <p class="muted">${quizSummary.accuracy}%</p>
                </div>
                <div class="timeline-item">
                  <strong>${t("engagementRate")}</strong>
                  <p class="muted">${engagementRate}%</p>
                </div>
              </div>
            </div>
          </div>
        </article>

        <article class="panel chart-card">
          <div class="section-head">
            <div>
              <h2 class="section-title">${t("analyticsBoard")}</h2>
              <p class="muted">Тест, қимыл және курс прогресі</p>
            </div>
            <span class="tag">${quizSummary.points} ${t("quizPoints")}</span>
          </div>
          <div class="chart-bars">
            ${courses
              .map(
                (course) => `
                  <div class="chart-row">
                    <span>${escapeHtml(course.title)}</span>
                    <div class="chart-track"><span style="width: ${user.progress[course.id] || 0}%"></span></div>
                    <strong>${user.progress[course.id] || 0}%</strong>
                  </div>
                `
              )
              .join("")}
            <div class="chart-row">
              <span>${t("quizAccuracy")}</span>
              <div class="chart-track"><span style="width: ${quizSummary.accuracy}%"></span></div>
              <strong>${quizSummary.accuracy}%</strong>
            </div>
            <div class="chart-row">
              <span>Қимыл</span>
              <div class="chart-track"><span style="width: ${gestureSummary.accuracy}%"></span></div>
              <strong>${gestureSummary.accuracy}%</strong>
            </div>
            <div class="chart-row">
              <span>${t("eligibleUsers")}</span>
              <div class="chart-track"><span style="width: ${Math.min(100, eligibleUsers * 20)}%"></span></div>
              <strong>${eligibleUsers}</strong>
            </div>
          </div>
        </article>
      </div>

      ${
        user.role === "admin"
          ? renderAdminSection(data)
          : `
            <div class="panel" style="margin-top: 20px;">
              <div class="section-head">
                <div>
                  <h3 class="section-title">${t("monitor")}</h3>
                  <p class="muted">${t("participantHint")}</p>
                </div>
              </div>
            </div>
          `
      }
    </section>
  `;
}

function renderAdminSection(data) {
  const participants = data.users.filter((entry) => entry.role === "participant");

  return `
    <div class="admin-grid" style="margin-top: 20px;">
      <section class="panel">
        <div class="section-head">
          <div>
            <h3 class="section-title">${t("usersOverview")}</h3>
            <p class="muted">${t("monitor")}</p>
          </div>
          <span class="tag">${participants.length}</span>
        </div>
        <div class="table">
          <div class="table-head">
            <span>${t("participantName")}</span>
            <span>${t("role")}</span>
            <span>${t("access")}</span>
            <span>${t("completion")}</span>
            <span>${t("lastActivity")}</span>
          </div>
          ${participants
            .map(
              (participant) => `
                <div class="table-row">
                  <div>
                    <div class="table-cell-label">${t("participantName")}</div>
                    <div class="table-user">
                      <div class="avatar">${initials(participant.name)}</div>
                      <div>
                        <strong>${escapeHtml(participant.name)}</strong>
                        <div class="list-line">@${escapeHtml(participant.username)}</div>
                      </div>
                    </div>
                  </div>
                  <div>
                    <div class="table-cell-label">${t("role")}</div>
                    <span>${t("learner")}</span>
                  </div>
                  <div>
                    <div class="table-cell-label">${t("access")}</div>
                    <select class="inline-select" data-user-access="${participant.id}">
                      <option value="active" ${participant.access === "active" ? "selected" : ""}>${t("active")}</option>
                      <option value="limited" ${participant.access === "limited" ? "selected" : ""}>${t("limited")}</option>
                      <option value="suspended" ${participant.access === "suspended" ? "selected" : ""}>${t("suspended")}</option>
                    </select>
                  </div>
                  <div>
                    <div class="table-cell-label">${t("completion")}</div>
                    <strong>${getAverageProgress(participant)}%</strong>
                  </div>
                  <div>
                    <div class="table-cell-label">${t("lastActivity")}</div>
                    <span>${formatDate(participant.lastActive)}</span>
                  </div>
                </div>
              `
            )
            .join("")}
        </div>
      </section>

      <section class="panel">
        <div class="section-head">
          <div>
            <h3 class="section-title">${t("addParticipant")}</h3>
            <p class="muted">${t("accountCreated")}</p>
          </div>
        </div>
        <form id="participant-form" class="admin-form">
          <div class="admin-form-grid">
            <div class="field">
              <label for="participant-name">${t("participantName")}</label>
              <input id="participant-name" name="name" required />
            </div>
            <div class="field">
              <label for="participant-course">${t("assignCourse")}</label>
              <select id="participant-course" name="courseId">
                ${courseCatalog
                  .map((course) => `<option value="${course.id}">${escapeHtml(course.title)}</option>`)
                  .join("")}
              </select>
            </div>
          </div>
          <div class="admin-form-grid">
            <div class="field">
              <label for="participant-username">${t("newUsername")}</label>
              <input id="participant-username" name="username" required />
            </div>
            <div class="field">
              <label for="participant-password">${t("newPassword")}</label>
              <input id="participant-password" name="password" required />
            </div>
          </div>
          <button class="btn btn-primary" type="submit">${t("save")}</button>
        </form>
      </section>
    </div>
  `;
}

function renderCertificateSection(user, data) {
  const selectedCourse = getSelectedCourseForUser(user);
  const courseProgress = user.progress[selectedCourse.id] || 0;
  const ready = courseProgress >= 80;
  const issuedDate = formatDate(new Date().toISOString());
  const readyUsers = data.users.filter((entry) => (entry.progress[selectedCourse.id] || 0) >= 80);

  return `
    <section>
      <div class="panel">
        <div class="section-head">
          <div>
            <h2 class="section-title">${t("certificateBoard")}</h2>
            <p class="muted">${t("certificateHint")}</p>
          </div>
          <div class="course-filter">
            ${getCoursesForUser(user)
              .map(
                (course) => `
                  <button type="button" class="${course.id === selectedCourse.id ? "active" : ""}" data-course="${course.id}">
                    ${escapeHtml(course.title)}
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
      </div>

      <div class="certificate-grid">
        <article class="certificate-preview">
          <div class="certificate-label">Оқу сертификаты</div>
          <div class="mini-pill">${ready ? t("certificateReady") : t("certificateLocked")}</div>
          <h2 class="certificate-name">${escapeHtml(user.name)}</h2>
          <p class="muted">
            ${t("readyFor")} ${escapeHtml(selectedCourse.title)} • ${t("completion")}: ${courseProgress}%
          </p>
          <div class="certificate-footer">
            <div>
              <strong>${t("issueDate")}</strong>
              <div class="muted">${issuedDate}</div>
            </div>
            <div>
              <strong>${t("certificateCourse")}</strong>
              <div class="muted">${escapeHtml(selectedCourse.title)}</div>
            </div>
          </div>
        </article>

        <article class="panel">
          <div class="section-head">
            <div>
              <h3 class="section-title">${t("selectedCourse")}</h3>
              <p class="muted">${escapeHtml(selectedCourse.description)}</p>
            </div>
            <span class="tag">${courseProgress}%</span>
          </div>
          <div class="timeline-grid">
            <article class="timeline-item">
              <strong>${ready ? t("certificateReady") : t("certificateLocked")}</strong>
              <p class="muted">${t("completion")}: ${courseProgress}%</p>
            </article>
            <article class="timeline-item">
              <strong>${t("eligibleUsers")}</strong>
              <p class="muted">${readyUsers.map((entry) => escapeHtml(entry.name)).join(", ") || "Әзірге жоқ"}</p>
            </article>
          </div>
          <div style="margin-top: 20px;">
            <button class="btn btn-primary" type="button" data-action="download-pdf" ${ready ? "" : "disabled"}>
              ${t("downloadPdf")}
            </button>
            <p class="muted" style="margin-top: 12px;">${t("saveAsPdfHint")}</p>
          </div>
        </article>
      </div>
    </section>
  `;
}

function renderApp() {
  document.documentElement.lang = "kk";
  document.title = t("appTitle");

  const data = getData();
  const user = getCurrentUser(data);
  const root = document.getElementById("app");

  unmountPresentationModule();

  if (!user) {
    releaseGestureCamera(true);
    renderLogin();
    bindLoginEvents();
    return;
  }

  if (appState.activeSection !== "gesture") {
    releaseGestureCamera(true);
  } else {
    pauseGestureAnalysis();
  }

  if (isSuspendedUser(user)) {
    root.innerHTML = `
      <div class="page-shell">
        <div class="app-layout">
          ${renderSidebar(user)}
          <main class="main-content">
            ${renderTopbar(user)}
            ${renderAccessNotice(t("suspendedAccessTitle"), t("suspendedAccessBody"))}
          </main>
        </div>
      </div>
    `;
    bindAppEvents(user);
    return;
  }

  const sectionRenderers = {
    dashboard: renderDashboardSection(user, data),
    presentation: renderPresentationSection(user),
    courses: renderCoursesSection(user, data),
    practice: isSectionBlocked(user, "practice")
      ? renderAccessNotice(t("access"), t("limitedAccessNotice"))
      : renderPracticeSection(user),
    analytics: renderAnalyticsSection(user, data),
    certificate: isSectionBlocked(user, "certificate")
      ? renderAccessNotice(t("access"), t("limitedAccessNotice"))
      : renderCertificateSection(user, data),
    gesture: renderGestureSection(user),
    chatbot: renderChatbotSection(),
  };

  root.innerHTML = `
    <div class="page-shell">
      <div class="app-layout">
        ${renderSidebar(user)}
        <main class="main-content">
          ${renderTopbar(user)}
          ${
            appState.globalMessage
              ? `<div class="message ${appState.globalMessageType}">${escapeHtml(appState.globalMessage)}</div>`
              : ""
          }
          ${sectionRenderers[appState.activeSection]}
        </main>
      </div>
    </div>
  `;

  bindAppEvents(user);

  if (appState.activeSection === "gesture" && appState.gestureCameraActive) {
    mountGestureCamera();
  }

  if (appState.activeSection === "chatbot") {
    syncChatbotThreadToBottom();
  }

  if (appState.activeSection === "presentation") {
    mountPresentationModule(user);
  }
}

function bindLoginEvents() {
  const loginForm = document.getElementById("login-form");
  const registerForm = document.getElementById("register-form");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = getData();
      const formData = new FormData(loginForm);
      const username = normalizeUsername(formData.get("username"));
      const password = String(formData.get("password") || "").trim();
      const user = data.users.find(
        (entry) => normalizeUsername(entry.username) === username && entry.password === password
      );

      if (!user) {
        appState.loginMessage = t("invalidLogin");
        renderApp();
        return;
      }

      if (isSuspendedUser(user)) {
        appState.loginMessage = t("accessDeniedLogin");
        renderApp();
        return;
      }

      user.lastActive = new Date().toISOString();
      saveData(data);
      appState.loginMessage = "";
      appState.activeSection = "dashboard";
      setCurrentUserId(user.id);
      renderApp();
    });
  }

  if (!registerForm) {
    return;
  }

  registerForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = getData();
    const formData = new FormData(registerForm);
    const name = String(formData.get("name") || "").trim();
    const username = normalizeUsername(formData.get("username"));
    const password = String(formData.get("password") || "").trim();
    const confirmPassword = String(formData.get("confirmPassword") || "").trim();

    if (name.length < 2) {
      appState.loginMessage = t("invalidFullName");
      renderApp();
      return;
    }

    if (username.length < 3) {
      appState.loginMessage = t("invalidUsernameLength");
      renderApp();
      return;
    }

    if (password.length < 4) {
      appState.loginMessage = t("invalidPasswordLength");
      renderApp();
      return;
    }

    if (password !== confirmPassword) {
      appState.loginMessage = t("passwordMismatch");
      renderApp();
      return;
    }

    if (data.users.some((entry) => normalizeUsername(entry.username) === username)) {
      appState.loginMessage = t("duplicateUsername");
      renderApp();
      return;
    }

    const newUser = buildParticipantUser({
      name,
      username,
      password,
      courseIds: courseCatalog.map((course) => course.id),
      score: 0,
    });

    data.users.push(newUser);
    saveData(data);
    appState.loginMessage = "";
    appState.activeSection = "dashboard";
    setCurrentUserId(newUser.id);
    setGlobalMessage(t("registrationSuccess"));
    renderApp();
  });
}

function bindAppEvents(user) {
  document.querySelectorAll("[data-section]").forEach((button) => {
    button.addEventListener("click", () => {
      if (isSectionBlocked(user, button.dataset.section)) {
        setGlobalMessage(t("limitedAccessNotice"), "error");
        renderApp();
        return;
      }

      clearGlobalMessage();
      appState.activeSection = button.dataset.section;
      renderApp();
    });
  });

  document.querySelectorAll("[data-section-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      clearGlobalMessage();
      appState.activeSection = button.dataset.sectionJump;
      renderApp();
    });
  });

  document.querySelectorAll("[data-course]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedCourseId = button.dataset.course;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-presentation-course]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedPresentationCourseId = button.dataset.presentationCourse;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-start-course]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedCourseId = button.dataset.startCourse;
      appState.selectedPracticeCourseId = button.dataset.startCourse;
      appState.activeSection = "courses";
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-lesson-course][data-lesson-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.lessonCourse;
      const lessonIndex = Number(button.dataset.lessonIndex);
      appState.selectedCourseId = courseId;
      appState.selectedLessonIndexByCourse[courseId] = lessonIndex;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-next-lesson]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.nextLesson;
      const course = getCourse(courseId);
      const nextIndex = Math.min(getSelectedLessonIndex(course) + 1, course.lectures.length - 1);
      appState.selectedLessonIndexByCourse[courseId] = nextIndex;
      updateCurrentUserProgress(courseId, 3, 1);
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-practice-course]").forEach((button) => {
    button.addEventListener("click", () => {
      appState.selectedPracticeCourseId = button.dataset.practiceCourse;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-practice-jump-course][data-practice-jump-index]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.practiceJumpCourse;
      const questionIndex = Number(button.dataset.practiceJumpIndex);
      appState.selectedPracticeCourseId = courseId;
      appState.selectedQuestionIndexByCourse[courseId] = questionIndex;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-practice-answer-course]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.practiceAnswerCourse;
      const questionIndex = Number(button.dataset.practiceQuestion);
      const optionIndex = Number(button.dataset.practiceOption);
      const questions = practiceCatalog[courseId] || [];
      const question = questions[questionIndex];
      const answerKey = getAnswerKey(courseId, questionIndex);

      if (!question || Object.prototype.hasOwnProperty.call(appState.quizAnswers, answerKey)) {
        return;
      }

      appState.quizAnswers[answerKey] = optionIndex;
      if (optionIndex === question.correctIndex) {
        updateCurrentUserProgress(courseId, 2, 1);
      }

      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-next-question]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.nextQuestion;
      const currentIndex = getSelectedQuestionIndex(courseId);
      appState.selectedQuestionIndexByCourse[courseId] = currentIndex + 1;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-restart-quiz]").forEach((button) => {
    button.addEventListener("click", () => {
      const courseId = button.dataset.restartQuiz;
      const questions = practiceCatalog[courseId] || [];
      questions.forEach((question, index) => {
        delete appState.quizAnswers[getAnswerKey(courseId, index)];
      });
      appState.selectedQuestionIndexByCourse[courseId] = 0;
      clearGlobalMessage();
      renderApp();
    });
  });

  document.querySelectorAll("[data-gesture-toggle-camera]").forEach((button) => {
    button.addEventListener("click", () => {
      if (appState.gestureCameraActive) {
        stopGestureCamera();
      } else {
        startGestureCamera();
      }
    });
  });

  document.querySelectorAll("[data-gesture-answer]").forEach((button) => {
    button.addEventListener("click", () => {
      submitGestureAnswer(button.dataset.gestureAnswer === "true");
    });
  });

  document.querySelectorAll("[data-gesture-next]").forEach((button) => {
    button.addEventListener("click", () => {
      goToNextGestureQuestion();
    });
  });

  document.querySelectorAll("[data-gesture-restart]").forEach((button) => {
    button.addEventListener("click", () => {
      restartGestureQuiz();
    });
  });

  document.querySelectorAll("[data-chatbot-prompt]").forEach((button) => {
    button.addEventListener("click", () => {
      submitChatbotQuestion(button.dataset.chatbotPrompt || "");
    });
  });

  const chatbotInput = document.getElementById("chatbot-input");
  if (chatbotInput) {
    chatbotInput.addEventListener("input", () => {
      appState.chatbotInput = chatbotInput.value;
    });

    chatbotInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        submitChatbotQuestion(chatbotInput.value);
      }
    });
  }

  const chatbotForm = document.getElementById("chatbot-form");
  if (chatbotForm) {
    chatbotForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(chatbotForm);
      const question = String(formData.get("question") || "");
      submitChatbotQuestion(question);
    });
  }

  document.querySelector('[data-action="logout"]')?.addEventListener("click", () => {
    releaseGestureCamera(true);
    setCurrentUserId("");
    clearGlobalMessage();
    renderApp();
  });

  document.querySelector('[data-action="download-pdf"]')?.addEventListener("click", () => {
    downloadCertificatePdf(user, getSelectedCourseForUser(user));
    setGlobalMessage("PDF сертификат дайындалды.");
    renderApp();
  });

  if (user.role === "admin") {
    bindAdminEvents();
  }
}

function bindAdminEvents() {
  const participantForm = document.getElementById("participant-form");
  if (participantForm) {
    participantForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = getData();
      const formData = new FormData(participantForm);
      const name = String(formData.get("name") || "").trim();
      const username = normalizeUsername(formData.get("username"));
      const password = String(formData.get("password") || "").trim();
      const courseId = String(formData.get("courseId") || "").trim();

      if (data.users.some((entry) => normalizeUsername(entry.username) === username)) {
        setGlobalMessage(t("duplicateUsername"), "error");
        renderApp();
        return;
      }

      data.users.push(
        buildParticipantUser({
          name,
          username,
          password,
          courseIds: [courseId],
          progress: { [courseId]: 12 },
          score: 70,
        })
      );

      saveData(data);
      setGlobalMessage(t("userAdded"));
      renderApp();
    });
  }

  document.querySelectorAll("[data-user-access]").forEach((select) => {
    select.addEventListener("change", () => {
      const data = getData();
      const user = data.users.find((entry) => entry.id === select.dataset.userAccess);
      if (!user) {
        return;
      }
      user.access = select.value;
      saveData(data);
      setGlobalMessage(t("accessUpdated"));
      renderApp();
    });
  });

  const resourceForm = document.getElementById("resource-form");
  if (resourceForm) {
    resourceForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = getData();
      const formData = new FormData(resourceForm);
      data.customResources.push({
        id: `resource-${Date.now()}`,
        courseId: String(formData.get("courseId") || ""),
        title: String(formData.get("title") || ""),
        description: t("addedByAdmin"),
        url: String(formData.get("url") || ""),
      });
      saveData(data);
      setGlobalMessage(t("mediaAdded"));
      appState.selectedCourseId = String(formData.get("courseId") || appState.selectedCourseId);
      renderApp();
    });
  }
}

function iconDashboard() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="8" height="8" rx="2"></rect>
      <rect x="13" y="3" width="8" height="5" rx="2"></rect>
      <rect x="13" y="10" width="8" height="11" rx="2"></rect>
      <rect x="3" y="13" width="8" height="8" rx="2"></rect>
    </svg>
  `;
}

function iconPresentation() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 4h16v11H4z"></path>
      <path d="M12 15v5"></path>
      <path d="M8 20h8"></path>
      <path d="M8 8h8"></path>
      <path d="M8 11h5"></path>
    </svg>
  `;
}

function iconCourses() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
    </svg>
  `;
}

function iconPractice() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M9 11l3 3L22 4"></path>
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
    </svg>
  `;
}

function iconAnalytics() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 3v18h18"></path>
      <path d="M7 14l4-4 3 3 5-7"></path>
    </svg>
  `;
}

function iconCertificate() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="8" r="6"></circle>
      <path d="M8.21 13.89L7 22l5-3 5 3-1.21-8.12"></path>
    </svg>
  `;
}

function iconGesture() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M8 11V5a1 1 0 0 1 2 0v5"></path>
      <path d="M12 10V4a1 1 0 0 1 2 0v6"></path>
      <path d="M16 11V6a1 1 0 0 1 2 0v8"></path>
      <path d="M4 13.5a1.5 1.5 0 0 1 3 0V15"></path>
      <path d="M7 15V9a1 1 0 0 1 2 0v6"></path>
      <path d="M18 14.5c0 3.6-2.4 6.5-6 6.5-2.8 0-5.2-1.8-5.8-4.5"></path>
    </svg>
  `;
}

function iconChatbot() {
  return `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M7 10h10"></path>
      <path d="M7 14h6"></path>
      <path d="M5 19l-2 2V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5z"></path>
    </svg>
  `;
}

function iconSearch() {
  return `
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="8"></circle>
      <path d="M21 21l-4.35-4.35"></path>
    </svg>
  `;
}

renderApp();
