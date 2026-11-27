import type { Language } from '../types';

export interface Translations {
  dir: 'rtl' | 'ltr';
  brandName: string;
  brandLocalized: string;
  brandSubtitle: string;
  nav: {
    home: string;
    create: string;
    projects: string;
    versions: string;
    settings: string;
    blueprint: string;
    signIn: string;
    newBuild: string;
  };
  auth: {
    heroTitle: string;
    heroSubtitle: string;
    emailLabel: string;
    emailPlaceholder: string;
    passwordLabel: string;
    signInEmail: string;
    continueGoogle: string;
    continueApple: string;
    continueGuest: string;
    guestLimitNote: string;
    mojangDisclaimer: string;
  };
  home: {
    title: string;
    subtitle: string;
    createCta: string;
    exploreBlueprint: string;
    recentTitle: string;
    recentEmpty: string;
    recentEmptyCta: string;
    viewAll: string;
    inspirationTitle: string;
    inspirationSubtitle: string;
    useTemplate: string;
    statsProjects: string;
    statsQuota: string;
    statsEngines: string;
  };
  create: {
    title: string;
    subtitle: string;
    ideaLabel: string;
    ideaPlaceholder: string;
    voiceStart: string;
    voiceStop: string;
    voiceUnsupported: string;
    editionLabel: string;
    bedrock: string;
    java: string;
    versionLabel: string;
    loadingVersions: string;
    searchVersions: string;
    latestBtn: string;
    bestMatchBtn: string;
    noVersionsMatch: string;
    latestTag: string;
    popularTag: string;
    newTag: string;
    experimentalTag: string;
    legacyTag: string;
    archivedTag: string;
    tierLabels: {
      full: string;
      stable: string;
      legacy: string;
      experimental: string;
      archived: string;
    };
    tierNotes: {
      full: string;
      stable: string;
      legacy: string;
      experimental: string;
      archived: string;
    };
    matrixSummary: string;
    outputTypeLabel: string;
    types: {
      addon: string;
      datapack: string;
      mod: string;
      resourcepack: string;
      shader: string;
      modpack: string;
    };
    typeDescs: {
      addon: string;
      datapack: string;
      mod: string;
      resourcepack: string;
      shader: string;
      modpack: string;
    };
    loaderLabel: string;
    javaSimpleTip: string;
    switchToDatapack: string;
    bedrockShaderTip: string;
    advancedToggle: string;
    complexityLabel: string;
    complexities: {
      simple: string;
      standard: string;
      advanced: string;
    };
    modNameLabel: string;
    modNamePlaceholder: string;
    iconLabel: string;
    iconAuto: string;
    iconUpload: string;
    generateBtn: string;
    quotaReached: string;
    archivedBlocked: string;
  };
  generating: {
    title: string;
    subtitle: string;
    cancel: string;
    stages: {
      analyzing: string;
      writing: string;
      assembling: string;
      validating: string;
      ready: string;
    };
    healingNote: string;
  };
  result: {
    backToProjects: string;
    downloadPlay: string;
    saveStorage: string;
    savedDone: string;
    share: string;
    shareCopied: string;
    upgradeBannerPrefix: string;
    upgradeBannerSuffix: string;
    upgradeAction: string;
    upgrading: string;
    multiExportAction: string;
    multiExportTitle: string;
    multiExportDesc: string;
    multiExportBtn: string;
    multiExporting: string;
    elementsTitle: string;
    filesTitle: string;
    revisionsTitle: string;
    refineTitle: string;
    refinePlaceholder: string;
    refineBtn: string;
    refining: string;
    securityPassed: string;
    validationAttempts: string;
    installGuideTitle: string;
    installAndroid: string;
    installIos: string;
    installDesktop: string;
    installWeb: string;
  };
  projects: {
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    filterAll: string;
    filterBedrock: string;
    filterJava: string;
    emptyTitle: string;
    emptyDesc: string;
    open: string;
    regenerate: string;
    duplicate: string;
    download: string;
    delete: string;
    upgradeTag: string;
  };
  versionsPage: {
    title: string;
    subtitle: string;
    syncNow: string;
    syncing: string;
    runTests: string;
    testing: string;
    lastSync: string;
    sourcesTitle: string;
    sourceOk: string;
    sourceFallback: string;
    colVersion: string;
    colEdition: string;
    colTier: string;
    colFormat: string;
    colSuccess: string;
    colSource: string;
    demotedWarning: string;
    openBlueprint: string;
  };
  settings: {
    title: string;
    subtitle: string;
    languageTitle: string;
    languageDesc: string;
    themeTitle: string;
    themeDesc: string;
    darkMode: string;
    lightMode: string;
    accountTitle: string;
    planFree: string;
    planPro: string;
    upgradePro: string;
    downgradeFree: string;
    signOut: string;
    savePathTitle: string;
    savePathDesc: string;
    detectPath: string;
    aboutTitle: string;
    aboutStoreNameLabel: string;
    aboutPackageLabel: string;
    aboutDomainLabel: string;
    legalTitle: string;
    mojangNotice: string;
    privacyBtn: string;
    termsBtn: string;
    privacyText: string;
    termsText: string;
  };
  blueprint: {
    title: string;
    subtitle: string;
    downloadKit: string;
    copyCode: string;
    copied: string;
    tabs: {
      architecture: string;
      platforms: string;
      database: string;
      flutter: string;
      backend: string;
      prompts: string;
      deploy: string;
    };
  };
  errors: {
    offline: string;
    generic: string;
    rateLimit: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    dir: 'rtl',
    brandName: 'ModCraft',
    brandLocalized: 'مود كرافت',
    brandSubtitle: 'صانع مودات ماين كرافت بالذكاء الاصطناعي',
    nav: {
      home: 'الرئيسية',
      create: 'إنشاء جديد',
      projects: 'مشاريعي',
      versions: 'الإصدارات',
      settings: 'الإعدادات',
      blueprint: 'الكود والمعمارية',
      signIn: 'تسجيل الدخول',
      newBuild: 'ابدأ الإنشاء',
    },
    auth: {
      heroTitle: 'مود كرافت (ModCraft) — صانع مودات ماين كرافت بالذكاء الاصطناعي',
      heroSubtitle:
        'حوّل فكرتك النصية إلى ملفات Bedrock (.mcaddon) أو Java Data Pack أو مشاريع Fabric/Forge/NeoForge مفحوصة وجاهزة للتثبيت عبر جميع الإصدارات حتى 26.x.',
      emailLabel: 'البريد الإلكتروني',
      emailPlaceholder: 'name@modcraft.app',
      passwordLabel: 'كلمة المرور',
      signInEmail: 'تسجيل الدخول بالبريد',
      continueGoogle: 'المتابعة عبر Google',
      continueApple: 'المتابعة عبر Apple',
      continueGuest: 'الدخول كضيف (حد يومي)',
      guestLimitNote: 'حساب الضيف يتيح 5 عمليات توليد يومياً مع حفظ محلي للمشاريع.',
      mojangDisclaimer:
        'تنويه: تطبيق ModCraft (مود كرافت) أداة مستقلة غير تابعة لشركة Mojang أو Microsoft ولا تحظى برعايتها، ويلتزم بسياسة استخدام Minecraft.',
    },
    home: {
      title: 'مود كرافت — ورشة صناعة مودات ماين كرافت بالذكاء الاصطناعي',
      subtitle:
        'صف ما تريد إضافته إلى عالمك، واختر النسخة والإصدار من المحرك المحدّث تلقائياً، وسيقوم ModCraft بكتابة الملفات وفحصها وتجهيز الحزمة للتنزيل.',
      createCta: 'إنشاء جديد',
      exploreBlueprint: 'استعراض كود Flutter والـ Backend',
      recentTitle: 'آخر المشاريع',
      recentEmpty: 'لا توجد مشاريع محفوظة بعد.',
      recentEmptyCta: 'أنشئ أول إضافة الآن',
      viewAll: 'عرض الكل',
      inspirationTitle: 'أمثلة جاهزة للإلهام',
      inspirationSubtitle: 'اختر قالباً لتعبئة الإعدادات تلقائياً وتخصيصه حسب رغبتك',
      useTemplate: 'استخدام الفكرة',
      statsProjects: 'المشاريع المحفوظة',
      statsQuota: 'الرصيد اليومي المتبقي',
      statsEngines: 'الإصدارات المدعومة',
    },
    create: {
      title: 'استوديو الإنشاء — ModCraft',
      subtitle: 'حدد مواصفات الإضافة وسيتولى الذكاء الاصطناعي البناء والفحص التلقائي وفق مصفوفة التوافق',
      ideaLabel: 'وصف الفكرة',
      ideaPlaceholder:
        'مثال: أضف سيف الزمرد الميكانيكي الذي يطلق موجة صدمة عند النقر الأيمن، مع وصفة تصنيع في طاولة الصياغة...',
      voiceStart: 'إدخال صوتي',
      voiceStop: 'إيقاف التسجيل',
      voiceUnsupported: 'المتصفح الحالي لا يدعم الإدخال الصوتي المباشر.',
      editionLabel: 'نسخة اللعبة',
      bedrock: 'Bedrock Edition',
      java: 'Java Edition',
      versionLabel: 'الإصدار المستهدف',
      loadingVersions: 'جارٍ جلب قائمة الإصدارات...',
      searchVersions: 'ابحث عن إصدار (مثل 26.3 أو 1.20.1 أو 1.12.2)...',
      latestBtn: 'آخر إصدار',
      bestMatchBtn: 'اختر لي الأنسب',
      noVersionsMatch: 'لا يوجد إصدار متوافق مع الفلتر الحالي.',
      latestTag: 'الأحدث',
      popularTag: 'الأكثر استخداماً',
      newTag: 'جديد',
      experimentalTag: 'تجريبي',
      legacyTag: 'قديم',
      archivedTag: 'مؤرشف',
      tierLabels: {
        full: 'المستوى 1 · دعم كامل',
        stable: 'المستوى 2 · مستقر',
        legacy: 'المستوى 3 · قديم',
        experimental: 'المستوى 4 · تجريبي',
        archived: 'أرشيف غير مدعوم للتوليد',
      },
      tierNotes: {
        full: 'توليد كامل واختبار آلي ومطابقة دقيقة لأحدث واجهات 2026.',
        stable: 'توليد كامل مع اختبار دوري ومصفوفة توافق مستقرة.',
        legacy: 'توليد بأفضل جهد؛ بعض الميزات الحديثة غير متاحة وقد تحتاج تعديلاً يدوياً (1.7.10–1.12.2 تدعم Forge فقط).',
        experimental: 'إصدار Snapshot/Preview قيد الاختبار؛ قد تتغير صيغ API قبل الإطلاق النهائي.',
        archived: 'إصدارات Classic/Alpha/Beta للأرشفة فقط ولا يُدعم توليد المودات عليها. اختر 1.20.1 أو 1.21.1 أو 26.3.',
      },
      matrixSummary: 'مصفوفة التوافق',
      outputTypeLabel: 'نوع المخرجات',
      types: {
        addon: 'إضافة Bedrock (Add-on)',
        datapack: 'حزمة بيانات (Data Pack)',
        mod: 'مود Java (Gradle Mod)',
        resourcepack: 'ريسورس باك (Resource Pack)',
        shader: 'شيدر (Shader Pack)',
        modpack: 'مود باك (Modpack)',
      },
      typeDescs: {
        addon: 'Behavior Pack + Resource Pack + Script API بصيغة .mcaddon',
        datapack: 'حزمة خفيفة وسريعة لا تحتاج محمّل مودات بصيغة .zip',
        mod: 'مشروع Gradle متكامل قابل للتجميع إلى .jar',
        resourcepack: 'نماذج وأنسجة وترجمات مخصصة للعناصر والكتل',
        shader: 'حزمة GLSL لـ Iris/OptiFine أو موارد RenderDragon لـ Bedrock',
        modpack: 'ملف .mrpack متوافق مع Modrinth أو حزمة .mcaddon مجمّعة',
      },
      loaderLabel: 'محمّل المودات (Java Loader)',
      javaSimpleTip:
        'ملاحظة ذكية: للأفكار البسيطة أو المتوسطة في Java، يُفضّل استخدام Data Pack لأنه أخف ولا يتطلب تثبيت محمّل مودات.',
      switchToDatapack: 'التحويل إلى Data Pack',
      bedrockShaderTip:
        'ملاحظة: نسخة Bedrock تستخدم محرك RenderDragon؛ سنولّد حزمة موارد بإعدادات الإضاءة والضباب المدعومة رسمياً.',
      advancedToggle: 'خيارات متقدمة',
      complexityLabel: 'مستوى التعقيد',
      complexities: {
        simple: 'بسيط',
        standard: 'قياسي',
        advanced: 'متقدم',
      },
      modNameLabel: 'اسم المود أو الإضافة (اختياري)',
      modNamePlaceholder: 'يُترك فارغاً للتوليد التلقائي',
      iconLabel: 'الأيقونة',
      iconAuto: 'توليد أيقونة بكسل تلقائياً',
      iconUpload: 'رفع صورة مخصصة',
      generateBtn: 'توليد وفحص الحزمة',
      quotaReached: 'وصلت إلى الحد اليومي للحساب المجاني. يمكنك الترقية من الإعدادات.',
      archivedBlocked: 'التوليد معطّل للإصدارات المؤرشفة. اختر إصداراً مدعوماً.',
    },
    generating: {
      title: 'جارٍ بناء الحزمة وفحصها في ModCraft',
      subtitle: 'يمر الطلب بدورة تفكير عميق وحقن ملاحظات API وفحص تلقائي قبل التغليف',
      cancel: 'إلغاء العملية',
      stages: {
        analyzing: 'تحليل الفكرة وحقن ملاحظات API للإصدار',
        writing: 'كتابة الأكواد وملفات JSON',
        assembling: 'تجميع الحزمة والإصلاح الذاتي',
        validating: 'فحص المخطط والأمان',
        ready: 'جاهز للتنزيل',
      },
      healingNote: 'تشغيل حلقة الإصلاح الذاتي عند اكتشاف أي تعارض في الصيغة',
    },
    result: {
      backToProjects: 'العودة للمشاريع',
      downloadPlay: 'حمّل والعب مباشرة',
      saveStorage: 'حفظ في التخزين',
      savedDone: 'تم الحفظ في مشاريعي',
      share: 'مشاركة',
      shareCopied: 'تم نسخ رابط المشاركة المؤقت من ModCraft (صالح 24 ساعة)',
      upgradeBannerPrefix: 'ModCraft: صدر الإصدار الأحدث',
      upgradeBannerSuffix: '— هل تريد ترقية مودك تلقائياً؟',
      upgradeAction: 'ترقية المشروع للإصدار الجديد',
      upgrading: 'جارٍ الترقية والفحص...',
      multiExportAction: 'تصدير لعدة إصدارات',
      multiExportTitle: 'تصدير حزمة متعددة الإصدارات (.zip)',
      multiExportDesc: 'اختر الإصدارات المطلوبة لتوليد نسخ متوافقة لكل منها وتجميعها في ملف ModCraft واحد.',
      multiExportBtn: 'بناء وتنزيل الحزمة المجمّعة',
      multiExporting: 'جارٍ بناء جميع الإصدارات...',
      elementsTitle: 'العناصر المضافة',
      filesTitle: 'مستعرض الملفات المولّدة',
      revisionsTitle: 'سجل التعديلات',
      refineTitle: 'تعديل بطلب جديد',
      refinePlaceholder:
        'اكتب تعديلاً مثل: اجعل السيف يمنح سرعة حركة لمدة 5 ثوانٍ وأضف وصفة تصنيع بالزمرد...',
      refineBtn: 'تطبيق التعديل',
      refining: 'جارٍ تحديث النسخة...',
      securityPassed: 'اجتاز فحص الأمان وSchema',
      validationAttempts: 'محاولات التحقق',
      installGuideTitle: 'طريقة التثبيت حسب جهازك',
      installAndroid:
        'أندرويد: افتح ملف .mcaddon/.mcpack مباشرة لتشغيل Minecraft Bedrock، أو انسخ ملفات Java إلى مجلد PojavLauncher / ZalithLauncher.',
      installIos:
        'iOS: اختر "مشاركة" ثم "فتح في Minecraft" لاستيراد الحزمة تلقائياً.',
      installDesktop:
        'ويندوز/ماك/لينكس: انقل ملف .jar إلى مجلد mods، أو افتح .mcaddon مرتين للاستيراد في com.mojang.',
      installWeb: 'الويب: يبدأ تنزيل الحزمة المضغوطة مباشرة إلى جهازك.',
    },
    projects: {
      title: 'مشاريعي',
      subtitle: 'إدارة الإضافات والمودات المحفوظة وإعادة التوليد أو الترقية أو النسخ',
      searchPlaceholder: 'ابحث باسم المشروع أو المعرف...',
      filterAll: 'الكل',
      filterBedrock: 'Bedrock',
      filterJava: 'Java',
      emptyTitle: 'لا توجد مشاريع مطابقة',
      emptyDesc: 'ابدأ بإنشاء إضافة جديدة أو غيّر كلمة البحث.',
      open: 'معاينة وتعديل',
      regenerate: 'إعادة توليد',
      duplicate: 'نسخ',
      download: 'تنزيل',
      delete: 'حذف',
      upgradeTag: 'يتوفر تحديث',
    },
    versionsPage: {
      title: 'محرك الإصدارات ومراقبة الجودة',
      subtitle:
        'مزامنة تلقائية كل 6 ساعات مع Mojang وFabric Meta وBedrock Patch Notes، مع اختبارات دخان آلية للمستويين 1 و2',
      syncNow: 'مزامنة المصادر الآن',
      syncing: 'جارٍ المزامنة...',
      runTests: 'تشغيل الاختبارات الآلية',
      testing: 'جارٍ الفحص...',
      lastSync: 'آخر مزامنة',
      sourcesTitle: 'حالة المصادر الرسمية',
      sourceOk: 'متصل',
      sourceFallback: 'بيانات Seed المحلية',
      colVersion: 'الإصدار',
      colEdition: 'النسخة',
      colTier: 'مستوى الدعم',
      colFormat: 'pack_format / Engine',
      colSuccess: 'نسبة النجاح',
      colSource: 'المصدر',
      demotedWarning: 'تنبيه: تم خفض مستوى أي إصدار تقل نسبة نجاحه عن 70% تلقائياً.',
      openBlueprint: 'عرض جداول قاعدة البيانات وكود المزامنة',
    },
    settings: {
      title: 'الإعدادات',
      subtitle: 'تخصيص اللغة والمظهر والحساب ومسار الحفظ والسياسات القانونية',
      languageTitle: 'اللغة واتجاه الواجهة',
      languageDesc: 'يتبدل فوراً بدون إعادة تشغيل التطبيق',
      themeTitle: 'المظهر',
      themeDesc: 'اختر بين الوضع الداكن والفاتح',
      darkMode: 'الوضع الداكن',
      lightMode: 'الوضع الفاتح',
      accountTitle: 'الحساب والاشتراك',
      planFree: 'الخطة المجانية (5 مشاريع يومياً)',
      planPro: 'خطة Pro (توليد غير محدود وأولوية في الطابور)',
      upgradePro: 'الترقية إلى Pro',
      downgradeFree: 'العودة للمجانية',
      signOut: 'تسجيل الخروج',
      savePathTitle: 'مسار الحفظ الافتراضي',
      savePathDesc: 'المسار المكتشف تلقائياً لنظامك لتثبيت الحزم بسهولة',
      detectPath: 'اكتشاف المسار',
      aboutTitle: 'حول التطبيق — ModCraft (مود كرافت)',
      aboutStoreNameLabel: 'الاسم في المتاجر',
      aboutPackageLabel: 'معرّف الحزمة (Bundle / Package ID)',
      aboutDomainLabel: 'النطاق الرسمي',
      legalTitle: 'الأمان والامتثال القانوني',
      mojangNotice:
        'تطبيق ModCraft (مود كرافت) منتج مستقل وليس منتجاً رسمياً من Mojang AB أو Microsoft Corporation، ولا يرتبط بهما. جميع الحزم المولّدة تلتزم بإرشادات استخدام Minecraft.',
      privacyBtn: 'سياسة الخصوصية',
      termsBtn: 'شروط الاستخدام',
      privacyText:
        'تُستخدم الأوصاف المدخلة في ModCraft حصراً لتوليد ملفات الحزمة المطلوبة وفحصها أمنياً. لا يتم تخزين مفاتيح API في المتصفح ولا بيع بيانات المستخدمين.',
      termsText:
        'يُمنع توليد أي برمجيات ضارة أو استغلال ثغرات الخوادم أو نسخ أصول محمية بحقوق الملكية الفكرية لمطوري مودات آخرين.',
    },
    blueprint: {
      title: 'المعمارية والكود الإنتاجي الكامل — ModCraft',
      subtitle:
        'ملفات المنصات (Android/iOS/macOS/Windows/Linux/Web)، جداول SQL، كود Flutter (com.modcraft.app)، Docker/Gradle، وSystem Prompts',
      downloadKit: 'تنزيل حزمة المشروع الكاملة (.zip)',
      copyCode: 'نسخ الكود',
      copied: 'تم النسخ',
      tabs: {
        architecture: 'المعمارية والمجلدات',
        platforms: 'إعدادات المنصات (Android/iOS/Desktop)',
        database: 'جداول SQL وملاحظات API',
        flutter: 'كود Flutter والترجمات',
        backend: 'Backend وCron وDocker',
        prompts: 'قوالب System Prompts',
        deploy: 'تعليمات النشر والمتاجر',
      },
    },
    errors: {
      offline: 'يبدو أن الاتصال بالإنترنت مقطوع. تحقق من الشبكة وحاول مجدداً.',
      generic: 'حدث خطأ أثناء المعالجة. يرجى المحاولة مرة أخرى.',
      rateLimit: 'تم تجاوز حد الطلبات المؤقت. انتظر قليلاً ثم أعد المحاولة.',
    },
  },
  en: {
    dir: 'ltr',
    brandName: 'ModCraft',
    brandLocalized: 'ModCraft',
    brandSubtitle: 'AI-powered Minecraft mod creator',
    nav: {
      home: 'Home',
      create: 'Create',
      projects: 'Projects',
      versions: 'Versions',
      settings: 'Settings',
      blueprint: 'Blueprint',
      signIn: 'Sign In',
      newBuild: 'New Build',
    },
    auth: {
      heroTitle: 'ModCraft — AI-powered Minecraft mod creator',
      heroSubtitle:
        'Turn plain descriptions into validated Bedrock (.mcaddon), Java Data Packs, Shaders, and Fabric/Forge/NeoForge mods from legacy 1.x to 26.x.',
      emailLabel: 'Email Address',
      emailPlaceholder: 'name@modcraft.app',
      passwordLabel: 'Password',
      signInEmail: 'Sign in with Email',
      continueGoogle: 'Continue with Google',
      continueApple: 'Continue with Apple',
      continueGuest: 'Continue as Guest (Daily Limit)',
      guestLimitNote: 'Guest mode includes 5 generations per day with local project storage.',
      mojangDisclaimer:
        'Notice: ModCraft is an independent tool not affiliated with or endorsed by Mojang AB or Microsoft.',
    },
    home: {
      title: 'ModCraft — AI-powered Minecraft mod creator',
      subtitle:
        'Describe your mechanic, pick any version from our auto-synced Compatibility Matrix, and ModCraft writes, validates, and packages your files.',
      createCta: 'Create New',
      exploreBlueprint: 'Inspect Flutter & Backend Code',
      recentTitle: 'Recent Projects',
      recentEmpty: 'No saved projects yet.',
      recentEmptyCta: 'Create your first pack',
      viewAll: 'View All',
      inspirationTitle: 'Inspiration Templates',
      inspirationSubtitle: 'Load a curated blueprint directly into the Create Studio',
      useTemplate: 'Use Idea',
      statsProjects: 'Saved Projects',
      statsQuota: 'Daily Generations Left',
      statsEngines: 'Supported Versions',
    },
    create: {
      title: 'Create Studio — ModCraft',
      subtitle: 'Configure target edition, version, and pack type with live compatibility checks',
      ideaLabel: 'Describe Your Idea',
      ideaPlaceholder:
        'Example: Add a Mechanical Emerald Blade that triggers a shockwave on right-click, with crafting recipe...',
      voiceStart: 'Voice Input',
      voiceStop: 'Stop Listening',
      voiceUnsupported: 'Speech recognition is not supported in this browser.',
      editionLabel: 'Minecraft Edition',
      bedrock: 'Bedrock Edition',
      java: 'Java Edition',
      versionLabel: 'Target Version',
      loadingVersions: 'Fetching versions...',
      searchVersions: 'Search version (e.g. 26.3, 1.20.1, 1.12.2)...',
      latestBtn: 'Latest Version',
      bestMatchBtn: 'Best Match',
      noVersionsMatch: 'No versions match the selected loader filter.',
      latestTag: 'Latest',
      popularTag: 'Popular',
      newTag: 'New',
      experimentalTag: 'Experimental',
      legacyTag: 'Legacy',
      archivedTag: 'Archived',
      tierLabels: {
        full: 'Tier 1 · Full Support',
        stable: 'Tier 2 · Stable',
        legacy: 'Tier 3 · Legacy',
        experimental: 'Tier 4 · Experimental',
        archived: 'Archived (Read-Only)',
      },
      tierNotes: {
        full: 'Full generation, automated smoke verification, and 2026 API support.',
        stable: 'Full generation with periodic testing and stable compatibility matrix.',
        legacy: 'Best-effort generation; modern features may require manual tweaks (1.7.10–1.12.2 support Forge only).',
        experimental: 'Snapshot/Preview build under test; APIs may change before release.',
        archived: 'Classic/Alpha/Beta builds are archived only. Select 1.20.1, 1.21.1, or 26.3 to generate.',
      },
      matrixSummary: 'Compatibility Matrix',
      outputTypeLabel: 'Output Type',
      types: {
        addon: 'Bedrock Add-on',
        datapack: 'Java Data Pack',
        mod: 'Java Mod (Gradle)',
        resourcepack: 'Resource Pack',
        shader: 'Shader Pack',
        modpack: 'Modpack',
      },
      typeDescs: {
        addon: 'Behavior Pack + Resource Pack + Script API as .mcaddon',
        datapack: 'Lightweight zero-loader world pack as .zip',
        mod: 'Full Gradle mod project ready to compile to .jar',
        resourcepack: 'Custom item models, textures, and localization',
        shader: 'GLSL shader pack for Iris/OptiFine or RenderDragon pack',
        modpack: 'Modrinth .mrpack manifest or bundled Bedrock .mcaddon',
      },
      loaderLabel: 'Java Mod Loader',
      javaSimpleTip:
        'Smart tip: For simpler Java mechanics, a Data Pack is lighter and requires no mod loader.',
      switchToDatapack: 'Switch to Data Pack',
      bedrockShaderTip:
        'Note: Bedrock uses RenderDragon; we generate an officially supported fog/lighting resource pack.',
      advancedToggle: 'Advanced Options',
      complexityLabel: 'Complexity Level',
      complexities: {
        simple: 'Simple',
        standard: 'Standard',
        advanced: 'Advanced',
      },
      modNameLabel: 'Custom Mod / Pack Name (Optional)',
      modNamePlaceholder: 'Leave blank to auto-name',
      iconLabel: 'Pack Icon',
      iconAuto: 'Auto-generate pixel icon',
      iconUpload: 'Upload custom image',
      generateBtn: 'Generate & Validate Package',
      quotaReached: 'Daily free quota reached. Upgrade in Settings to continue.',
      archivedBlocked: 'Generation is disabled for archived versions. Choose a supported version.',
    },
    generating: {
      title: 'Forging & Validating in ModCraft',
      subtitle: 'Deep reasoning, API notes injection, schema checks, and security scan running',
      cancel: 'Cancel',
      stages: {
        analyzing: 'Analyzing idea & version API notes',
        writing: 'Writing code & JSON definitions',
        assembling: 'Self-healing & assembling archive',
        validating: 'Running schema & security checks',
        ready: 'Ready to play',
      },
      healingNote: 'Self-healing loop repairs schema or syntax issues automatically',
    },
    result: {
      backToProjects: 'Back to Projects',
      downloadPlay: 'Download & Play',
      saveStorage: 'Save to Storage',
      savedDone: 'Saved to My Projects',
      share: 'Share',
      shareCopied: 'Temporary ModCraft share link copied (valid 24h)',
      upgradeBannerPrefix: 'ModCraft: Newer version released:',
      upgradeBannerSuffix: '— Upgrade your mod automatically?',
      upgradeAction: 'Upgrade to New Version',
      upgrading: 'Upgrading & validating...',
      multiExportAction: 'Multi-Version Export',
      multiExportTitle: 'Export Across Multiple Versions (.zip)',
      multiExportDesc: 'Select target versions to generate compatible builds bundled in one ModCraft archive.',
      multiExportBtn: 'Build & Download Bundle',
      multiExporting: 'Building bundle...',
      elementsTitle: 'Added Elements',
      filesTitle: 'Generated Files Inspector',
      revisionsTitle: 'Revision History',
      refineTitle: 'Modify with New Prompt',
      refinePlaceholder:
        'Request changes, e.g.: Give the blade Speed II for 5s and add an emerald crafting recipe...',
      refineBtn: 'Apply Modification',
      refining: 'Updating package...',
      securityPassed: 'Security & Schema Verified',
      validationAttempts: 'Validation Attempts',
      installGuideTitle: 'Installation Guide',
      installAndroid:
        'Android: Tap .mcaddon/.mcpack to launch Minecraft Bedrock, or place Java files in PojavLauncher / ZalithLauncher.',
      installIos: 'iOS: Use Share Sheet and choose "Open in Minecraft".',
      installDesktop:
        'Desktop: Drop .jar into .minecraft/mods, or double-click .mcaddon to import into com.mojang.',
      installWeb: 'Web: Direct archive download starts automatically.',
    },
    projects: {
      title: 'My Projects',
      subtitle: 'Browse, upgrade, regenerate, duplicate, or download your creations',
      searchPlaceholder: 'Search by project name or namespace...',
      filterAll: 'All',
      filterBedrock: 'Bedrock',
      filterJava: 'Java',
      emptyTitle: 'No matching projects',
      emptyDesc: 'Create a new add-on or adjust your search filter.',
      open: 'Open',
      regenerate: 'Regenerate',
      duplicate: 'Duplicate',
      download: 'Download',
      delete: 'Delete',
      upgradeTag: 'Update available',
    },
    versionsPage: {
      title: 'Version Engine & Health Monitor',
      subtitle:
        '6-hour Cron sync from Mojang, Bedrock Patch Notes, Fabric Meta & @minecraft/server npm, plus automated Tier 1 & 2 smoke tests',
      syncNow: 'Sync Official Sources',
      syncing: 'Syncing...',
      runTests: 'Run Smoke Tests',
      testing: 'Testing...',
      lastSync: 'Last Sync',
      sourcesTitle: 'Official Sources',
      sourceOk: 'Connected',
      sourceFallback: 'Local Seed Cache',
      colVersion: 'Version',
      colEdition: 'Edition',
      colTier: 'Support Tier',
      colFormat: 'pack_format / Engine',
      colSuccess: 'Pass Rate',
      colSource: 'Source',
      demotedWarning: 'Notice: Any version dropping below 70% pass rate is automatically demoted.',
      openBlueprint: 'View SQL Schema & Sync Code',
    },
    settings: {
      title: 'Settings',
      subtitle: 'Manage language, appearance, account tier, save path, and legal notices',
      languageTitle: 'Language & Direction',
      languageDesc: 'Switches instantly without restarting the app',
      themeTitle: 'Theme',
      themeDesc: 'Switch between dark and light workspaces',
      darkMode: 'Dark Mode',
      lightMode: 'Light Mode',
      accountTitle: 'Account & Subscription',
      planFree: 'Free Plan (5 generations/day)',
      planPro: 'Pro Plan (Unlimited generations & queue priority)',
      upgradePro: 'Upgrade to Pro',
      downgradeFree: 'Switch to Free',
      signOut: 'Sign Out',
      savePathTitle: 'Default Save Path',
      savePathDesc: 'Auto-detected target directory for your OS',
      detectPath: 'Detect Path',
      aboutTitle: 'About ModCraft',
      aboutStoreNameLabel: 'Store Name',
      aboutPackageLabel: 'Package / Bundle ID',
      aboutDomainLabel: 'Official Domain',
      legalTitle: 'Safety & Legal Compliance',
      mojangNotice:
        'ModCraft is an independent application not affiliated with Mojang AB or Microsoft Corporation. All generated packs comply with Minecraft usage guidelines.',
      privacyBtn: 'Privacy Policy',
      termsBtn: 'Terms of Use',
      privacyText:
        'Prompts in ModCraft are used solely to generate and validate your Minecraft packages. API keys remain strictly server-side.',
      termsText:
        'Generating malicious code, server exploits, or copyrighted third-party mod assets is strictly prohibited.',
    },
    blueprint: {
      title: 'Full Production Blueprint & Source Kit — ModCraft',
      subtitle:
        'Platform configs (Android/iOS/Desktop/Web), SQL schemas, Flutter (com.modcraft.app), Docker/Gradle, and System Prompts',
      downloadKit: 'Download Full Starter Kit (.zip)',
      copyCode: 'Copy Code',
      copied: 'Copied',
      tabs: {
        architecture: 'Architecture',
        platforms: 'Platform Configs',
        database: 'SQL & API Notes',
        flutter: 'Flutter & ARB',
        backend: 'Backend, Cron & Docker',
        prompts: 'System Prompts',
        deploy: 'Deployment Guide',
      },
    },
    errors: {
      offline: 'Network connection lost. Please check your internet and retry.',
      generic: 'Something went wrong while generating. Please try again.',
      rateLimit: 'Temporary rate limit reached. Please wait a moment.',
    },
  },
  fr: {
    dir: 'ltr',
    brandName: 'ModCraft',
    brandLocalized: 'ModCraft',
    brandSubtitle: 'Créateur de mods Minecraft par IA',
    nav: {
      home: 'Accueil',
      create: 'Créer',
      projects: 'Projets',
      versions: 'Versions',
      settings: 'Paramètres',
      blueprint: 'Architecture',
      signIn: 'Connexion',
      newBuild: 'Nouveau',
    },
    auth: {
      heroTitle: 'ModCraft — Créateur de mods Minecraft par IA',
      heroSubtitle:
        'Transformez vos idées en fichiers Bedrock (.mcaddon), Data Packs Java, Shaders et mods Fabric/Forge/NeoForge des versions 1.x jusqu’à 26.x.',
      emailLabel: 'Adresse e-mail',
      emailPlaceholder: 'nom@modcraft.app',
      passwordLabel: 'Mot de passe',
      signInEmail: 'Connexion par e-mail',
      continueGoogle: 'Continuer avec Google',
      continueApple: 'Continuer avec Apple',
      continueGuest: 'Continuer en invité (limite quotidienne)',
      guestLimitNote: 'Le mode invité inclut 5 générations par jour avec sauvegarde locale.',
      mojangDisclaimer:
        'Avis : ModCraft est un outil indépendant non affilié à Mojang AB ou Microsoft.',
    },
    home: {
      title: 'ModCraft — Créateur de mods Minecraft par IA',
      subtitle:
        'Décrivez votre idée, sélectionnez la version via la matrice de compatibilité synchronisée, et laissez ModCraft générer et valider votre paquet.',
      createCta: 'Créer un projet',
      exploreBlueprint: 'Voir le code Flutter & Backend',
      recentTitle: 'Projets récents',
      recentEmpty: 'Aucun projet enregistré pour le moment.',
      recentEmptyCta: 'Créer votre premier pack',
      viewAll: 'Tout voir',
      inspirationTitle: 'Modèles d’inspiration',
      inspirationSubtitle: 'Chargez un exemple prêt à l’emploi dans l’atelier',
      useTemplate: 'Utiliser l’idée',
      statsProjects: 'Projets sauvegardés',
      statsQuota: 'Quota quotidien restant',
      statsEngines: 'Versions supportées',
    },
    create: {
      title: 'Atelier de création — ModCraft',
      subtitle: 'Configurez l’édition, la version et le format avec vérification de compatibilité',
      ideaLabel: 'Description de l’idée',
      ideaPlaceholder:
        'Exemple : Ajouter une épée mécanique en émeraude qui déclenche une onde de choc au clic droit...',
      voiceStart: 'Dictée vocale',
      voiceStop: 'Arrêter',
      voiceUnsupported: 'La reconnaissance vocale n’est pas prise en charge par ce navigateur.',
      editionLabel: 'Édition du jeu',
      bedrock: 'Bedrock Edition',
      java: 'Java Edition',
      versionLabel: 'Version cible',
      loadingVersions: 'Chargement des versions...',
      searchVersions: 'Rechercher une version (ex: 26.3, 1.20.1)...',
      latestBtn: 'Dernière version',
      bestMatchBtn: 'Meilleur choix',
      noVersionsMatch: 'Aucune version compatible avec ce chargeur.',
      latestTag: 'Récent',
      popularTag: 'Populaire',
      newTag: 'Nouveau',
      experimentalTag: 'Expérimental',
      legacyTag: 'Ancien',
      archivedTag: 'Archivé',
      tierLabels: {
        full: 'Niveau 1 · Support complet',
        stable: 'Niveau 2 · Stable',
        legacy: 'Niveau 3 · Ancien',
        experimental: 'Niveau 4 · Expérimental',
        archived: 'Archivé (lecture seule)',
      },
      tierNotes: {
        full: 'Génération complète, tests automatisés et support API 2026.',
        stable: 'Génération complète avec tests périodiques.',
        legacy: 'Meilleur effort ; certaines fonctionnalités modernes ne sont pas disponibles.',
        experimental: 'Version Snapshot/Preview en test ; l’API peut évoluer.',
        archived: 'Versions Classic/Alpha/Beta archivées uniquement. Choisissez 1.20.1, 1.21.1 ou 26.3.',
      },
      matrixSummary: 'Matrice de compatibilité',
      outputTypeLabel: 'Type de sortie',
      types: {
        addon: 'Add-on Bedrock',
        datapack: 'Data Pack Java',
        mod: 'Mod Java (Gradle)',
        resourcepack: 'Resource Pack',
        shader: 'Shader Pack',
        modpack: 'Modpack',
      },
      typeDescs: {
        addon: 'Behavior Pack + Resource Pack + Script API (.mcaddon)',
        datapack: 'Pack léger sans chargeur de mods (.zip)',
        mod: 'Projet Gradle complet prêt à compiler en .jar',
        resourcepack: 'Modèles, textures et traductions personnalisées',
        shader: 'Shaders GLSL Iris/OptiFine ou pack RenderDragon',
        modpack: 'Manifeste Modrinth .mrpack ou bundle Bedrock .mcaddon',
      },
      loaderLabel: 'Chargeur de mods Java',
      javaSimpleTip:
        'Conseil : Pour des mécaniques simples en Java, un Data Pack est plus léger et ne nécessite aucun chargeur.',
      switchToDatapack: 'Passer en Data Pack',
      bedrockShaderTip:
        'Remarque : Bedrock utilise RenderDragon ; un pack de ressources d’éclairage et de brouillard compatible sera généré.',
      advancedToggle: 'Options avancées',
      complexityLabel: 'Niveau de complexité',
      complexities: {
        simple: 'Simple',
        standard: 'Standard',
        advanced: 'Avancé',
      },
      modNameLabel: 'Nom du mod ou pack (optionnel)',
      modNamePlaceholder: 'Laisser vide pour nommer automatiquement',
      iconLabel: 'Icône du pack',
      iconAuto: 'Générer une icône pixel automatiquement',
      iconUpload: 'Importer une image',
      generateBtn: 'Générer et valider le paquet',
      quotaReached: 'Limite quotidienne gratuite atteinte. Passez à Pro dans les paramètres.',
      archivedBlocked: 'Génération désactivée pour les versions archivées.',
    },
    generating: {
      title: 'Génération et validation dans ModCraft',
      subtitle: 'Analyse approfondie, notes API, écriture et vérification de sécurité actives',
      cancel: 'Annuler',
      stages: {
        analyzing: 'Analyse de l’idée et notes API',
        writing: 'Écriture du code et JSON',
        assembling: 'Auto-réparation et assemblage',
        validating: 'Vérification du schéma et sécurité',
        ready: 'Prêt à jouer',
      },
      healingNote: 'La boucle d’auto-réparation corrige automatiquement les erreurs',
    },
    result: {
      backToProjects: 'Retour aux projets',
      downloadPlay: 'Télécharger et jouer',
      saveStorage: 'Sauvegarder',
      savedDone: 'Enregistré dans Mes projets',
      share: 'Partager',
      shareCopied: 'Lien temporaire ModCraft copié (valide 24h)',
      upgradeBannerPrefix: 'ModCraft : Nouvelle version disponible :',
      upgradeBannerSuffix: '— Mettre à niveau votre mod automatiquement ?',
      upgradeAction: 'Mettre à niveau le projet',
      upgrading: 'Mise à niveau...',
      multiExportAction: 'Export multi-versions',
      multiExportTitle: 'Exporter pour plusieurs versions (.zip)',
      multiExportDesc: 'Sélectionnez les versions cibles à regrouper dans une seule archive ModCraft.',
      multiExportBtn: 'Générer le bundle',
      multiExporting: 'Génération en cours...',
      elementsTitle: 'Éléments ajoutés',
      filesTitle: 'Explorateur de fichiers générés',
      revisionsTitle: 'Historique des révisions',
      refineTitle: 'Modifier avec une nouvelle instruction',
      refinePlaceholder:
        'Ex : Ajoutez un effet de vitesse pendant 5 secondes et une recette avec de l’émeraude...',
      refineBtn: 'Appliquer la modification',
      refining: 'Mise à jour...',
      securityPassed: 'Sécurité et schéma validés',
      validationAttempts: 'Tentatives de validation',
      installGuideTitle: 'Guide d’installation',
      installAndroid:
        'Android : Ouvrez .mcaddon/.mcpack dans Minecraft Bedrock, ou copiez les fichiers Java dans PojavLauncher.',
      installIos: 'iOS : Utilisez le menu Partager puis « Ouvrir dans Minecraft ».',
      installDesktop:
        'Bureau : Placez le .jar dans .minecraft/mods ou ouvrez .mcaddon dans com.mojang.',
      installWeb: 'Web : Téléchargement direct de l’archive.',
    },
    projects: {
      title: 'Mes projets',
      subtitle: 'Gérez, mettez à niveau, régénérez, dupliquez ou téléchargez vos créations',
      searchPlaceholder: 'Rechercher par nom ou identifiant...',
      filterAll: 'Tous',
      filterBedrock: 'Bedrock',
      filterJava: 'Java',
      emptyTitle: 'Aucun projet trouvé',
      emptyDesc: 'Créez un nouvel add-on ou modifiez le filtre.',
      open: 'Ouvrir',
      regenerate: 'Régénérer',
      duplicate: 'Dupliquer',
      download: 'Télécharger',
      delete: 'Supprimer',
      upgradeTag: 'Mise à jour dispo',
    },
    versionsPage: {
      title: 'Moteur de versions et supervision',
      subtitle:
        'Synchronisation Cron 6h depuis Mojang, Bedrock Patch Notes, Fabric Meta et tests automatisés des niveaux 1 et 2',
      syncNow: 'Synchroniser maintenant',
      syncing: 'Synchronisation...',
      runTests: 'Lancer les tests',
      testing: 'Tests en cours...',
      lastSync: 'Dernière sync',
      sourcesTitle: 'Sources officielles',
      sourceOk: 'Connecté',
      sourceFallback: 'Cache Seed local',
      colVersion: 'Version',
      colEdition: 'Édition',
      colTier: 'Niveau',
      colFormat: 'pack_format / Engine',
      colSuccess: 'Réussite',
      colSource: 'Source',
      demotedWarning: 'Avis : Toute version sous 70 % de réussite est rétrogradée automatiquement.',
      openBlueprint: 'Voir le schéma SQL et le code de sync',
    },
    settings: {
      title: 'Paramètres',
      subtitle: 'Langue, thème, compte, dossier cible et mentions légales',
      languageTitle: 'Langue et direction',
      languageDesc: 'Changement instantané sans redémarrage',
      themeTitle: 'Apparence',
      themeDesc: 'Choisissez entre le thème sombre et clair',
      darkMode: 'Mode sombre',
      lightMode: 'Mode clair',
      accountTitle: 'Compte et abonnement',
      planFree: 'Offre gratuite (5 créations/jour)',
      planPro: 'Offre Pro (illimité et priorité)',
      upgradePro: 'Passer à Pro',
      downgradeFree: 'Revenir à Gratuit',
      signOut: 'Déconnexion',
      savePathTitle: 'Chemin de sauvegarde',
      savePathDesc: 'Dossier détecté automatiquement selon votre système',
      detectPath: 'Détecter le chemin',
      aboutTitle: 'À propos de ModCraft',
      aboutStoreNameLabel: 'Nom dans les boutiques',
      aboutPackageLabel: 'Identifiant du paquet',
      aboutDomainLabel: 'Domaine officiel',
      legalTitle: 'Sécurité et conformité',
      mojangNotice:
        'ModCraft est une application indépendante non affiliée à Mojang AB ou Microsoft Corporation.',
      privacyBtn: 'Confidentialité',
      termsBtn: 'Conditions d’utilisation',
      privacyText:
        'Les instructions dans ModCraft servent uniquement à générer et valider vos paquets Minecraft. Les clés API restent côté serveur.',
      termsText:
        'Il est interdit de générer du code malveillant ou de copier des ressources protégées.',
    },
    blueprint: {
      title: 'Architecture et Code Source Complet — ModCraft',
      subtitle:
        'Configurations plateformes (Android/iOS/Desktop/Web), schéma SQL, Flutter (com.modcraft.app), Docker/Gradle et System Prompts',
      downloadKit: 'Télécharger le kit complet (.zip)',
      copyCode: 'Copier',
      copied: 'Copié',
      tabs: {
        architecture: 'Architecture',
        platforms: 'Configs Plateformes',
        database: 'SQL & Notes API',
        flutter: 'Flutter & ARB',
        backend: 'Backend, Cron & Docker',
        prompts: 'System Prompts',
        deploy: 'Déploiement',
      },
    },
    errors: {
      offline: 'Connexion réseau perdue. Vérifiez votre accès Internet.',
      generic: 'Une erreur est survenue. Veuillez réessayer.',
      rateLimit: 'Limite temporaire atteinte. Patientez un instant.',
    },
  },
};
