export type SupportedLanguage = 'en' | 'fr' | 'ar';

export interface LanguageOption {
  code: SupportedLanguage;
  label: string;
  nativeLabel: string;
  flag: string;
  dir: 'ltr' | 'rtl';
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', label: 'English', nativeLabel: 'English', flag: '🇬🇧', dir: 'ltr' },
  { code: 'fr', label: 'French', nativeLabel: 'Français', flag: '🇫🇷', dir: 'ltr' },
  { code: 'ar', label: 'Arabic', nativeLabel: 'العربية', flag: '🇹🇳', dir: 'rtl' },
];

export interface TranslationDictionary {
  brand: {
    name: string;
    slogan: string;
    identity: string;
  };
  nav: {
    home: string;
    about: string;
    projects: string;
    skills: string;
    contact: string;
    portfolio: string;
    dashboard: string;
    editName: string;
    myProjects: string;
    enterMySpace: string;
    mySpace: string;
    logout: string;
    languageLabel: string;
  };
  hero: {
    eyebrow: string;
    headline: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    welcomeBack: string;
    openDashboard: string;
    personalizePrompt: string;
    photoLabel: string;
    photoTitle: string;
    photoHint: string;
  };
  about: {
    kicker: string;
    statement: string;
    subtext: string;
    pillars: Array<{
      title: string;
      detail: string;
    }>;
  };
  projects: {
    kicker: string;
    comingNextTitle: string;
    comingNextDescription: string;
    visionViewportLabel: string;
    visionDragHint: string;
    visionPillars: Array<{
      label: string;
      value: string;
    }>;
    heading: string;
    subheading: string;
    filterAll: string;
    viewDetails: string;
    backToProjects: string;
    notFoundTitle: string;
    notFoundDesc: string;
    technologiesHeading: string;
    overviewHeading: string;
    githubLabel: string;
    liveDemoLabel: string;
    saveLocal: string;
    savedLocal: string;
    enterToSave: string;
    savedToast: string;
    removedToast: string;
    statuses: {
      'In Development': string;
      Completed: string;
      Planned: string;
    };
  };
  skills: {
    kicker: string;
    heading: string;
    subheading: string;
    categories: Array<{
      id: string;
      name: string;
      items: string[];
    }>;
  };
  contact: {
    kicker: string;
    heading: string;
    subheading: string;
    emailLabel: string;
    emailNote: string;
    socialsLabel: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      subjectLabel: string;
      subjectPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      submit: string;
      readyMessage: string;
      sendEmailApp: string;
    };
  };
  welcome: {
    headline: string;
    subtitle: string;
    inputLabel: string;
    inputPlaceholder: string;
    submitButton: string;
    backToPortfolio: string;
    validationEmpty: string;
    validationTooLong: string;
    validationInvalidEmailPrefix: string;
  };
  dashboard: {
    kicker: string;
    welcomePrefix: string;
    localNotice: string;
    explorePortfolio: string;
    logout: string;
    profileTitle: string;
    enteredNameLabel: string;
    savedCountLabel: string;
    editNameButton: string;
    saveNameButton: string;
    cancelButton: string;
    nameUpdatedToast: string;
    myProjectsTitle: string;
    manageProjects: string;
    openProject: string;
    emptyProjectsTitle: string;
    emptyProjectsDesc: string;
    photoTitle: string;
    photoCaption: string;
    editPageTitle: string;
    editPageDesc: string;
    backToOverview: string;
    workspaceTitle: string;
    workspaceDesc: string;
    bookmarksTitle: string;
    noBookmarksTitle: string;
    noBookmarksDesc: string;
    catalogTitle: string;
    removeBookmark: string;
    saveBookmark: string;
    savedBadge: string;
    mobileGreeting: string;
  };
  validation: {
    nameRequired: string;
    nameMin: string;
    nameMax: string;
    emailRequired: string;
    emailInvalid: string;
    subjectRequired: string;
    subjectLength: string;
    messageRequired: string;
    messageMin: string;
    messageMax: string;
  };
  footer: {
    rights: string;
  };
}

