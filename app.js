/* ومضات ذكية مع منى مصطفى — منطق الموقع */
(function () {
  "use strict";

  // ---------- نصوص الواجهة ----------
  var T = {
    ar: {
      brand: "ومضات ذكية مع منى مصطفى",
      homeTitle: "أدوات تقييم للمعلمين",
      navTools: "الأدوات", navAbout: "لمحة عني",
      heroSub: "أدوات ذكية للمعلمين ومركّزي التقييم: بناء امتحانات، تقييم بديل، تصحيح، وتحليل مسوحات وخطط تدخّل. لكل أداة شرح وخطوات وفيديو وأمثلة من الميدان.",
      startH: "من وين نبدأ؟", startP: "اختاروا دوركم، ونقترح عليكم الأدوات الأنسب للبداية.", startAll: "أو تصفّحوا كل الأدوات ↓", startClose: "إخفاء",
      roles: [["teacher", "👩‍🏫", "معلم/ة", "أوراق عمل، تقييم بديل وتصحيح"], ["subject", "📚", "مركّز/ة موضوع", "امتحانات حسب المهارات وتخطيط مع الطاقم"], ["assess", "🎯", "مركّز/ة تقييم", "فحص امتحانات، مسوحات وخطط تدخّل"], ["lead", "🏫", "إدارة", "نتائج المدرسة، رزنامة وتقييم أصحاب الوظائف"]],
      see: "شاهدوا الأداة", vidSoonPill: "🎬 الفيديو قريبًا", tips: "نصائح", related: "أداة قريبة", qrH: "QR للورشات", qrP: "امسحوا الرمز بالهاتف لفتح صفحة هذه الأداة.", qrDl: "تنزيل الرمز (PNG)", qrAll: "كل رموز QR للطباعة", qrPageH: "رموز QR لكل الأدوات", qrPageP: "للورشات والعروض: كل رمز يفتح صفحة الشرح والإرشاد للأداة على الهاتف. اطبعوا الصفحة أو نزّلوا رمزًا واحدًا.", print: "🖨️ طباعة", siteName: "الموقع كله",
      heroCta: "استكشفوا الأدوات", heroAbout: "تعرّفوا عليّ",
      flow: [["📝", "تعبّئون نموذجًا قصيرًا"], ["✨", "تحصلون على برومبت كامل"], ["🤖", "تلصقونه في Claude"], ["✅", "تراجعون منتجًا جاهزًا"]],
      search: "ابحثوا عن أداة...", all: "الكل",
      explain: "الشرح والإرشاد", open: "افتحوا الأداة ↗",
      hasVideo: "▶ فيديو", examplesN: "أمثلة", hasGuide: "دليل مستخدم",
      noResults: "لا توجد أداة بهذا الاسم. جرّبوا كلمة أخرى.",
      teaserH: "من وراء ومضات ذكية؟",
      teaserP: "منى مصطفى - كناعنة، معلمة علوم ومركّزة تقييم ومرشدة تقييم، تبني أدوات تنطلق من غرفة الصف وتوفّر على المعلم وقته.",
      teaserBtn: "لمحة عني",
      footLine: "أدوات للمعلمين ومركّزي التقييم · القرار دائمًا للمعلم",
      rights: "© 2026 منى مصطفى · جميع الحقوق محفوظة", termsLink: "شروط الاستخدام",
      home: "الرئيسية",
      whatIs: "ما هذه الأداة؟", forWho: "لمن؟", youGet: "ماذا تحصلون؟", howTo: "خطوات الاستعمال",
      video: "فيديو إرشادي", videoSoon: "الفيديو الإرشادي قريبًا", videoSoon2: "إلى أن يجهز، اتبعوا الخطوات وشاهدوا الصور.",
      shots: "من داخل الأداة", examples: "أمثلة لأعمال أُنجزت بالأداة", examplesSoon: "الأمثلة قريبًا. هل استعملتم الأداة؟ أرسلوا لي ما أنجزتم ليظهر هنا (بدون أسماء طلاب).",
      prompt: "البرومبت", copy: "نسخ البرومبت", copied: "تم النسخ ✓", copyFail: "حدّدوا النص وانسخوه يدويًا",
      openTool: "افتحوا الأداة", guidePage: "صفحة الإرشاد الكاملة", prev: "الأداة السابقة", next: "الأداة التالية",
      remember: "تذكير: الأداة تنظّم التفكير وتوفّر الوقت، والمنتج يُراجَع دائمًا قبل وصوله للطلاب. لا تُدخلوا أسماء طلاب في أي أداة ذكاء اصطناعي.",
      other: "أدوات أخرى", otherDesc: "أدوات جديدة أُضيفت مؤخرًا، وشرحها قريبًا.",
      notFound: "لم نجد هذه الصفحة.", back: "العودة إلى الأدوات"
    },
    he: {
      brand: "הבזקים חכמים עם מונא מוסטפא",
      homeTitle: "כלי הערכה למורים",
      navTools: "הכלים", navAbout: "מי אני?",
      heroSub: "כלים חכמים למורים ולרכזי הערכה: בניית מבחנים, הערכה חלופית, בדיקת מבחנים, וניתוח מיפויים ותוכניות התערבות. לכל כלי הסבר, שלבים, סרטון ודוגמאות מהשטח.",
      startH: "מאיפה מתחילים?", startP: "בחרו את התפקיד שלכם, ונציע את הכלים המתאימים להתחלה.", startAll: "או עיינו בכל הכלים ↓", startClose: "הסתרה",
      roles: [["teacher", "👩‍🏫", "מורה", "דפי עבודה, הערכה חלופית ובדיקת מבחנים"], ["subject", "📚", "רכז/ת מקצוע", "מבחנים לפי מיומנויות ותכנון עם הצוות"], ["assess", "🎯", "רכז/ת הערכה", "בדיקת מבחנים, מיפויים ותוכניות התערבות"], ["lead", "🏫", "הנהלה", "תוצאות בית הספר, לוח עבודה והערכת בעלי תפקידים"]],
      see: "ככה זה נראה", vidSoonPill: "🎬 סרטון בקרוב", tips: "טיפים", related: "כלי קשור", qrH: "QR לסדנאות", qrP: "סרקו את הקוד בטלפון כדי לפתוח את עמוד הכלי.", qrDl: "הורדת הקוד (PNG)", qrAll: "כל קודי ה-QR להדפסה", qrPageH: "קודי QR לכל הכלים", qrPageP: "לסדנאות ולמצגות: כל קוד פותח בטלפון את עמוד ההסבר וההדרכה של הכלי. הדפיסו את העמוד או הורידו קוד בודד.", print: "🖨️ הדפסה", siteName: "האתר כולו",
      heroCta: "לכלים", heroAbout: "הכירו אותי",
      flow: [["📝", "ממלאים טופס קצר"], ["✨", "מקבלים פרומפט שלם"], ["🤖", "מדביקים ב-Claude"], ["✅", "בודקים תוצר מוכן"]],
      search: "חפשו כלי...", all: "הכול",
      explain: "הסבר והדרכה", open: "לכלי ↗",
      hasVideo: "▶ סרטון", examplesN: "דוגמאות", hasGuide: "מדריך משתמש",
      noResults: "לא נמצא כלי בשם הזה. נסו מילה אחרת.",
      teaserH: "מי עומדת מאחורי הבזקים חכמים?",
      teaserP: "מונא מוסטפא-כנענה, מורה למדעים, רכזת הערכה ומדריכת הערכה, בונה כלים שיוצאים מהכיתה וחוסכים למורה זמן.",
      teaserBtn: "מי אני?",
      footLine: "כלים למורים ולרכזי הערכה · ההחלטה תמיד של המורה",
      rights: "© 2026 מונא מוסטפא · כל הזכויות שמורות", termsLink: "תנאי שימוש",
      home: "דף הבית",
      whatIs: "מה הכלי עושה?", forWho: "למי?", youGet: "מה מקבלים?", howTo: "שלבי העבודה",
      video: "סרטון הדרכה", videoSoon: "סרטון ההדרכה בקרוב", videoSoon2: "עד שיהיה מוכן, עקבו אחרי השלבים והתמונות.",
      shots: "מתוך הכלי", examples: "דוגמאות לתוצרים שנעשו בכלי", examplesSoon: "דוגמאות בקרוב. השתמשתם בכלי? שלחו לי את התוצר כדי שיופיע כאן (בלי שמות תלמידים).",
      prompt: "הפרומפט", copy: "העתקת הפרומפט", copied: "הועתק ✓", copyFail: "סמנו את הטקסט והעתיקו ידנית",
      openTool: "לכלי", guidePage: "עמוד ההדרכה המלא", prev: "הכלי הקודם", next: "הכלי הבא",
      remember: "תזכורת: הכלי מארגן את החשיבה וחוסך זמן, ואת התוצר תמיד בודקים לפני שהוא מגיע לתלמידים. אל תזינו שמות תלמידים בשום כלי בינה מלאכותית.",
      other: "כלים נוספים", otherDesc: "כלים חדשים שנוספו לאחרונה, וההסבר עליהם בקרוב.",
      notFound: "העמוד לא נמצא.", back: "חזרה לכלים"
    },
    en: {
      brand: "Smart Flashes with Muna Mustafa",
      homeTitle: "Assessment tools for teachers",
      navTools: "Tools", navAbout: "About me",
      heroSub: "Smart tools for teachers and assessment coordinators: exam building, alternative assessment, grading, mapping analysis and intervention plans. Every tool has an explanation, steps, a video and real examples.",
      startH: "Where do I start?", startP: "Choose your role and we'll suggest the best tools to begin with.", startAll: "or browse all the tools ↓", startClose: "Hide",
      roles: [["teacher", "👩‍🏫", "Teacher", "Worksheets, alternative assessment and grading"], ["subject", "📚", "Subject coordinator", "Skill-based exams and planning with the team"], ["assess", "🎯", "Assessment coordinator", "Exam review, mappings and intervention plans"], ["lead", "🏫", "School leadership", "School results, staff calendar and role evaluations"]],
      see: "See it in action", vidSoonPill: "🎬 Video coming soon", tips: "Tips", related: "Related tool", qrH: "QR for workshops", qrP: "Scan with a phone to open this tool's page.", qrDl: "Download QR (PNG)", qrAll: "All QR codes for printing", qrPageH: "QR codes for every tool", qrPageP: "For workshops and presentations: each code opens the tool's guide page on a phone. Print this page or download a single code.", print: "🖨️ Print", siteName: "The whole site",
      heroCta: "Explore the tools", heroAbout: "Meet me",
      flow: [["📝", "Fill in a short form"], ["✨", "Get a complete prompt"], ["🤖", "Paste it into Claude"], ["✅", "Review a ready product"]],
      search: "Search for a tool...", all: "All",
      explain: "Guide & help", open: "Open tool ↗",
      hasVideo: "▶ Video", examplesN: "examples", hasGuide: "User guide",
      noResults: "No tool with that name. Try another word.",
      teaserH: "Who is behind Smart Flashes?",
      teaserP: "Muna Mustafa-Kanaana: science teacher, assessment coordinator and assessment mentor, building tools that start in the classroom and save teachers time.",
      teaserBtn: "About me",
      footLine: "Tools for teachers and assessment coordinators · the teacher always decides",
      rights: "© 2026 Muna Mustafa · All rights reserved", termsLink: "Terms of use",
      home: "Home",
      whatIs: "What does it do?", forWho: "For whom?", youGet: "What you get", howTo: "How to use it",
      video: "Training video", videoSoon: "Training video coming soon", videoSoon2: "Until then, follow the steps and screenshots.",
      shots: "Inside the tool", examples: "Examples made with this tool", examplesSoon: "Examples coming soon. Used the tool? Send me what you made so it can appear here (no student names).",
      prompt: "The prompt", copy: "Copy prompt", copied: "Copied ✓", copyFail: "Select the text and copy it manually",
      openTool: "Open the tool", guidePage: "Full guide page", prev: "Previous tool", next: "Next tool",
      remember: "Reminder: the tool organizes your thinking and saves time; always review the product before it reaches students. Never enter student names into any AI tool.",
      other: "More tools", otherDesc: "Recently added tools; their guides are coming soon.",
      notFound: "Page not found.", back: "Back to the tools"
    }
  };

  // ---------- محتوى «لمحة عني» ----------
  var PHOTO = "img/muna.webp";
  var CONTACT = {
    wa: "https://wa.me/972547955755",
    mail: "mailto:Munakanaanih@gmail.com",
    ig: "https://www.instagram.com/muna_kanaanih_mustafa/",
    fb: "https://www.facebook.com/share/1XHc7SCeq1/"
  };
  var ABOUT = {
    ar: {
      kicker: "لمحة عني",
      name: "منى مصطفى - كناعنة",
      role: "معلمة علوم، مركّزة تقييم، ومرشدة تقييم لمدارس ابتدائية وإعدادية · ابنة عرابة البطوف",
      intro: "أهلًا بكم زملائي وزميلاتي. على مدار عشرين عامًا علّمت العلوم والرياضيات لكل أنواع الصفوف، من صفوف التمكين (תל״ם، מנ״ע) حتى صفوف التميّز (מופת، עתודה מדעית). من هذا التنوّع تعلّمت أن لكل طالب طريقًا، وأن المعلم يحتاج أدوات توفّر وقته ليعطيه لطلابه.",
      stats: [["20", "عامًا في التدريس"], ["{n}", "أداة في الموقع"], ["3", "لغات: عربية، عبرية، إنجليزية"]],
      videoH: "🎥 منى تحدّثكم", videoP: "دقيقة عن الطريق الذي أوصلني إلى ومضات ذكية: ما تعلّمته من أبي وأمي، وسنوات العمل، ولماذا يبقى المعلم هو البوصلة.",
      storyH: "💻 كيف بدأت ومضات ذكية",
      story: ["رافقني منذ طفولتي شغف بالحاسوب والألعاب الرقمية وكل أداة تكنولوجية. ومع طفرة الذكاء الاصطناعي قرّرت أن أجمع هذا الشغف بخبرتي التعليمية، فطوّرت مهاراتي البرمجية بنفسي لأبني صفحات تفاعلية تخدم غرف التدريس.", "«ومضات ذكية» وُلدت من قلب الصف ومن معرفتي بالأعباء التي يحملها المعلم اليوم: مساعد ذكي يختصر الوقت، يساعد في بناء أدوات تقييم تراعي الفروق الفردية، ويُبقي القرار المهني بيد المعلم."],
      eduH: "🎓 الخلفية الأكاديمية والمهنية",
      edu: [["اللقب الأول (B.Ed)", "الرياضيات والفيزياء للمرحلة الإعدادية"], ["اللقب الثاني (M.Ed)", "الكيمياء والفيزياء للمرحلة الإعدادية"], ["دورة تأهيل مركّزي التقييم", "240 ساعة"]],
      classesH: "صفوف علّمتها", classes: ["תל״ם", "מנ״ע", "صفوف عادية", "מופת", "עתודה מדעית"],
      principlesH: "🧭 مبادئ أعمل بها",
      principles: [["أوجّه ولا أقرّر", "الأدوات تنظّم تفكير الطواقم ولا تعطيهم أجوبة جاهزة. القرار المهني يبقى لكم."], ["الخصوصية أولًا", "لا أسماء طلاب في أي أداة ذكاء اصطناعي: رموز وأرقام امتحانات بدل الأسماء."], ["ما لم يُقَس لا يُدَّعى", "الأرقام تُحسب من المعطيات، وما لم يُقَس يُسمّى تقييمًا نوعيًا."], ["من الصف وإلى الصف", "كل أداة وُلدت من حاجة حقيقية في مدرسة، وجُرّبت مع معلمين."]],
      offerH: "🤝 كيف يمكنني مساعدتكم",
      offer: [["🏫", "إرشاد مركّزات التقييم", "مرافقة المدرسة في خطة التقييم السنوية، المسوحات، وتحويل النتائج إلى خطة عمل."], ["👩‍🏫", "ورشات للطواقم", "التقييم البديل، بناء امتحانات حسب المهارات، واستعمال الذكاء الاصطناعي بمسؤولية."], ["🛠️", "أدوات لمدرستكم", "تكييف أداة قائمة لاحتياج مدرستكم أو بناء أداة جديدة."]],
      contactH: "يسعدني تواصلكم", contactP: "لسؤال عن أداة، طلب ورشة، أو مشاركة عمل أنجزتموه بإحدى الأدوات.",
      wa: "واتساب", mail: "بريد إلكتروني", ig: "إنستغرام", fb: "فيسبوك", toTools: "إلى الأدوات"
    },
    he: {
      kicker: "מי אני?",
      name: "מונא מוסטפא-כנענה",
      role: "מורה למדעים, רכזת הערכה ומדריכת הערכה לבתי ספר יסודיים וחטיבות ביניים · מעראבה",
      intro: "שלום לכולם, עמיתים ועמיתות. במשך עשרים שנה לימדתי מדעים ומתמטיקה בכל סוגי הכיתות, מכיתות תל״ם ומנ״ע ועד כיתות מופת ועתודה מדעית. מהגיוון הזה למדתי שלכל תלמיד יש דרך, ושהמורה צריך כלים שחוסכים לו זמן כדי שיוכל לתת אותו לתלמידים.",
      stats: [["20", "שנות הוראה"], ["{n}", "כלים באתר"], ["3", "שפות: ערבית, עברית, אנגלית"]],
      videoH: "🎥 מונא מספרת", videoP: "דקה על הדרך שהובילה אותי להבזקים חכמים: מה למדתי מאבי ומאמי, שנים של עבודה, ולמה המורה נשאר המצפן. הסרטון בערבית, עם כתוביות בעברית.",
      storyH: "💻 איך התחילו הבזקים חכמים",
      story: ["מילדות ליוותה אותי תשוקה למחשבים, למשחקים דיגיטליים ולכל כלי טכנולוגי. עם פריצת הבינה המלאכותית החלטתי לחבר את התשוקה הזאת לניסיון החינוכי שלי, ופיתחתי בעצמי כישורי תכנות כדי לבנות דפים אינטראקטיביים שמשרתים את הכיתה.", "״הבזקים חכמים״ נולדו מתוך הכיתה ומההיכרות שלי עם העומס שהמורה נושא היום: עוזר חכם שחוסך זמן, עוזר לבנות כלי הערכה שמתאימים לשונות בין התלמידים, ומשאיר את ההחלטה המקצועית בידי המורה."],
      eduH: "🎓 רקע אקדמי ומקצועי",
      edu: [["תואר ראשון (B.Ed)", "מתמטיקה ופיזיקה לחטיבת הביניים"], ["תואר שני (M.Ed)", "כימיה ופיזיקה לחטיבת הביניים"], ["הכשרת רכזי הערכה", "240 שעות"]],
      classesH: "כיתות שלימדתי", classes: ["תל״ם", "מנ״ע", "כיתות רגילות", "מופת", "עתודה מדעית"],
      principlesH: "🧭 העקרונות שלי",
      principles: [["מכוונת ולא מחליטה", "הכלים מארגנים את החשיבה של הצוותים ולא נותנים תשובות מוכנות. ההחלטה המקצועית נשארת שלכם."], ["פרטיות קודם", "אין שמות תלמידים באף כלי בינה מלאכותית: קודים ומספרי מבחן במקום שמות."], ["מה שלא נמדד לא נטען", "המספרים מחושבים מהנתונים, ומה שלא נמדד נקרא הערכה איכותנית."], ["מהכיתה ובחזרה לכיתה", "כל כלי נולד מצורך אמיתי בבית ספר ונוסה עם מורים."]],
      offerH: "🤝 איך אני יכולה לעזור",
      offer: [["🏫", "הדרכת רכזות הערכה", "ליווי בית הספר בתוכנית ההערכה השנתית, במיפויים, ובהפיכת התוצאות לתוכנית עבודה."], ["👩‍🏫", "סדנאות לצוותים", "הערכה חלופית, בניית מבחנים לפי מיומנויות, ושימוש אחראי בבינה מלאכותית."], ["🛠️", "כלים לבית הספר שלכם", "התאמת כלי קיים לצורך של בית הספר או בניית כלי חדש."]],
      contactH: "אשמח לשמוע מכם", contactP: "לשאלה על כלי, לבקשת סדנה, או כדי לשתף תוצר שעשיתם באחד הכלים.",
      wa: "וואטסאפ", mail: "דוא״ל", ig: "אינסטגרם", fb: "פייסבוק", toTools: "לכלים"
    },
    en: {
      kicker: "About me",
      name: "Muna Mustafa-Kanaana",
      role: "Science teacher, assessment coordinator and assessment mentor for primary and middle schools · from Arraba",
      intro: "Hello, colleagues. For twenty years I have taught science and math to every kind of class, from support classes to excellence and science-track classes. That variety taught me that every student has a path, and that teachers need tools that save time they can give back to their students.",
      stats: [["20", "years of teaching"], ["{n}", "tools on the site"], ["3", "languages: Arabic, Hebrew, English"]],
      videoH: "🎥 Muna in her own words", videoP: "A minute on the road to Smart Flashes: what I learned from my father and mother, years of work, and why the teacher stays the compass. The video is in Arabic.",
      storyH: "💻 How Smart Flashes began",
      story: ["Since childhood I have loved computers, digital games and every kind of technology. With the rise of AI I decided to combine that passion with my teaching experience, and taught myself to code so I could build interactive pages for the classroom.", "Smart Flashes was born in the classroom, from knowing the load teachers carry today: a smart assistant that saves time, helps build assessments that respect differences between students, and leaves the professional decision with the teacher."],
      eduH: "🎓 Academic and professional background",
      edu: [["B.Ed", "Mathematics and physics for middle school"], ["M.Ed", "Chemistry and physics for middle school"], ["Assessment coordinator training", "240 hours"]],
      classesH: "Classes I have taught", classes: ["Support classes (Talam, Mena)", "Regular classes", "Excellence (Mofet)", "Science track (Atuda)"],
      principlesH: "🧭 Principles I work by",
      principles: [["I guide, I don't decide", "The tools organize teams' thinking rather than hand out answers. The professional decision stays with you."], ["Privacy first", "No student names in any AI tool: codes and exam numbers instead."], ["No claims without data", "Numbers are calculated from the data; what wasn't measured is called qualitative assessment."], ["From the classroom, for the classroom", "Every tool grew out of a real school need and was tried with teachers."]],
      offerH: "🤝 How I can help",
      offer: [["🏫", "Mentoring assessment coordinators", "Supporting a school's annual assessment plan, mappings, and turning results into a work plan."], ["👩‍🏫", "Staff workshops", "Alternative assessment, skill-based exams, and responsible use of AI."], ["🛠️", "Tools for your school", "Adapting an existing tool to your school's need, or building a new one."]],
      contactH: "I'd love to hear from you", contactP: "Ask about a tool, request a workshop, or share something you made with one of the tools.",
      wa: "WhatsApp", mail: "Email", ig: "Instagram", fb: "Facebook", toTools: "To the tools"
    }
  };

  // ---------- أدوات مساعدة ----------
  var SHEET_URL = "https://docs.google.com/spreadsheets/d/14fwLbzknnZDgMptGIj8qVY0eaCdY_V-zUxhbLE769No/gviz/tq?tqx=out:json&gid=0";
  var lang = "ar";
  var extraTools = []; // أدوات من جدول Google Sheets غير موجودة في tools.js
  var app = document.getElementById("app");
  var catFilter = "all", query = "", role = null;
  var ROLE_TOOLS = {
    teacher: ["worksheets-skill", "board", "alt-assess", "grading-prompt", "mapping"],
    subject: ["languages", "science-math", "humanities", "creative", "mapping", "planning"],
    assess:  ["exam-check", "mapping", "analytics", "planning", "creative"],
    lead:    ["planning", "seven-arenas", "calendar", "class-tracking"]
  };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function L(o) { if (o == null) return ""; if (typeof o === "string") return o; return o[lang] || o.ar || o.he || o.en || ""; }
  function img(o) { if (!o) return ""; if (typeof o === "string") return o; return o[lang] || o.ar; }
  function cat(id) { for (var i = 0; i < CATEGORIES.length; i++) if (CATEGORIES[i].id === id) return CATEGORIES[i]; return null; }
  function tool(id) { for (var i = 0; i < TOOLS.length; i++) if (TOOLS[i].id === id) return TOOLS[i]; return null; }
  function norm(u) { return String(u || "").trim().toLowerCase().replace(/\\_/g, "_").replace(/\/+$/, ""); }
  function ext(href) { return ' href="' + esc(href) + '" target="_blank" rel="noopener noreferrer"'; }
  var t = function (k) { return T[lang][k]; };

  // ---------- العناوين ----------
  // لكل صفحة عنوان ثابت يقرأه جوجل: tool/<id>/ بالعربية، he/tool/<id>/ بالعبرية، en/tool/<id>/ بالإنجليزية.
  // الملفات الثابتة يبنيها build/build.js. الروابط القديمة (#/tool/<id>) والباركودات المطبوعة تبقى تعمل من الصفحة الرئيسية.
  var ROOT = new URL(".", document.baseURI).pathname;
  var PATH = location.pathname.indexOf(ROOT) === 0 ? location.pathname.slice(ROOT.length).replace(/(^|\/)index\.html$/, "$1") : "";
  var pathLang = PATH ? (PATH.match(/^(he|en)(\/|$)/) || [])[1] || "ar" : null;
  function url(r, l) { l = l || lang; return (l === "ar" ? "" : l + "/") + r || "./"; }
  function current() { // الصفحة الحالية: "" أو "about/" أو "tool/<id>/"
    var h = location.hash;
    var r = !PATH && h.indexOf("#/") === 0 ? h.slice(2).replace(/[?&].*$/, "") : PATH.replace(/^(he|en)(\/|$)/, "");
    return r && r.slice(-1) !== "/" ? r + "/" : r;
  }

  // ---------- اللغة ----------
  function setLang(l, silent) {
    if (!T[l]) l = "ar";
    lang = l;
    try { localStorage.setItem("sf-lang", l); } catch (e) {}
    var h = document.documentElement;
    h.lang = l; h.dir = l === "en" ? "ltr" : "rtl";
    document.querySelectorAll("[data-t]").forEach(function (el) { el.textContent = t(el.getAttribute("data-t")); });
    document.querySelectorAll("a[data-r]").forEach(function (a) { a.setAttribute("href", url(a.getAttribute("data-r"))); });
    document.querySelectorAll(".lang button").forEach(function (b) { b.classList.toggle("on", b.getAttribute("data-lang") === l); });
    if (!silent) route();
  }

  // ---------- الصفحة الرئيسية ----------
  function cardHTML(tl) {
    var c = cat(tl.cat) || { color: "#4a5a7a" };
    var nEx = (tl.examples || []).length;
    var badges = "";
    if (tl.video) badges += '<span class="bd v">' + t("hasVideo") + "</span>";
    if (tl.guide) badges += '<span class="bd g">📘 ' + t("hasGuide") + "</span>";
    if (nEx) badges += '<span class="bd e">' + nEx + " " + t("examplesN") + "</span>";
    var acts = tl.extra
      ? '<a class="btn main"' + ext(openUrl(tl)) + ">" + t("open") + "</a>"
      : '<a class="btn main" href="' + url("tool/" + tl.id + "/") + '">' + t("explain") + '</a><a class="btn soft"' + ext(openUrl(tl)) + ">" + (tl.urlLabel ? esc(L(tl.urlLabel)) + " ↗" : t("open")) + "</a>";
    return '<article class="card" style="--c:' + c.color + '">' +
      '<div class="card-h"><div class="ti">' + (tl.icon || "✨") + "</div><h3>" + esc(L(tl.name)) + "</h3></div>" +
      "<p>" + esc(L(tl.short)) + "</p>" +
      (badges ? '<div class="badges">' + badges + "</div>" : "") +
      '<div class="acts">' + acts + "</div></article>";
  }

  function matches(tl) {
    if (!query) return true;
    var q = query.toLowerCase();
    var hay = [tl.name, tl.short, tl.about].map(function (o) { return o ? [o.ar, o.he, o.en].join(" ") : ""; }).join(" ").toLowerCase();
    return hay.indexOf(q) >= 0;
  }

  function renderHome() {
    var flow = t("flow").map(function (s, i) {
      return (i ? '<span class="ar">←</span>' : "") + '<div class="st"><b>' + s[0] + "</b><span>" + esc(s[1]) + "</span></div>";
    }).join("");
    var chips = '<button class="chip' + (catFilter === "all" ? " on" : "") + '" data-cat="all">' + t("all") + "</button>" +
      CATEGORIES.map(function (c) { return '<button class="chip' + (catFilter === c.id ? " on" : "") + '" style="--c:' + c.color + '" data-cat="' + c.id + '">' + c.icon + " " + esc(L(c.name)) + "</button>"; }).join("");
    app.innerHTML =
      '<section class="hero"><div class="wrap">' +
        '<img class="logo" src="img/logo.png" alt="" width="132" height="132">' +
        "<h1>" + esc(t("brand")) + "</h1>" +
        '<p class="sub">' + esc(t("heroSub")) + "</p>" +
        '<div class="cta"><a class="btn gold" href="#tools" data-scroll="tools">' + t("heroCta") + ' ↓</a><a class="btn line" href="' + url("about/") + '">' + t("heroAbout") + "</a></div>" +
        '<div class="flow">' + flow + "</div>" +
      "</div></section>" +
      '<div class="wrap filter" id="tools"><div class="filter-in">' +
        '<label class="search">🔎<input type="search" id="q" placeholder="' + esc(t("search")) + '" value="' + esc(query) + '"></label>' + chips +
      "</div></div>" +
      '<div class="wrap"><section class="start" id="start"><h2>🧭 ' + esc(t("startH")) + "</h2><p>" + esc(t("startP")) + '</p><div class="roles">' +
        t("roles").map(function (r) { return '<button type="button" class="role' + (role === r[0] ? " on" : "") + '" data-role="' + r[0] + '"><i>' + r[1] + "</i><b>" + esc(r[2]) + "</b><span>" + esc(r[3]) + "</span></button>"; }).join("") +
      '</div><div id="roleTools"></div></section></div>' +
      '<div class="wrap" id="cats"></div>' +
      '<div class="wrap"><section class="teaser"><img src="' + PHOTO + '" alt="" loading="lazy" onerror="this.src=\'img/logo.png\'"><div><h2>' + esc(t("teaserH")) + "</h2><p>" + esc(t("teaserP")) + '</p><a class="btn gold" href="' + url("about/") + '">' + t("teaserBtn") + "</a></div></section></div>";
    renderCats();
    renderRole();
    app.querySelectorAll(".role").forEach(function (b) {
      b.addEventListener("click", function () {
        role = role === b.getAttribute("data-role") ? null : b.getAttribute("data-role");
        app.querySelectorAll(".role").forEach(function (x) { x.classList.toggle("on", x.getAttribute("data-role") === role); });
        renderRole();
      });
    });
    var q = document.getElementById("q");
    q.addEventListener("input", function () { query = q.value.trim(); renderCats(); });
    app.querySelectorAll(".chip").forEach(function (b) {
      b.addEventListener("click", function () {
        catFilter = b.getAttribute("data-cat");
        app.querySelectorAll(".chip").forEach(function (x) { x.classList.toggle("on", x === b); });
        renderCats();
      });
    });
    app.querySelector("[data-scroll]").addEventListener("click", function (e) { e.preventDefault(); document.getElementById("tools").scrollIntoView(); });
  }

  function renderRole() {
    var box = document.getElementById("roleTools");
    if (!box) return;
    if (!role) { box.innerHTML = ""; return; }
    var list = ROLE_TOOLS[role].map(tool).filter(Boolean);
    box.innerHTML = '<div class="grid">' + list.map(cardHTML).join("") + '</div><p class="all"><a href="#tools" id="toAll">' + esc(t("startAll")) + "</a></p>";
    document.getElementById("toAll").addEventListener("click", function (e) { e.preventDefault(); document.getElementById("cats").scrollIntoView(); });
  }

  function renderCats() {
    var box = document.getElementById("cats");
    var groups = CATEGORIES.map(function (c) { return { c: c, list: TOOLS.filter(function (x) { return x.cat === c.id; }) }; });
    if (extraTools.length) groups.push({ c: { id: "other", color: "#8a7a55", icon: "➕", name: T.ar && { ar: T.ar.other, he: T.he.other, en: T.en.other }, desc: { ar: T.ar.otherDesc, he: T.he.otherDesc, en: T.en.otherDesc } }, list: extraTools });
    var html = "", any = false;
    groups.forEach(function (g) {
      if (catFilter !== "all" && catFilter !== g.c.id) return;
      var list = g.list.filter(matches);
      if (!list.length) return;
      any = true;
      html += '<section class="cat" id="cat-' + g.c.id + '" style="--c:' + g.c.color + '">' +
        '<div class="cat-h"><div class="ic">' + g.c.icon + "</div><h2>" + esc(L(g.c.name)) + "</h2></div>" +
        "<p>" + esc(L(g.c.desc)) + "</p>" +
        '<div class="grid">' + list.map(cardHTML).join("") + "</div></section>";
    });
    box.innerHTML = any ? html : '<p class="empty">' + t("noResults") + "</p>";
  }

  // ---------- صفحة أداة ----------
  function videoHTML(v) {
    // a video per language: { ar: {...}, he: {...} } — falls back to Arabic
    if (v && (v.ar || v.he || v.en)) v = v[lang] || v.ar || v.he || v.en;
    if (!v) return '<div class="novid"><div><b>🎬</b><strong>' + t("videoSoon") + "</strong><br>" + t("videoSoon2") + "</div></div>";
    if (v.drive) return '<div class="video"><iframe src="https://drive.google.com/file/d/' + esc(v.drive) + '/preview" allow="autoplay; fullscreen" allowfullscreen loading="lazy" title="video"></iframe></div>';
    if (v.youtube) return '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + esc(v.youtube) + '" allow="fullscreen" allowfullscreen loading="lazy" title="video"></iframe></div>';
    if (v.mp4) return '<div class="video"><video controls preload="metadata" src="' + esc(v.mp4) + '"></video></div>';
    return "";
  }

  function openUrl(tl) { return tl.urlLang ? tl.url + "?lang=" + lang : tl.url; }
  function renderTool(id) {
    var tl = tool(id);
    if (!tl) return renderNotFound();
    var c = cat(tl.cat);
    var idx = TOOLS.indexOf(tl);
    var prev = TOOLS[(idx - 1 + TOOLS.length) % TOOLS.length], next = TOOLS[(idx + 1) % TOOLS.length];
    var openLabel = tl.urlLabel ? L(tl.urlLabel) : t("openTool");
    var shots = [img(tl.img), img(tl.img2)].filter(Boolean);
    var gal = tl.gallery ? tl.gallery.map(function (g) { return { src: img(g.img), cap: L(g.cap) }; }) : shots.map(function (x) { return { src: x, cap: "" }; });
    var tips = (tl.tips && (tl.tips[lang] || tl.tips.ar)) || [];
    var top;
    var galBox = gal.length ? '<div class="box"><h2>👀 ' + t("see") + (tl.video ? "" : ' <span class="soonpill">' + t("vidSoonPill") + '</span>') + '</h2><div class="gallery' + (gal.length === 1 ? " one" : "") + '">' +
      gal.map(function (g) { return '<figure><img src="' + esc(g.src) + '" alt="' + esc(g.cap || L(tl.name)) + '" loading="lazy">' + (g.cap ? "<figcaption>" + esc(g.cap) + "</figcaption>" : "") + "</figure>"; }).join("") + "</div></div>" : "";
    if (tl.video) top = '<div class="box"><h2>🎬 ' + t("video") + "</h2>" + videoHTML(tl.video) + "</div>" + (tl.gallery ? galBox : "");
    else top = galBox;
    if (!tl.video) shots = [];
    var ex = (tl.examples || []).map(function (e, i) { return { e: e, i: i }; }).sort(function (x, y) {
      function rank(e) { return e.lang === lang ? 0 : !e.lang ? 1 : 2; }
      return rank(x.e) - rank(y.e) || x.i - y.i;
    }).map(function (x) { return x.e; });
    var LN = { ar: "عربي", he: "עברית", en: "English" };
    var steps = (tl.steps && (tl.steps[lang] || tl.steps.ar)) || [];
    var gets = (tl.get && (tl.get[lang] || tl.get.ar)) || [];

    var main =
      top +
      '<div class="box"><h2>💡 ' + t("whatIs") + (!tl.video && !gal.length ? ' <span class="soonpill">' + t("vidSoonPill") + "</span>" : "") + "</h2><p style=\"margin:0\">" + esc(L(tl.about)) + "</p></div>" +
      '<div class="box"><h2>🪜 ' + t("howTo") + ' <span class="n">' + steps.length + "</span></h2><ol class=\"steps\">" + steps.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol></div>" +
      (tips.length ? '<div class="box"><h2>💡 ' + t("tips") + '</h2><ul class="gets">' + tips.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul></div>" : "") +
      (tl.prompt ? '<div class="box prompt"><h2>✍️ ' + t("prompt") + '</h2><pre id="ptext"' + (tl.promptDir === "rtl" ? ' class="rtl"' : "") + ">" + esc(L(tl.prompt)) + '</pre><button class="btn dark" id="copyBtn" type="button">' + t("copy") + "</button></div>" : "") +
      (tl.prompt2 ? '<div class="box prompt"><h2>✍️ ' + esc(L(tl.prompt2.title)) + '</h2>' + (tl.prompt2.intro ? '<p>' + esc(L(tl.prompt2.intro)) + '</p>' : '') + '<pre id="ptext2" class="rtl">' + esc(L(tl.prompt2.text)) + '</pre><button class="btn dark" id="copyBtn2" type="button">' + t("copy") + "</button></div>" : "") +
      '<div class="box"><h2>🗂️ ' + t("examples") + (ex.length ? ' <span class="n">' + ex.length + "</span>" : "") + "</h2>" +
        (ex.length ? '<ul class="ex">' + ex.map(function (e) {
          return "<li><a" + ext(e.url) + '><span class="k">' + esc(e.kind) + '</span><span><span class="t">' + esc(L(e.title)) + (e.lang ? ' <i class="lg lg-' + e.lang + '">' + LN[e.lang] + "</i>" : "") + '</span><span class="d">' + esc(L(e.desc)) + "</span></span></a></li>";
        }).join("") + "</ul>" : '<p class="soon">' + t("examplesSoon") + "</p>") + "</div>";

    var side =
      '<div class="sticky">' +
      '<div class="box opener"><a class="btn dark"' + ext(openUrl(tl)) + ">" + esc(openLabel) + " ↗</a>" +
        (tl.links || []).map(function (k) { return '<a class="btn ' + (k.style || "soft") + '"' + ext(L(k.url)) + ">" + (k.icon || "") + " " + esc(L(k.label)) + "</a>"; }).join("") +
        (tl.guide ? '<a class="btn soft"' + ext(typeof tl.guide === "string" ? tl.guide : L(tl.guide)) + ">📘 " + esc(tl.guideLabel ? L(tl.guideLabel) : t("guidePage")) + "</a>" : "") + "</div>" +
      '<div class="box"><h2>🎁 ' + t("youGet") + '</h2><ul class="gets">' + gets.map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul></div>" +
      (shots.length ? '<div class="box"><h2>🖼️ ' + t("shots") + '</h2><div class="shots">' + shots.map(function (s) { return '<img src="' + esc(s) + '" alt="' + esc(L(tl.name)) + '" loading="lazy">'; }).join("") + "</div></div>" : "") +
      (tl.related ? tl.related.map(tool).filter(Boolean).map(function (r) { return '<a class="box relbox" href="' + url("tool/" + r.id + "/") + '"><small>🔗 ' + t("related") + "</small><b>" + (r.icon || "") + " " + esc(L(r.name)) + "</b><span>" + esc(L(r.short)) + "</span></a>"; }).join("") : "") +
      '<div class="box qrbox"><h2>📱 ' + t("qrH") + '</h2><img src="img/qr/' + tl.id + '.svg" alt="QR" width="180" height="180" onerror="this.parentNode.remove()"><p>' + t("qrP") + '</p><a class="btn soft" href="img/qr/' + tl.id + '.png" download="qr-' + tl.id + '.png">⬇ ' + t("qrDl") + '</a><a class="lnk" href="' + url("qr/") + '">' + t("qrAll") + "</a></div>" +
      '<div class="box" style="background:#fffaf0"><p style="margin:0;font-size:14.5px;color:var(--muted)">🔒 ' + t("remember") + "</p></div>" +
      "</div>";

    app.innerHTML =
      '<div class="tool-page" style="--c:' + c.color + '">' +
      '<section class="tp-head"><div class="wrap">' +
        '<div class="crumb"><a href="' + url("") + '">' + t("home") + "</a><span>›</span><a href=\"" + url("") + "#cat-" + c.id + '">' + esc(L(c.name)) + "</a></div>" +
        '<div class="tp-title"><div class="ti">' + (tl.icon || "✨") + "</div><h1>" + esc(L(tl.name)) + "</h1></div>" +
        '<p class="lead">' + esc(L(tl.short)) + "</p>" +
        '<span class="who">👥 ' + t("forWho") + " " + esc(L(tl.who)) + "</span>" +
        '<div><a class="btn gold"' + ext(openUrl(tl)) + ">" + esc(openLabel) + " ↗</a></div>" +
      "</div></section>" +
      '<div class="wrap"><div class="tp-body"><div>' + main + "</div><aside>" + side + "</aside></div>" +
      '<nav class="pn"><a href="' + url("tool/" + prev.id + "/") + '"><small>' + t("prev") + "</small><b>" + esc(L(prev.name)) + '</b></a><a class="nx" href="' + url("tool/" + next.id + "/") + '"><small>' + t("next") + "</small><b>" + esc(L(next.name)) + "</b></a></nav></div></div>";

    [["copyBtn", "ptext"], ["copyBtn2", "ptext2"]].forEach(function (pr) {
    var cb = document.getElementById(pr[0]);
    if (cb) cb.addEventListener("click", function () {
      var txt = document.getElementById(pr[1]).textContent;
      var ok = function () { cb.textContent = t("copied"); setTimeout(function () { cb.textContent = t("copy"); }, 1800); };
      var fail = function () { cb.textContent = t("copyFail"); };
      try { navigator.clipboard.writeText(txt).then(ok, fail); } catch (e) { fail(); }
    });
    });
    app.querySelectorAll(".shots img, .gallery img").forEach(function (im) {
      im.addEventListener("click", function () {
        var d = document.createElement("div"); d.className = "lb"; d.innerHTML = '<img src="' + im.src + '" alt="">';
        d.addEventListener("click", function () { d.remove(); }); document.body.appendChild(d);
      });
    });
  }

  // ---------- لمحة عني ----------
  function renderAbout() {
    var A = ABOUT[lang];
    var n = TOOLS.length + extraTools.length;
    app.innerHTML =
      '<div class="ab-page">' +
      '<section class="ab-hero"><div class="wrap"><img class="ph" src="' + PHOTO + '" alt="' + esc(A.name) + '" onerror="this.src=\'img/logo.png\'">' +
        '<div class="tx"><div class="k">' + esc(A.kicker) + "</div><h1>" + esc(A.name) + '</h1><p style="color:var(--gold2);font-weight:600;margin-bottom:10px">' + esc(A.role) + "</p><p>" + esc(A.intro) + "</p>" +
        '<div class="cta" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn gold"' + ext(CONTACT.wa) + ">💬 " + esc(A.wa) + '</a><a class="btn line" href="' + url("") + '">' + esc(A.toTools) + "</a></div></div>" +
      "</div></section>" +
      '<div class="wrap">' +
        '<div class="stats">' + A.stats.map(function (s) { return '<div class="stat"><b>' + esc(s[0].replace("{n}", n)) + "</b><span>" + esc(s[1]) + "</span></div>"; }).join("") + "</div>" +
        '<section class="ab-video"><div class="v"><video controls playsinline preload="metadata" poster="img/about-video-poster.jpg" src="files/about-video.mp4">' + (lang === "he" ? '<track kind="subtitles" srclang="he" label="עברית" src="files/about-video-he.vtt" default>' : "") + '</video></div>' +
          '<div class="tx"><h2>' + esc(A.videoH) + "</h2><p>" + esc(A.videoP) + "</p></div></section>" +
        '<div class="ab-grid">' +
          '<div class="box"><h2>' + esc(A.storyH) + "</h2>" + A.story.map(function (p) { return "<p>" + esc(p) + "</p>"; }).join("") + "</div>" +
          '<div class="box"><h2>' + esc(A.eduH) + '</h2><ul class="tl">' + A.edu.map(function (e) { return "<li><b>" + esc(e[0]) + "</b><span>" + esc(e[1]) + "</span></li>"; }).join("") + "</ul>" +
            '<h3 style="margin:18px 0 4px;font-size:16px">' + esc(A.classesH) + '</h3><div class="tags">' + A.classes.map(function (c) { return "<span>" + esc(c) + "</span>"; }).join("") + "</div></div>" +
        "</div>" +
        '<h2 class="sec-h">' + esc(A.principlesH) + '</h2><div class="offer">' + A.principles.map(function (p) { return "<div><b>" + esc(p[0]) + "</b><p>" + esc(p[1]) + "</p></div>"; }).join("") + "</div>" +
        '<h2 class="sec-h">' + esc(A.offerH) + '</h2><div class="offer">' + A.offer.map(function (p) { return "<div><i>" + p[0] + "</i><b>" + esc(p[1]) + "</b><p>" + esc(p[2]) + "</p></div>"; }).join("") + "</div>" +
        '<section class="contact"><h2>' + esc(A.contactH) + "</h2><p>" + esc(A.contactP) + '</p><div class="row">' +
          '<a class="btn gold"' + ext(CONTACT.wa) + ">💬 " + esc(A.wa) + "</a>" +
          '<a class="btn line" href="' + CONTACT.mail + '">✉️ ' + esc(A.mail) + "</a>" +
          '<a class="btn line"' + ext(CONTACT.ig) + ">📸 " + esc(A.ig) + "</a>" +
          '<a class="btn line"' + ext(CONTACT.fb) + ">👍 " + esc(A.fb) + "</a>" +
        "</div></section>" +
      "</div></div>";
  }

  function renderQR() {
    var items = [{ id: "site", name: { ar: T.ar.brand, he: T.he.brand, en: T.en.brand }, short: { ar: T.ar.siteName, he: T.he.siteName, en: T.en.siteName }, cat: "" }].concat(TOOLS);
    app.innerHTML = '<div class="wrap qrpage"><div class="qr-head"><div><h1>📱 ' + t("qrPageH") + "</h1><p>" + t("qrPageP") + '</p></div><button class="btn dark" type="button" id="printBtn">' + t("print") + "</button></div>" +
      '<div class="qrgrid">' + items.map(function (it) {
        var c = cat(it.cat) || { color: "#e3b44c" };
        return '<div class="qrcard" style="--c:' + c.color + '"><img src="img/qr/' + it.id + '.svg" alt="" width="160" height="160"><b>' + (it.icon ? it.icon + " " : "") + esc(L(it.name)) + '</b><a href="img/qr/' + it.id + '.png" download="qr-' + it.id + '.png">⬇ PNG</a></div>';
      }).join("") + "</div></div>";
    document.getElementById("printBtn").addEventListener("click", function () { window.print(); });
  }

  // ---------- شروط الاستخدام ----------
  var TERMS = {
    ar: { h: "شروط الاستخدام", up: "آخر تحديث: 30.12.2026",
      intro: "بُنيت أدوات «ومضات ذكية» لتخدم المعلمين والطواقم. استخدموها بحرية في عملكم، واحفظوا حق من بناها.",
      s: [["ما هو محمي", "نصوص الموقع والمنصات، والأوامر الجاهزة، والتصميم، والأدلة، والفيديوهات، والبرمجة، واسم «ومضات ذكية» وشعارها: جميعها من عمل منى مصطفى، وجميع الحقوق محفوظة. المواد التي مصدرها جهات أخرى تبقى حقوقها لأصحابها."],
          ["المسموح", "استخدام الأدوات في عملكم التربوي، ومشاركة رابط الموقع أو رابط أي أداة مع الزملاء، وعرض الأدوات في جلسات الطاقم مع ذكر المصدر."],
          ["ما تُعدّونه بالأدوات", "الامتحانات والمهام والخطط والتقارير التي تُعدّونها هي لكم: عدّلوها واطبعوها واستخدموها مع طلابكم وطواقمكم. نرجو إبقاء سطر «ومضات ذكية» حيث يظهر."],
          ["الممنوع دون إذن خطي مسبق", "نسخ الموقع أو أي منصة أو جزء منهما، أو بناء نسخة عنهما بأي وسيلة، ومنها أدوات الذكاء الاصطناعي؛ إعادة نشر الأوامر الجاهزة أو الأدلة أو الفيديوهات؛ بيعها أو استخدامها تجاريًا؛ حذف الاسم أو الشعار، أو نسب العمل إلى جهة أخرى."],
          ["المسؤولية المهنية", "الأدوات تساعد على التفكير والتحضير ولا تحلّ محلّ المعلم. راجعوا كل ناتج قبل استخدامه، ولا تُدخلوا أسماء طلاب أو معلومات شخصية إلى أدوات الذكاء الاصطناعي."]],
      cH: "للإذن أو للاستفسار", cP: "تريدون استخدامًا غير مذكور هنا، أو رأيتم نسخة من العمل دون إذن؟ تواصلوا مع منى مصطفى.", wa: "واتساب", mail: "بريد إلكتروني" },
    he: { h: "תנאי שימוש", up: "עודכן לאחרונה: 30.12.2026",
      intro: "הכלים של «הבזקים חכמים» נבנו כדי לשרת מורים וצוותים. השתמשו בהם בחופשיות בעבודתכם, וכבדו את זכויותיה של מי שבנתה אותם.",
      s: [["מה מוגן", "הטקסטים באתר ובפלטפורמות, הפרומפטים המוכנים, העיצוב, המדריכים, הסרטונים, הקוד, והשם והלוגו של «הבזקים חכמים»: כולם פרי עבודתה של מונא מוסטפא, וכל הזכויות שמורות. הזכויות בחומרים שמקורם בגורמים אחרים נשארות של בעליהם."],
          ["מה מותר", "להשתמש בכלים בעבודתכם החינוכית, לשתף עם עמיתים את הקישור לאתר או לכל כלי, ולהציג את הכלים בישיבות צוות תוך ציון המקור."],
          ["מה שאתם מכינים בעזרת הכלים", "המבחנים, המשימות, התוכניות והדוחות שאתם מכינים הם שלכם: ערכו, הדפיסו והשתמשו בהם עם התלמידים והצוותים. נבקש להשאיר את שורת «הבזקים חכמים» במקום שבו היא מופיעה."],
          ["מה אסור ללא אישור מראש ובכתב", "להעתיק את האתר, פלטפורמה כלשהי או חלק מהם, או לבנות להם עותק בכל אמצעי, כולל כלי בינה מלאכותית; לפרסם מחדש את הפרומפטים, המדריכים או הסרטונים; למכור אותם או להשתמש בהם מסחרית; להסיר את השם או הלוגו, או לייחס את העבודה לגורם אחר."],
          ["אחריות מקצועית", "הכלים מסייעים בחשיבה ובהכנה ואינם מחליפים את המורה. בדקו כל תוצר לפני השימוש, ואל תזינו שמות תלמידים או מידע אישי לכלי בינה מלאכותית."]],
      cH: "לאישור או לשאלה", cP: "מעוניינים בשימוש שלא מופיע כאן, או ראיתם עותק של העבודה ללא אישור? פנו למונא מוסטפא.", wa: "וואטסאפ", mail: "דוא״ל" },
    en: { h: "Terms of use", up: "Last updated: 30 December 2026",
      intro: "The Smart Flashes tools were built to serve teachers and school teams. Use them freely in your work, and respect the rights of the person who built them.",
      s: [["What is protected", "The texts of the site and platforms, the ready-made prompts, the design, guides, videos and code, and the Smart Flashes name and logo are all the work of Muna Mustafa. All rights reserved. Materials that come from others remain the property of their owners."],
          ["What you may do", "Use the tools in your educational work, share the link to the site or to any tool with colleagues, and present the tools in staff meetings with credit."],
          ["What you make with the tools", "The exams, tasks, plans and reports you prepare are yours: edit them, print them and use them with your students and teams. Please keep the Smart Flashes line where it appears."],
          ["Not allowed without prior written permission", "Copying the site, any platform or any part of them, or building a copy by any means, including AI tools; republishing the prompts, guides or videos; selling them or using them commercially; removing the name or logo, or presenting the work as someone else's."],
          ["Professional responsibility", "The tools support thinking and preparation and do not replace the teacher. Review every result before using it, and never enter student names or personal details into AI tools."]],
      cH: "Permissions and questions", cP: "Need a use that is not listed here, or seen a copy of this work without permission? Contact Muna Mustafa.", wa: "WhatsApp", mail: "Email" }
  };
  function renderTerms() {
    var R = TERMS[lang];
    app.innerHTML = '<div class="wrap" style="max-width:820px;padding-top:34px"><h1 style="margin:0 0 4px">' + esc(R.h) + '</h1><p style="margin:0 0 14px;color:var(--muted);font-size:14px">' + esc(R.up) + "</p><p>" + esc(R.intro) + "</p>" +
      R.s.map(function (x) { return '<h2 style="font-size:20px;margin:26px 0 6px">' + esc(x[0]) + '</h2><p style="margin:0">' + esc(x[1]) + "</p>"; }).join("") +
      '<section class="contact"><h2>' + esc(R.cH) + "</h2><p>" + esc(R.cP) + '</p><div class="row"><a class="btn gold"' + ext(CONTACT.wa) + ">💬 " + esc(R.wa) + '</a><a class="btn line" href="' + CONTACT.mail + '">✉️ ' + esc(R.mail) + "</a></div></section></div>";
  }

  function renderNotFound() {
    app.innerHTML = '<div class="wrap" style="text-align:center;padding:80px 20px"><h1>' + t("notFound") + '</h1><a class="btn dark" href="' + url("") + '">' + t("back") + "</a></div>";
  }

  // ---------- التوجيه ----------
  function route() {
    var r = current(), m = r.match(/^tool\/([\w-]+)\/$/), tl = m ? tool(m[1]) : null, name = "", desc = t("heroSub");
    document.querySelectorAll(".nav a").forEach(function (a) { a.classList.toggle("on", a.getAttribute("data-r") === (r === "about/" ? r : "")); });
    if (m) { renderTool(m[1]); if (tl) { name = L(tl.name); desc = L(tl.short); } else name = t("notFound"); }
    else if (r === "qr/") { renderQR(); name = t("qrPageH"); desc = t("qrPageP"); }
    else if (r === "terms/") { renderTerms(); name = t("termsLink"); desc = TERMS[lang].intro; }
    else if (r === "about/") { renderAbout(); name = ABOUT[lang].kicker + ": " + ABOUT[lang].name; desc = ABOUT[lang].role; }
    else if (r === "") {
      var hc = (location.hash.match(/^#cat-(\w+)$/) || [])[1];
      if (hc && cat(hc)) catFilter = hc;
      renderHome();
      if (catFilter !== "all" || location.hash === "#tools") { var el = document.getElementById("tools"); if (el) el.scrollIntoView(); }
    } else { renderNotFound(); name = t("notFound"); }
    if (location.hash.indexOf("#/") === 0 && r) window.scrollTo(0, 0);
    document.title = name ? name + " | " + t("brand") : t("brand") + " | " + t("homeTitle");
    window.SF_PAGE = { title: document.title, desc: desc, name: name, cat: tl ? L(cat(tl.cat).name) : "" }; // يستعملها build/build.js
  }

  // ---------- أدوات جديدة من جدول Google Sheets ----------
  function loadSheet() {
    if (!window.fetch) return;
    fetch(SHEET_URL).then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (raw) {
      var json = JSON.parse(raw.substring(raw.indexOf("{"), raw.lastIndexOf("}") + 1));
      var known = {};
      TOOLS.forEach(function (x) { known[norm(x.url)] = 1; });
      known[norm("https://munakanaanih-sys.github.io/about_me/")] = 1;
      (window.HIDDEN_URLS || []).forEach(function (u) { known[norm(u)] = 1; });
      var rows = json.table.rows.slice(1);
      rows.forEach(function (row, i) {
        var g = function (k) { var c = row.c && row.c[k]; return c && c.v != null ? String(c.v).trim() : ""; };
        var url = g(6);
        if (!g(0) || !url || known[norm(url)]) return;
        known[norm(url)] = 1;
        extraTools.push({ id: "x" + i, extra: true, cat: "other", icon: "✨", url: url,
          name: { ar: g(0), he: g(1) || g(0), en: g(2) || g(0) }, short: { ar: g(3), he: g(4) || g(3), en: g(5) || g(3) } });
      });
      if (extraTools.length && /^(about\/)?$/.test(current())) route();
    }).catch(function () { /* الموقع يعمل بدون الجدول */ });
  }

  // ---------- تشغيل ----------
  document.querySelectorAll(".lang button").forEach(function (b) { b.addEventListener("click", function () {
    var l = b.getAttribute("data-lang");
    try { localStorage.setItem("sf-lang", l); } catch (e) {}
    location.href = new URL(url(current(), l), document.baseURI).href;
  }); });
  window.addEventListener("hashchange", route);
  var qp = (location.search.match(/[?&]lang=(ar|he|en)/) || [])[1];
  var saved = null; try { saved = localStorage.getItem("sf-lang"); } catch (e) {}
  setLang(pathLang || qp || saved || "ar", true);
  route();
  document.documentElement.classList.remove("wait");
  loadSheet();
})();