export const TRANSLATIONS: Record<SupportedLanguage, TranslationDictionary> = {
  en: {
    brand: {
      name: 'YASSIN PROJECTS',
      slogan: 'Turning Ideas Into Reality.',
      identity:
        'A personal digital studio focused on web development, software, robotics and creative technology.',
    },
    nav: {
      home: 'Home',
      about: 'About',
      projects: 'Projects',
      skills: 'Skills',
      contact: 'Contact',
      portfolio: 'Portfolio',
      dashboard: 'Dashboard',
      editName: 'Edit Name',
      myProjects: 'My Projects',
      enterMySpace: 'Enter My Space',
      mySpace: 'My Space',
      logout: 'Logout',
      languageLabel: 'Select language',
    },
    hero: {
      eyebrow: 'YASSIN PROJECTS · TURNING IDEAS INTO REALITY',
      headline: 'Building Beyond Limits.',
      description: 'Technology, creativity and ideas turned into reality.',
      primaryCta: "What's Coming Next",
      secondaryCta: 'Enter My Space',
      welcomeBack: 'Welcome back,',
      openDashboard: 'Open Dashboard',
      personalizePrompt: 'Personalize your visit',
      photoLabel: 'Personal Portrait',
      photoTitle: 'Yassin',
      photoHint: 'Reserved space for your real photograph',
    },
    about: {
      kicker: 'About',
      statement: "I'm a student developer passionate about technology, software and robotics.",
      subtext:
        'I build interactive web experiences, practical software tools, and hardware prototypes with clean engineering and purposeful design.',
      pillars: [
        {
          title: 'Web & Software',
          detail: 'Fast, responsive interfaces built with React, TypeScript, and modern architecture.',
        },
        {
          title: 'Robotics',
          detail: 'Mechatronic prototypes, sensors, and interactive systems connecting physical and digital worlds.',
        },
        {
          title: 'Creative Tech',
          detail: 'Lightweight 3D visuals and smooth motion crafted for everyday devices.',
        },
      ],
    },
    projects: {
      kicker: 'Projects',
      comingNextTitle: "What's Coming Next",
      comingNextDescription: 'New ideas are taking shape. Real projects will be revealed here soon.',
      visionViewportLabel: 'Creativity & Future Vision',
      visionDragHint: 'Drag to rotate 360°',
      visionPillars: [
        { label: 'Focus', value: 'Creativity, engineering, and thoughtful execution' },
        { label: 'Approach', value: 'Build real work first, publish only when ready' },
        { label: 'Architecture', value: 'Ready to showcase projects with live links and source code' },
      ],
      heading: 'Selected Studio Work',
      subheading: 'Published builds from Yassin Projects.',
      filterAll: 'All',
      viewDetails: 'View Project',
      backToProjects: "Back to What's Coming Next",
      notFoundTitle: 'No Project Found',
      notFoundDesc: 'New ideas are taking shape. Real projects will be revealed here soon.',
      technologiesHeading: 'Technologies',
      overviewHeading: 'Project Overview',
      githubLabel: 'GitHub',
      liveDemoLabel: 'Live Demo',
      saveLocal: 'Save to My Projects',
      savedLocal: 'Saved in My Projects',
      enterToSave: 'Enter your name to save projects locally',
      savedToast: 'Added to your local project list.',
      removedToast: 'Removed from your local project list.',
      statuses: {
        'In Development': 'In Development',
        Completed: 'Completed',
        Planned: 'Planned',
      },
    },
    skills: {
      kicker: 'Skills',
      heading: 'Tools & Technologies',
      subheading: 'Core disciplines across web software, 3D graphics, and robotics.',
      categories: [
        {
          id: 'frontend',
          name: 'Frontend & 3D',
          items: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
        },
        {
          id: 'programming',
          name: 'Programming',
          items: ['TypeScript', 'JavaScript', 'Python', 'C / C++', 'HTML & CSS'],
        },
        {
          id: 'robotics',
          name: 'Robotics',
          items: ['Microcontrollers', 'Sensors', 'Mechatronics', 'Embedded Logic'],
        },
        {
          id: 'backend',
          name: 'Software & APIs',
          items: ['Node.js', 'REST APIs', 'Browser Storage', 'Clean Architecture'],
        },
        {
          id: 'design',
          name: 'UI / UX Design',
          items: ['Design Systems', '3D Art Direction', 'Wireframing', 'RTL & Accessibility'],
        },
        {
          id: 'automation',
          name: 'Automation',
          items: ['Scripting', 'Workflow Tools', 'Performance Tuning', 'Git'],
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      heading: 'Get in Touch',
      subheading: 'Have a question or an idea to discuss? Send a quick message.',
      emailLabel: 'Email',
      emailNote: 'Editable studio email — update in src/data/studioData.ts',
      socialsLabel: 'Links',
      form: {
        nameLabel: 'Your Name',
        namePlaceholder: 'Your name',
        emailLabel: 'Email',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'Subject',
        subjectPlaceholder: 'Project inquiry',
        messageLabel: 'Message',
        messagePlaceholder: 'Write a short message...',
        submit: 'Prepare Message',
        readyMessage: 'Message validated and ready to open in your email client.',
        sendEmailApp: 'Open Email App',
      },
    },
    welcome: {
      headline: 'Welcome to Yassin Projects',
      subtitle: 'Enter your name or email to personalize your visit in this browser.',
      inputLabel: 'Name or Email',
      inputPlaceholder: 'Enter your name or email',
      submitButton: 'Enter My Space',
      backToPortfolio: 'Continue to public portfolio',
      validationEmpty: 'Please enter your name or email.',
      validationTooLong: 'Please keep your name under 120 characters.',
      validationInvalidEmailPrefix: 'Please enter a valid name before @.',
    },
    dashboard: {
      kicker: 'Personal Space',
      welcomePrefix: 'Welcome,',
      localNotice: 'Saved locally in your browser. Edit or clear your name anytime.',
      explorePortfolio: 'Explore Portfolio',
      logout: 'Logout',
      profileTitle: 'Profile Overview',
      enteredNameLabel: 'Display Name',
      savedCountLabel: 'Saved Projects',
      editNameButton: 'Edit Name',
      saveNameButton: 'Save Name',
      cancelButton: 'Cancel',
      nameUpdatedToast: 'Display name updated.',
      myProjectsTitle: 'My Projects',
      manageProjects: 'Manage Projects',
      openProject: 'Open',
      emptyProjectsTitle: "What's Coming Next",
      emptyProjectsDesc: 'New ideas are taking shape. Real projects will be revealed here soon.',
      photoTitle: 'Profile Photo',
      photoCaption: 'Placeholder ready for your photograph',
      editPageTitle: 'Edit Name',
      editPageDesc: 'Update the display name shown in your personal space.',
      backToOverview: 'Back to Dashboard',
      workspaceTitle: 'My Projects',
      workspaceDesc: 'Real projects you save will appear here once published.',
      bookmarksTitle: 'Saved List',
      noBookmarksTitle: 'No saved projects yet',
      noBookmarksDesc: 'New ideas are taking shape. Real projects will appear here as soon as they are added.',
      catalogTitle: 'Published Projects',
      removeBookmark: 'Remove',
      saveBookmark: 'Save',
      savedBadge: 'Saved',
      mobileGreeting: 'Welcome,',
    },
    validation: {
      nameRequired: 'Name is required.',
      nameMin: 'Name must be at least 2 characters.',
      nameMax: 'Name must be 120 characters or fewer.',
      emailRequired: 'Email is required.',
      emailInvalid: 'Please enter a valid email address.',
      subjectRequired: 'Subject is required.',
      subjectLength: 'Subject must be between 2 and 160 characters.',
      messageRequired: 'Message is required.',
      messageMin: 'Message must be at least 10 characters.',
      messageMax: 'Message must be 3000 characters or fewer.',
    },
    footer: {
      rights: 'Yassin Projects',
    },
  },

  fr: {
    brand: {
      name: 'YASSIN PROJECTS',
      slogan: 'Transformer les idées en réalité.',
      identity:
        'Un studio numérique personnel dédié au développement web, aux logiciels, à la robotique et aux technologies créatives.',
    },
    nav: {
      home: 'Accueil',
      about: 'À propos',
      projects: 'Projets',
      skills: 'Compétences',
      contact: 'Contact',
      portfolio: 'Portfolio',
      dashboard: 'Tableau de bord',
      editName: 'Modifier le nom',
      myProjects: 'Mes projets',
      enterMySpace: 'Accéder à mon espace',
      mySpace: 'Mon espace',
      logout: 'Déconnexion',
      languageLabel: 'Choisir la langue',
    },
    hero: {
      eyebrow: 'YASSIN PROJECTS · TRANSFORMER LES IDÉES EN RÉALITÉ',
      headline: 'Construire au-delà des limites.',
      description: 'Technologie, créativité et idées concrétisées.',
      primaryCta: 'Les projets à venir',
      secondaryCta: 'Accéder à mon espace',
      welcomeBack: 'Bon retour,',
      openDashboard: 'Ouvrir mon espace',
      personalizePrompt: 'Personnaliser votre visite',
      photoLabel: 'Portrait personnel',
      photoTitle: 'Yassin',
      photoHint: 'Emplacement réservé à votre vraie photo',
    },
    about: {
      kicker: 'À propos',
      statement:
        'Je suis un étudiant développeur passionné par la technologie, les logiciels et la robotique.',
      subtext:
        'Je conçois des expériences web interactives, des outils logiciels utiles et des prototypes matériels alliant rigueur technique et design épuré.',
      pillars: [
        {
          title: 'Web & Logiciels',
          detail: 'Interfaces rapides et réactives bâties avec React, TypeScript et une architecture soignée.',
        },
        {
          title: 'Robotique',
          detail: 'Prototypes mécatroniques, capteurs et systèmes interactifs reliant physique et numérique.',
        },
        {
          title: 'Technologie créative',
          detail: 'Scènes 3D légères et animations fluides pensées pour tous les appareils.',
        },
      ],
    },
    projects: {
      kicker: 'Projets',
      comingNextTitle: 'Les projets à venir',
      comingNextDescription:
        'De nouvelles idées prennent forme. Les vrais projets seront bientôt dévoilés.',
      visionViewportLabel: 'Créativité & Vision',
      visionDragHint: 'Glisser pour pivoter à 360°',
      visionPillars: [
        { label: 'Cap', value: 'Créativité, ingénierie et réalisation soignée' },
        { label: 'Exigence', value: 'Construire d’abord, publier uniquement le concret' },
        { label: 'Structure', value: 'Prêt pour accueillir chaque projet avec code et démo' },
      ],
      heading: 'Projets publiés',
      subheading: 'Réalisations actives de Yassin Projects.',
      filterAll: 'Tous',
      viewDetails: 'Voir le projet',
      backToProjects: 'Retour aux projets à venir',
      notFoundTitle: 'Aucun projet disponible',
      notFoundDesc: 'De nouvelles idées prennent forme. Les vrais projets seront bientôt dévoilés.',
      technologiesHeading: 'Technologies',
      overviewHeading: 'Présentation',
      githubLabel: 'GitHub',
      liveDemoLabel: 'Démo en ligne',
      saveLocal: 'Enregistrer dans mes projets',
      savedLocal: 'Enregistré dans mes projets',
      enterToSave: 'Entrez votre nom pour enregistrer des projets localement',
      savedToast: 'Ajouté à votre liste locale.',
      removedToast: 'Retiré de votre liste locale.',
      statuses: {
        'In Development': 'En développement',
        Completed: 'Terminé',
        Planned: 'Planifié',
      },
    },
    skills: {
      kicker: 'Compétences',
      heading: 'Outils & Technologies',
      subheading: 'Savoir-faire répartis entre web, 3D, logiciel et robotique.',
      categories: [
        {
          id: 'frontend',
          name: 'Frontend & 3D',
          items: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
        },
        {
          id: 'programming',
          name: 'Programmation',
          items: ['TypeScript', 'JavaScript', 'Python', 'C / C++', 'HTML & CSS'],
        },
        {
          id: 'robotics',
          name: 'Robotique',
          items: ['Microcontrôleurs', 'Capteurs', 'Mécatronique', 'Logique embarquée'],
        },
        {
          id: 'backend',
          name: 'Logiciels & API',
          items: ['Node.js', 'API REST', 'Stockage navigateur', 'Architecture propre'],
        },
        {
          id: 'design',
          name: 'Design UI / UX',
          items: ['Systèmes de design', 'Direction 3D', 'Maquettage', 'RTL & Accessibilité'],
        },
        {
          id: 'automation',
          name: 'Automatisation',
          items: ['Scripts', 'Outils de flux', 'Optimisation', 'Git'],
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      heading: 'Prendre contact',
      subheading: 'Une question ou une idée de projet ? Envoyez un message rapide.',
      emailLabel: 'E-mail',
      emailNote: 'Adresse modifiable dans src/data/studioData.ts',
      socialsLabel: 'Liens',
      form: {
        nameLabel: 'Votre nom',
        namePlaceholder: 'Votre nom',
        emailLabel: 'E-mail',
        emailPlaceholder: 'vous@exemple.com',
        subjectLabel: 'Objet',
        subjectPlaceholder: 'Demande de contact',
        messageLabel: 'Message',
        messagePlaceholder: 'Écrivez un court message...',
        submit: 'Préparer le message',
        readyMessage: 'Message validé et prêt à être ouvert dans votre messagerie.',
        sendEmailApp: 'Ouvrir l’application e-mail',
      },
    },
    welcome: {
      headline: 'Bienvenue sur Yassin Projects',
      subtitle: 'Entrez votre nom ou votre e-mail pour personnaliser votre visite localement.',
      inputLabel: 'Nom ou e-mail',
      inputPlaceholder: 'Entrez votre nom ou votre adresse e-mail',
      submitButton: 'Accéder à mon espace',
      backToPortfolio: 'Continuer vers le portfolio public',
      validationEmpty: 'Veuillez saisir votre nom ou votre adresse e-mail.',
      validationTooLong: 'Veuillez limiter le nom à 120 caractères.',
      validationInvalidEmailPrefix: 'Veuillez saisir un nom valide avant @.',
    },
    dashboard: {
      kicker: 'Espace personnel',
      welcomePrefix: 'Bienvenue,',
      localNotice: 'Enregistré localement dans votre navigateur. Modifiable à tout moment.',
      explorePortfolio: 'Explorer le portfolio',
      logout: 'Déconnexion',
      profileTitle: 'Aperçu du profil',
      enteredNameLabel: 'Nom affiché',
      savedCountLabel: 'Projets enregistrés',
      editNameButton: 'Modifier le nom',
      saveNameButton: 'Enregistrer',
      cancelButton: 'Annuler',
      nameUpdatedToast: 'Nom mis à jour.',
      myProjectsTitle: 'Mes projets',
      manageProjects: 'Gérer les projets',
      openProject: 'Ouvrir',
      emptyProjectsTitle: 'Les projets à venir',
      emptyProjectsDesc:
        'De nouvelles idées prennent forme. Les vrais projets seront bientôt dévoilés.',
      photoTitle: 'Photo de profil',
      photoCaption: 'Emplacement prévu pour votre photo',
      editPageTitle: 'Modifier le nom',
      editPageDesc: 'Mettez à jour le nom affiché dans votre espace personnel.',
      backToOverview: 'Retour au tableau de bord',
      workspaceTitle: 'Mes projets',
      workspaceDesc: 'Les projets enregistrés apparaîtront ici dès leur publication.',
      bookmarksTitle: 'Favoris',
      noBookmarksTitle: 'Aucun projet publié pour le moment',
      noBookmarksDesc:
        'De nouvelles idées prennent forme. Vos vrais projets apparaîtront ici dès qu’ils seront ajoutés.',
      catalogTitle: 'Projets publiés',
      removeBookmark: 'Retirer',
      saveBookmark: 'Enregistrer',
      savedBadge: 'Enregistré',
      mobileGreeting: 'Bienvenue,',
    },
    validation: {
      nameRequired: 'Le nom est requis.',
      nameMin: 'Le nom doit contenir au moins 2 caractères.',
      nameMax: 'Le nom ne doit pas dépasser 120 caractères.',
      emailRequired: 'L’adresse e-mail est requise.',
      emailInvalid: 'Veuillez saisir une adresse e-mail valide.',
      subjectRequired: 'L’objet est requis.',
      subjectLength: 'L’objet doit contenir entre 2 et 160 caractères.',
      messageRequired: 'Le message est requis.',
      messageMin: 'Le message doit contenir au moins 10 caractères.',
      messageMax: 'Le message ne doit pas dépasser 3000 caractères.',
    },
    footer: {
      rights: 'Yassin Projects',
    },
  },

  ar: {
    brand: {
      name: 'YASSIN PROJECTS',
      slogan: 'تحويل الأفكار إلى واقع.',
      identity:
        'استوديو رقمي شخصي يركز على تطوير الويب، البرمجيات، الروبوتات والتكنولوجيا الإبداعية.',
    },
    nav: {
      home: 'الرئيسية',
      about: 'نبذة عني',
      projects: 'المشاريع',
      skills: 'المهارات',
      contact: 'تواصل',
      portfolio: 'معرض الأعمال',
      dashboard: 'لوحة التحكم',
      editName: 'تعديل الاسم',
      myProjects: 'مشاريعي',
      enterMySpace: 'الدخول إلى مساحتي',
      mySpace: 'مساحتي',
      logout: 'تسجيل الخروج',
      languageLabel: 'اختر اللغة',
    },
    hero: {
      eyebrow: 'YASSIN PROJECTS · تحويل الأفكار إلى واقع',
      headline: 'أبني بلا حدود.',
      description: 'التكنولوجيا والإبداع والأفكار تتحول إلى واقع ملموس.',
      primaryCta: 'المشاريع القادمة',
      secondaryCta: 'الدخول إلى مساحتي',
      welcomeBack: 'مرحباً بعودتك،',
      openDashboard: 'فتح مساحتي',
      personalizePrompt: 'خصص تجربتك',
      photoLabel: 'الصورة الشخصية',
      photoTitle: 'ياسين',
      photoHint: 'مساحة مخصصة لصورتك الحقيقية',
    },
    about: {
      kicker: 'نبذة عني',
      statement: 'أنا طالب مطوّر شغوف بالتكنولوجيا والبرمجيات والروبوتات.',
      subtext:
        'أعمل على بناء تجارب ويب تفاعلية، أدوات برمجية عملية، ونماذج روبوتية تجمع بين الهندسة الدقيقة والتصميم العصري.',
      pillars: [
        {
          title: 'الويب والبرمجيات',
          detail: 'واجهات سريعة ومتجاوبة مبنية بتقنيات React وTypeScript وهندسة نظيفة.',
        },
        {
          title: 'الروبوتات',
          detail: 'نماذج ميكاترونيك وحساسات وأنظمة تفاعلية تربط العالم المادي بالرقمي.',
        },
        {
          title: 'التكنولوجيا الإبداعية',
          detail: 'مشاهد ثلاثية الأبعاد خفيفة وحركات سلسة تعمل بكفاءة على مختلف الأجهزة.',
        },
      ],
    },
    projects: {
      kicker: 'المشاريع',
      comingNextTitle: 'المشاريع القادمة',
      comingNextDescription: 'أفكار جديدة قيد التطوير. سيتم عرض المشاريع الحقيقية قريباً.',
      visionViewportLabel: 'الإبداع والرؤية المستقبلية',
      visionDragHint: 'اسحب للتدوير 360°',
      visionPillars: [
        { label: 'التوجه', value: 'الإبداع والهندسة الدقيقة والتنفيذ المتقن' },
        { label: 'المنهجية', value: 'بناء أعمال حقيقية أولاً ونشرها عند الجاهزية' },
        { label: 'البنية', value: 'منظومة جاهزة لعرض المشاريع مع روابطها وتقنياتها' },
      ],
      heading: 'الأعمال المنشورة',
      subheading: 'مشاريع حقيقية من استوديو Yassin Projects.',
      filterAll: 'الكل',
      viewDetails: 'عرض المشروع',
      backToProjects: 'العودة إلى المشاريع القادمة',
      notFoundTitle: 'لا يوجد مشروع حالياً',
      notFoundDesc: 'أفكار جديدة قيد التطوير. سيتم عرض المشاريع الحقيقية قريباً.',
      technologiesHeading: 'التقنيات',
      overviewHeading: 'نظرة عامة',
      githubLabel: 'GitHub',
      liveDemoLabel: 'معاينة مباشرة',
      saveLocal: 'حفظ في مشاريعي',
      savedLocal: 'محفوظ في مشاريعي',
      enterToSave: 'أدخل اسمك لحفظ المشاريع محلياً',
      savedToast: 'تمت الإضافة إلى قائمتك المحلية.',
      removedToast: 'تمت الإزالة من قائمتك المحلية.',
      statuses: {
        'In Development': 'قيد التطوير',
        Completed: 'مكتمل',
        Planned: 'مخطط له',
      },
    },
    skills: {
      kicker: 'المهارات',
      heading: 'الأدوات والتقنيات',
      subheading: 'تخصصات متكاملة عبر تطوير الويب، الرسوميات ثلاثية الأبعاد والروبوتات.',
      categories: [
        {
          id: 'frontend',
          name: 'الواجهات و3D',
          items: ['React', 'TypeScript', 'Three.js', 'GSAP', 'Tailwind CSS'],
        },
        {
          id: 'programming',
          name: 'لغات البرمجة',
          items: ['TypeScript', 'JavaScript', 'Python', 'C / C++', 'HTML & CSS'],
        },
        {
          id: 'robotics',
          name: 'الروبوتات',
          items: ['المتحكمات الدقيقة', 'الحساسات', 'الميكاترونيك', 'البرمجة المدمجة'],
        },
        {
          id: 'backend',
          name: 'البرمجيات والواجهات',
          items: ['Node.js', 'REST APIs', 'تخزين المتصفح', 'هندسة البرمجيات'],
        },
        {
          id: 'design',
          name: 'تصميم الواجهات',
          items: ['أنظمة التصميم', 'الإخراج ثلاثي الأبعاد', 'النماذج الأولية', 'دعم العربية RTL'],
        },
        {
          id: 'automation',
          name: 'الأتمتة',
          items: ['البرمجة النصية', 'تنظيم المهام', 'تحسين الأداء', 'Git'],
        },
      ],
    },
    contact: {
      kicker: 'تواصل',
      heading: 'ابقَ على تواصل',
      subheading: 'هل لديك سؤال أو فكرة مشروع؟ أرسل رسالة سريعة.',
      emailLabel: 'البريد الإلكتروني',
      emailNote: 'بريد قابل للتعديل في src/data/studioData.ts',
      socialsLabel: 'روابط',
      form: {
        nameLabel: 'الاسم',
        namePlaceholder: 'اسمك',
        emailLabel: 'البريد الإلكتروني',
        emailPlaceholder: 'you@example.com',
        subjectLabel: 'الموضوع',
        subjectPlaceholder: 'استفسار عن مشروع',
        messageLabel: 'الرسالة',
        messagePlaceholder: 'اكتب رسالتك باختصار...',
        submit: 'تجهيز الرسالة',
        readyMessage: 'تم التحقق من الرسالة وهي جاهزة للإرسال عبر تطبيق البريد.',
        sendEmailApp: 'فتح تطبيق البريد',
      },
    },
    welcome: {
      headline: 'مرحباً بك في Yassin Projects',
      subtitle: 'أدخل اسمك أو بريدك الإلكتروني لتخصيص تجربتك داخل هذا المتصفح.',
      inputLabel: 'الاسم أو البريد الإلكتروني',
      inputPlaceholder: 'أدخل اسمك أو بريدك الإلكتروني',
      submitButton: 'الدخول إلى مساحتي',
      backToPortfolio: 'المتابعة إلى معرض الأعمال العام',
      validationEmpty: 'يرجى إدخال اسمك أو بريدك الإلكتروني.',
      validationTooLong: 'يرجى ألا يتجاوز الاسم 120 حرفاً.',
      validationInvalidEmailPrefix: 'يرجى إدخال اسم صحيح قبل رمز @.',
    },
    dashboard: {
      kicker: 'مساحتي الشخصية',
      welcomePrefix: 'مرحباً،',
      localNotice: 'يتم حفظ الاسم محلياً في متصفحك ويمكنك تعديله أو مسحه في أي وقت.',
      explorePortfolio: 'استكشاف المعرض',
      logout: 'تسجيل الخروج',
      profileTitle: 'ملف الزائر',
      enteredNameLabel: 'الاسم المعروض',
      savedCountLabel: 'المشاريع المحفوظة',
      editNameButton: 'تعديل الاسم',
      saveNameButton: 'حفظ الاسم',
      cancelButton: 'إلغاء',
      nameUpdatedToast: 'تم تحديث الاسم بنجاح.',
      myProjectsTitle: 'مشاريعي',
      manageProjects: 'إدارة المشاريع',
      openProject: 'فتح',
      emptyProjectsTitle: 'المشاريع القادمة',
      emptyProjectsDesc: 'أفكار جديدة قيد التطوير. سيتم عرض المشاريع الحقيقية قريباً.',
      photoTitle: 'الصورة الشخصية',
      photoCaption: 'مساحة جاهزة لصورتك الحقيقية',
      editPageTitle: 'تعديل الاسم',
      editPageDesc: 'حدّث الاسم المعروض في مساحتك الشخصية.',
      backToOverview: 'العودة إلى لوحة التحكم',
      workspaceTitle: 'مشاريعي',
      workspaceDesc: 'ستظهر مشاريعك الحقيقية المحفوظة هنا بمجرد إضافتها.',
      bookmarksTitle: 'القائمة المحفوظة',
      noBookmarksTitle: 'لا توجد مشاريع منشورة بعد',
      noBookmarksDesc: 'أفكار جديدة قيد التطوير. ستظهر المشاريع الحقيقية هنا فور إضافتها.',
      catalogTitle: 'المشاريع المنشورة',
      removeBookmark: 'إزالة',
      saveBookmark: 'حفظ',
      savedBadge: 'محفوظ',
      mobileGreeting: 'مرحباً،',
    },
    validation: {
      nameRequired: 'الاسم مطلوب.',
      nameMin: 'يجب أن يحتوي الاسم على حرفين على الأقل.',
      nameMax: 'يجب ألا يتجاوز الاسم 120 حرفاً.',
      emailRequired: 'البريد الإلكتروني مطلوب.',
      emailInvalid: 'يرجى إدخال بريد إلكتروني صحيح.',
      subjectRequired: 'الموضوع مطلوب.',
      subjectLength: 'يجب أن يكون الموضوع بين 2 و160 حرفاً.',
      messageRequired: 'الرسالة مطلوبة.',
      messageMin: 'يجب أن تحتوي الرسالة على 10 أحرف على الأقل.',
      messageMax: 'يجب ألا تتجاوز الرسالة 3000 حرف.',
    },
    footer: {
      rights: 'Yassin Projects',
    },
  },
};
