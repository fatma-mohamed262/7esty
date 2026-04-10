

document.addEventListener("DOMContentLoaded", () => {
    const languageButtons = document.querySelectorAll("#dropdown a[data-lang]");
    const texts = document.querySelectorAll("[data-key]");
    const langButton = document.getElementById("dropdownDefaultButton");

    function setLanguage(lang) {
        // ترجمة كل النصوص
        texts.forEach(el => {
            const key = el.getAttribute("data-key");
            if (translations[lang] && translations[lang][key]) {
                el.textContent = translations[lang][key];
            }
        });

        // تحديث زر اللغة
        if (lang === "ar") langButton.textContent = "ع";
        else if (lang === "en") langButton.textContent = "EN";
        else if (lang === "fr") langButton.textContent = "FR";

        // تغيير اتجاه الصفحة
        if (lang === "ar") document.documentElement.setAttribute("dir", "rtl");
        else document.documentElement.setAttribute("dir", "ltr");

        // حفظ اللغة
        localStorage.setItem("selectedLang", lang);
    }

    // حدث الضغط على كل زر لغة
    languageButtons.forEach(btn => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            const lang = btn.getAttribute("data-lang");
            setLanguage(lang);
        });
    });

    // تفعيل اللغة المخزنة مسبقًا أو الافتراضية عربي
    const savedLang = localStorage.getItem("selectedLang") || "ar";
    setLanguage(savedLang);
});


// translations.js
const translations = {
    "ar": {
        // Navbar
       platform_text: "المنصة معتمدة من:",
            platform_name: "المركز الوطني للتعليم الإلكتروني",
            videos_button: "فيديوهات تعليمية",
            gift_cards_button: "بطاقات هدايا",
            subscribe_button: "اشترك معنا",
            login_button: "دخول",
            Registration_button: "التسجيل",

        // Section 1
        "section1_subtitle": "المنصة الأولى لتوفير معلمين ومعلمات",
        "section1_title": "التدريس الخاص عن بعد",
        "section1_text": "تم تصميم منصة حصتك بشكل مبتكر لتوفير خيارات متعددة للحصول على نخبة من المعلمين والمعلمات لتقديم الدروس الخاصة عن بعد لتحقيق التفوق العلمي للطلاب والطالبات.",
        section2_title: "اختر الباقة المناسبة",

        // Packages Section - Grades
        "grade_primary": "الابتدائي",
        "grade_middle": "المتوسط",
        "grade_secondary": "الثانوي",
        "grade_international": "دولي (International)",
        "grade_university": "الجامعة",
        "grade_qiyas": "قياس",
        "grade_skills": "تطوير مهارات",
        "grade_various": "باقة متنوعة ✨",

        // Packages Section - Courses Tabs
        "course_kids": "تأسيس الأطفال",
        "course_quran": "القرآن الكريم",
        "course_math": "الرياضيات",
        "course_science": "العلوم",
        "course_arabic": "اللغة العربية",
        "course_english": "اللغة الإنجليزية",
        "course_social": "الاجتماعيات",

        // Packages Section - Math
        "package_math_title": "باقة الرياضيات",
        "package_math_teacher": "معلم أو معلمة لمادة الرياضيات لجميع صفوف المرحلة الابتدائية :",
        "package_math_duration": "🔹 مدة الحصة 60 دقيقة",
        "package_math_follow": "🔹 متابعة الدروس",
        "package_math_homework": "🔹 مساعدة في حل الواجبات",
        "package_math_tests": "🔹 التدريب على الاختبارات",
        "package_math_8": "8 حصص ( سعر الحصة 56 ريال )",
        "package_math_2": "2 حصص ( سعر الحصة 64 ريال )",
        "package_math_urgent": "حصة <span class='text-red-300'>مستعجلة</span> اليوم ( سعر الحصة 76 ريال )",
        "package_math_urgent_span": "مستعجلة",
        "package_math_details": "عرض التفاصيل",

        // Packages Section - Quran
        "package_quran_title": "باقة القرآن الكريم",
        "package_quran_teacher": "معلم أو معلمة لمادة القرآن الكريم لتصحيح التلاوة ومتابعة الحفظ والتجويد :",
        "package_quran_duration": "🔹 مدة الحصة 60 دقيقة",
        "package_quran_pronunciation": "🔹 تعليم النطق الصحيح",
        "package_quran_review": "🔹 مراجعة دورية للحفظ",
        "package_quran_8": "8 حصص ( سعر الحصة 56 ريال )",
        "package_quran_2": "2 حصص ( سعر الحصة 64 ريال )",
        "package_quran_urgent": "حصة <span class='text-red-300'>مستعجلة</span> اليوم ( سعر الحصة 76 ريال )",
        "package_quran_urgent_span": "مستعجلة",
        "package_quran_details": "عرض التفاصيل",

        // Packages Section - Kids
        "package_kids_title": "باقة تأسيس الأطفال",
        "package_kids_teacher": "معلم أو معلمة لتأسيس الأطفال في كتابة وقراءة الحروف والأرقام :",
        "package_kids_duration": "🔹 مدة الحصة 60 دقيقة",
        "package_kids_future": "🔹 شرح الدروس المستقبلية",
        "package_kids_pronunciation": "🔹 تعليم النطق الصحيح",
        "package_kids_8": "8 حصص ( سعر الحصة 56 ريال )",
        "package_kids_2": "2 حصص ( سعر الحصة 64 ريال )",
        "package_kids_urgent": "حصة <span class='text-red-300'>مستعجلة</span> اليوم ( سعر الحصة 76 ريال )",
        "package_kids_urgent_span": "مستعجلة",
        "package_kids_details": "عرض التفاصيل",
         "smart_devices": "📱 أجهزة ذكية",
        "computer": "💻 كمبيوتر",
        "ipad": "📱 آيباد",
         "why_hastak": "لماذا منصة",
    "hastak_span": "حصتك",
    "best_text": "الأفضل",
    "price_title": "السعر",
    "price_text": "باقات بأسعار مناسبة للجميع",
    "supervision_title": "إشراف",
    "supervision_text": "فريق إشرافي وأكاديمي لتقييم مستوى تقديم الخدمات ومعالجة ملاحظات الطلاب والطالبات",
    "time_title": "الوقت",
    "time_text": "مرونة في اختيار وقت الحصص وتغيير المعلم الخاص وبشكل فوري",
    "teaching_title": "التدريس",
    "teaching_text": "شرح الدروس والتسميع والمساعدة في حل الواجبات وإعداد البحوث والمطويات والتدريب على الاختبارات",
    "quality_title": "الجودة",
    "quality_text": "معلمين ومعلمات حاصلين على الشهادات العلمية التي تمكنهم من تقديم الدروس الخصوصية",
     "customer_reviews_title": "تقييم العملاء",
        "review1_text": "ومع نهاية الترم الثاني شكراً لكم فعلاً ارتحت كثير وبنتي تفوقت كثير بالدرجات وزاد حماسها للمذاكرة والمعلمات مره متعاونات وما ينهون الحصة إلا ومتأكدين من فهمها للدرس ويعطون فوق الوقت لاحظت انهم جداً جداً مهتمين بالتعليم.",
       " review1_name": "والدة طفلين",
        "review2_text": "تجربتي مع منصة معلمي رائعة جداً بدأت قبل الاختبارات النصف الأول بأسبوع، أخذت 4 حصص مكثفة وقدرت أجيب درجة عالية النصف الثاني أشتركت من البداية والحمد لله درجاتي كاملة والمعلمة مرة شاطرة وتوصل المعلومة بطريقة مبسطة مرة.",
        "review2_name": "طالبة أول ثانوي",
        "review3_text": "ماشاء الله منصة معلمي أكثر من رائعة 😍 المعلمات جداً رائعات في شرحهم 👌 ماقد طلعت من الحصة إلا وأنا فاهمه 👩‍🏫 الدرس ماشاء الله .",
       "review3_name": "لمى",
        registration_title: "خطوات التسجيل في الموقع",
        step1_title: "التسجيل في الموقع",
        step2_title: "اختيار الباقة والمعلم",
        step3_title: "السداد وبدء الدروس",
         experience_title: "التجربة",
        experience_text: "يقدم تجربة تعليمية فريدة وفردية",
        habits_title: "العادات",
        habits_text: "يزيد من عادات الدراسة الجيدة",
        performance_title: "الأداء",
        performance_text: "يحسن الأداء الأكاديمي والنمو الشخصي",
        thinking_title: "التفكير",
        thinking_text: "يشجع على مستوى أعلى من التفكير",
        learning_title: "التعلم",
        learning_text: "يساعد على أن تصبح متعلماً مستقلاً",
        school_title: "المدرسة",
        school_text: "يدعم التعلم داخل الفصل",
        investment_title: "الاستثمار في تعليم الأبناء",
        investment_text: "أفضل استثمار هو ما تضعه في عقول أبنائك اليوم ليحصدوا ثماره غداً",
         footer_description: "المنصة العربية الأولى التي توفر أفضل المعلمين والمعلمات لتقديم الدروس الخاصة للطلاب والطالبات في منطقة الخليج العربي بأسعار منافسة، ومرونة عالية تتيح إمكانية تغيير المعلمين واختيار الأوقات المناسبة للحصول على الدروس الخاصة بما يحقق التفوق العلمي للطلاب والطالبات في مسيرتهم التعليمية.",
        contact_us_title: "تواصل معنا",
        about_title: "عن حصتك",
        Quick_links:"روابط سريعه",
        home_link: "الصفحة الرئيسية",
        student_registration_link: "التسجيل للطلاب والطالبات",
        teacher_registration_link: "التسجيل للمعلمين والمعلمات",
        marketer_registration_link: "التسجيل كمسوق",
        subscriptions_link: "الاشتراكات",
        courses_guide_link: "دليل تعريف المقررات",
        more_title: "المزيد",
        about_platform_link: "حول المنصة",
        contact_link: "تواصل معنا",
        faq_link: "الأسئلة الشائعة",
        how_it_works_link: "كيف تعمل المنصة",
        terms_link: "شروط وأحكام",
        privacy_link: "سياسة الخصوصية",
        tabby: "tabby",
        tamara: "tamara",
        mada: "مدى mada",
        
         course_sections_guide_title: "دليل تعريف الأقسام الأساسية للمقررات الإلكترونية",

        course_section_1: "القسم الأول من المقرر الإلكتروني يحتوي على الفهرس والأدوات.",
        course_section_2: "القسم الثاني من المقرر يحتوي على محاور المادة.",
        course_section_3: "القسم الثالث من المقرر الإلكتروني يحتوي على المادة التدريبية.",
        course_section_4: "القسم الرابع يحتوي على الأمثلة التدريبية و التدريبات العملية.",
        course_section_5: "القسم الخامس يحتوي على نموذج تقييم المشروع وآلية تقسيم الدرجات.",
        course_section_6: "القسم السادس دليل التقنيات المتوفرة",
         footer_description: "المنصة العربية الأولى التي توفر أفضل المعلمين والمعلمات لتقديم الدروس الخاصة للطلاب والطالبات في منطقة الخليج العربي بأسعار منافسة، ومرونة عالية تتيح إمكانية تغيير المعلمين واختيار الأوقات المناسبة للحصول على الدروس الخاصة بما يحقق التفوق العلمي للطلاب والطالبات في مسيرتهم التعليمية.",
        footer_read_more: "الإطلاع على المزيد",
        Quick_links: "روابط سريعه",
        contact_info: "بيانات التواصل",
        follow_us_text: "يمكنك متابعة أخبار منصة معلمي من خلال حسابات التواصل الاجتماعي للمنصة والتواصل من خلال البريد الإلكتروني:",
        whatsapp_text: "واتس أب :",
        email_text: "البريد الإلكتروني :",
        about_platform_text11: "إنطلقت فكرة المنصة من التحديات التي واجهت أولياء الأمور والطلاب والطالبات أثناء جائحة كورونا وذلك للحصول على مدرس أو مدرسة خصوصية مناسبة ومؤهلة لتقديم الدروس الخصوصية، لقد قمنا بتحويل هذه الفكرة إلى مشروع حقيقي عبارة عن شركة سعودية ومنصة إلكترونية لتوفير المعلمين والمعلمات من ذوي الخبرة والشهادات التخصصية وذلك لتقديم الدروس عن بعد وبأسعار مناسبة لجميع فئات المجتمع، كما تم إضافة العديد من الخصائص التي تساعد الطلاب والطالبات على الحصول على الخدمة بشكل كامل ومثالي، منها الوصول السريع للمعلم أو المعلمة المناسبة، وكذلك حجز الحصص لكامل الباقة من خلال خطوة واحدة",
        "our_message_title": "رسالتنا",
            "our_message_text": "يعمل فريق المنصة على توفير أفضل المعلمين والمعلمات لتحقيق التفوق العلمي للطلاب والطالبات",
             "our_vision_title": "رؤيتنا",
    "our_vision_text": "أن نكون المنصة العربية الأولى الأكثر موثوقية في تقديم الدروس الخصوصية عن بعد",
     "join_us_title": "إنضم إلينا في منصة معلمي",
    "join_us_text": "لديك الشهادات المهنية والخبرة في تقديم الدروس الخصوصية بإحتراف، بادر بالتسجيل وابدأ رحلتك مع منصة معلمي",
    "join_us_button": "ابدأ من هنا",
     "gift_packages_title": "شراء باقات الهدايا",
     
  "gift_description": "يمكنك من خلال هذه الخدمة إهداء من تحب من الأصدقاء والأهل باقات تعليمية لدى منصة معلمي",
  "package_type": "نوع الباقة",
  "specific_package": "باقة محددة",
  "varied_package": "باقة متنوعة",
  "recipient_name": "اسم الذي تود إهدائه",
  "recipient_name_placeholder": "اسم الذي تود إهدائه",
  "recipient_phone": "هاتف الذي تود إهدائه",
  "recipient_phone_placeholder": "هاتف الذي تود إهدائه",
  "phone_code": "+20 🇪🇬",
  "education_level": "المرحلة الدراسية",
  "education_level_placeholder": "اختر المرحلة الدراسية",
  "primary": "الابتدائي",
  "middle": "المتوسط",
  "secondary": "الثانوي",
  "subject": "المادة",
  "choose_subject": "اختر المادة",
  "math": "رياضيات",
  "english": "لغة إنجليزية",
  "lesson_count": "عدد الحصص",
  "2_lessons": "2 حصص ( سعر الحصة 64 ريال)",
  "8_lessons": "8 حصص ( سعر الحصة 56 ريال)",
  "back_home": "عودة",
  "preview_gift": "معاينة الهدية",
  "add_to_cart": "أضف للسلة",
  
  "write_your_message": "اكتب رسالتك",
  "name_placeholder": "الاسم",
  "phone_placeholder": "رقم الهاتف",
  "email_placeholder": "البريد الالكتروني",
  "message_placeholder": "اكتب رسالتك",
  "not_robot": "أنا لست برنامج روبوت",
  "recaptcha_notice": "سيتم تغيير بنود خدمة reCAPTCHA.",
  "recaptcha_action": "يجب اتخاذ الإجراء",
  "recaptcha": "reCAPTCHA",
  "privacy": "الخصوصية",
  "terms": "البنود",
  "send_message": "ارسال الرسالة",
  "address": "العنوان",
  "address_value": "المملكة العربية السعودية - الرياض",
  "email": "بريد إلكتروني",
  "email_value": "info@moalimy.com",
  "whatsapp": "واتس اب",
  "whatsapp_value": "+966503565836",
  "other_departments": "الإدارات الأخرى",
   "ceo_title": "الرئيس التنفيذي",
  "ceo_responsibilities": "الاشراف العام على سير عمل المنصة والعمل على تحقيق الأهداف الاستراتيجية.",
  "academic_supervision_title": "إدارة الإشراف الأكاديمي",
  "academic_supervision_responsibilities": "الإشراف على المعلمين والمعلمات وإجراء المقابلات الشخصية وتحديد المهارات والباقات المناسبة لكل معلم ومعلمة.\nالإشراف على عملية تحديد الباقات والمنتجات.\nدراسة المقترحات.",
 "roles_responsibilities": "الأدوار والمسؤوليات:",
  "administrative_unit": "الوحدة الإدارية",
  "responsibilities": "المسؤوليات",
  "number": "العدد",
  "contact_method": "وسيلة التواصل",
  "coordination_title": "إدارة التنسيق",
  "coordination_responsibilities": "تنسيق وجدولة المقابلات الشخصية للمعلمين والمعلمات.",
   "operations_title": "إدارة العمليات",
  "operations_responsibilities": "تدقيق الوثائق والتأكد من صحتها، ومتابعة المعلمين والمعلمات الذين لم يستكملوا رفع المستندات، وإدخال النتائج.\nمتابعة الحصص وتدريب المعلمين وتقديم الدعم لهم.\nمعالجة طلبات الترشيح للمعلمين والمعلمات.",
   "quality_title": "إدارة الجودة",
  "quality_responsibilities": "مراجعة تقارير الحصص وآداء المعلمين وتقييمهم المرسل من الطلاب والطالبات.",
"it_support_title": "إدارة تقنية المعلومات والدعم الفني",
  "it_support_responsibilities": "الإشراف على عملية تطوير وتشغيل المنصة الإلكترونية والتطبيقات.",

 "customer_service_title": "إدارة خدمات العملاء",
  "customer_service_responsibilities": "استقبال الاستفسارات والمقترحات والشكاوي من خلال جميع قنوات التواصل المعتمدة في المنصة ومعالجتها، وأيضاً استقبال طلبات الاسترجاع ومتابعتها.",





    
    

          
    
    
        
       
    
    

    },

    "en": {
        // Navbar
        platform_text: "Platform accredited by:",
            platform_name: "National Center for E-Learning",
            videos_button: "Educational Videos",
            gift_cards_button: "Gift Cards",
            subscribe_button: "Subscribe",
            login_button: "Login",
            Registration_button:"Registration",

        // Section 1
        "section1_subtitle": "The first platform to provide teachers",
        "section1_title": "Private online tutoring",
        "section1_text": "Hesatak platform is innovatively designed to provide multiple options to get elite teachers for private online tutoring to help students achieve academic excellence.",
         section2_title:"Choose the suitable plan",


        // Packages Section - Grades
        "grade_primary": "Primary",
        "grade_middle": "Middle",
        "grade_secondary": "Secondary",
        "grade_international": "International",
        "grade_university": "University",
        "grade_qiyas": "Qiyas",
        "grade_skills": "Skills Development",
        "grade_various": "Various Package ✨",

        // Packages Section - Courses Tabs
        "course_kids": "Kids Foundation",
        "course_quran": "Quran",
        "course_math": "Math",
        "course_science": "Science",
        "course_arabic": "Arabic Language",
        "course_english": "English Language",
        "course_social": "Social Studies",

        // Packages Section - Math
        "package_math_title": "Math Package",
        "package_math_teacher": "Teacher for Math for all primary grades:",
        "package_math_duration": "🔹 Duration: 60 minutes",
        "package_math_follow": "🔹 Lesson follow-up",
        "package_math_homework": "🔹 Homework help",
        "package_math_tests": "🔹 Test practice",
        "package_math_8": "8 lessons (Price per lesson: 56 SAR)",
        "package_math_2": "2 lessons (Price per lesson: 64 SAR)",
        "package_math_urgent": "Urgent lesson today (Price per lesson: 76 SAR)",
        "package_math_urgent_span": "Urgent",
        "package_math_details": "View details",

        // Packages Section - Quran
        "package_quran_title": "Quran Package",
        "package_quran_teacher": "Teacher for Quran to correct recitation, memorization, and Tajweed:",
        "package_quran_duration": "🔹 Duration: 60 minutes",
        "package_quran_pronunciation": "🔹 Proper pronunciation",
        "package_quran_review": "🔹 Periodic review",
        "package_quran_8": "8 lessons (Price per lesson: 56 SAR)",
        "package_quran_2": "2 lessons (Price per lesson: 64 SAR)",
        "package_quran_urgent": "Urgent lesson today (Price per lesson: 76 SAR)",
        "package_quran_urgent_span": "Urgent",
        "package_quran_details": "View details",

        // Packages Section - Kids
        "package_kids_title": "Kids Foundation Package",
        "package_kids_teacher": "Teacher for foundation in reading and writing for kids:",
        "package_kids_duration": "🔹 Duration: 60 minutes",
        "package_kids_future": "🔹 Explaining future lessons",
        "package_kids_pronunciation": "🔹 Correct pronunciation",
        "package_kids_8": "8 lessons (Price per lesson: 56 SAR)",
        "package_kids_2": "2 lessons (Price per lesson: 64 SAR)",
        "package_kids_urgent": "Urgent lesson today (Price per lesson: 76 SAR)",
        "package_kids_urgent_span": "Urgent",
        "package_kids_details": "View details",
         "smart_devices": "📱 Smart Devices",
        "computer": "💻 Computer",
        "ipad": "📱 iPad",
        "why_hastak": "Why",
    "hastak_span": "Hastak",
    "best_text": "is the best",
    "price_title": "Price",
    "price_text": "Affordable packages for everyone",
    "supervision_title": "Supervision",
    "supervision_text": "Supervisory and academic team to evaluate service delivery and address students' feedback",
    "time_title": "Time",
    "time_text": "Flexible scheduling of lessons and changing private teachers instantly",
    "teaching_title": "Teaching",
    "teaching_text": "Lesson explanations, assignments help, research and brochure preparation, and test training",
    "quality_title": "Quality",
    "quality_text": "Teachers holding scientific certificates enabling them to provide private lessons",
     customer_reviews_title: "Customer Reviews",
        review1_text: "At the end of the second term, thank you so much! I felt very relieved, and my daughter excelled in her grades and became more motivated to study. The teachers are very cooperative and ensure she understands the lesson, giving extra time if needed. They are truly dedicated to education.",
        review1_name: "Mother of two children",
        review2_text: "My experience with Maalimi platform was amazing. I started a week before the midterm exams, took 4 intensive lessons and achieved high scores. In the second half, I subscribed from the beginning and thankfully got full grades. The teacher is very skilled and delivers the information clearly.",
        review2_name: "First-year high school student",
        review3_text: "MashaAllah, Maalimi platform is beyond amazing 😍 The female teachers are excellent in explaining 👌 I never left a lesson without understanding 👩‍🏫. Truly wonderful.",
        review3_name: "Lama",
         registration_title: "Website Registration Steps",
        step1_title: "Sign Up on the Website",
        step2_title: "Choose Package and Teacher",
        step3_title: "Payment and Start Lessons",
         experience_title: "Experience",
        experience_text: "Provides a unique and personalized learning experience",
        habits_title: "Habits",
        habits_text: "Enhances good study habits",
        performance_title: "Performance",
        performance_text: "Improves academic performance and personal growth",
        thinking_title: "Thinking",
        thinking_text: "Encourages higher-level thinking",
        learning_title: "Learning",
        learning_text: "Helps to become an independent learner",
        school_title: "School",
        school_text: "Supports in-class learning",
        investment_title: "Investing in Children's Education",
        investment_text: "The best investment is what you put into your children's minds today for them to reap tomorrow",
        footer_description: "The first Arabic platform providing the best teachers to deliver private lessons for students in the Gulf region with competitive prices and high flexibility allowing teacher changes and scheduling suitable times to achieve academic excellence.",
        contact_us_title: "Contact Us",
        about_title: "About Hstak",
        Quick_links: "Quick Links",
        home_link: "Home",
        student_registration_link: "Student Registration",
        teacher_registration_link: "Teacher Registration",
        marketer_registration_link: "Marketer Registration",
        subscriptions_link: "Subscriptions",
        courses_guide_link: "Courses Guide",
        more_title: "More",
        about_platform_link: "About Platform",
        contact_link: "Contact Us",
        faq_link: "FAQ",
        how_it_works_link: "How It Works",
        terms_link: "Terms & Conditions",
        privacy_link: "Privacy Policy",
        tabby: "tabby",
        tamara: "tamara",
        mada: "mada",
        copyright: "Copyright © 2026 moalimy.com All Rights Reserved",
        course_sections_guide_title: "Guide to the Main Sections of Electronic Courses",

        course_section_1: "The first section of the electronic course contains the index and tools.",
        course_section_2: "The second section of the course contains the subject topics.",
        course_section_3: "The third section of the electronic course contains the training material.",
        course_section_4: "The fourth section contains training examples and practical exercises.",
        course_section_5: "The fifth section contains the project evaluation model and grading system.",
        course_section_6: "The sixth section is a guide to the available technologies.",
        footer_read_more: "Read More",
        contact_info: "Contact Information",
        follow_us_text: "You can follow Moalimy platform news through the platform's social media accounts and communicate via email:",
        whatsapp_text: "WhatsApp:",
        email_text: "Email:",
        copyright_text: "Copyright © 2022 moalimy.com All Rights Reserved",
         footer_read_more: "Read More",
         contact_info: "Contact Information",
        follow_us_text: "You can follow Moalimy updates through the platform's social media accounts and contact via email:",
       whatsapp_text: "WhatsApp:",
        email_text: "Email:",
        copyright_text: "Copyright © 2022 moalimy.com All Rights Reserved",
         footer_description: "The first Arabic platform that provides the best teachers to offer private lessons for students in the Gulf region at competitive prices, with high flexibility allowing you to change teachers and select suitable times to achieve academic excellence.",
        footer_read_more: "Read More",
         footer_description: "The first Arabic platform that provides the best teachers to offer private lessons for students in the Gulf region at competitive prices, with high flexibility allowing you to change teachers and select suitable times to achieve academic excellence.",
        footer_read_more: "Read More",
        Quick_links: "Quick Links",
       
        about_platform_text11: " The platform's concept stemmed from the challenges faced by parents and students during the COVID-19 pandemic in finding suitable and qualified private tutors. We transformed this idea into a real project: a Saudi company and an online platform providing experienced and certified teachers to deliver lessons remotely at affordable prices for all segments of society. We've also added several features to help students access the service fully and effectively, including quick access to the right teacher and the ability to book the entire course package in a single step.",
        "our_message_title": "Our Message",
    "our_message_text": "The platform team provides the best teachers to help students achieve academic excellence",

         "our_vision_title": "Our Vision",
    "our_vision_text": "To be the most trusted Arabic platform for delivering private online lessons",
     "join_us_title": "Join Us on Maalimi Platform",
    "join_us_text": "You have professional certificates and experience in providing private tutoring professionally. Register now and start your journey with Maalimi Platform",
    "join_us_button": "Start Here",
     "gift_packages_title": "Purchase Gift Packages",

     
  "gift_description": "Through this service, you can gift your friends and family educational packages at Ma3lmy platform",
  "package_type": "Package Type",
  "specific_package": "Specific Package",
  "varied_package": "Varied Package",
  "recipient_name": "Recipient Name",
  "recipient_name_placeholder": "Recipient Name",
  "recipient_phone": "Recipient Phone",
  "recipient_phone_placeholder": "Recipient Phone",
  "phone_code": "+20 🇪🇬",
  "education_level": "Education Level",
  "education_level_placeholder": "Choose Education Level",
  "primary": "Primary",
  "middle": "Middle",
  "secondary": "Secondary",
  "subject": "Subject",
  "choose_subject": "Choose Subject",
  "math": "Math",
  "english": "English",
  "lesson_count": "Number of Lessons",
  "2_lessons": "2 Lessons (Price per lesson 64 SAR)",
  "8_lessons": "8 Lessons (Price per lesson 56 SAR)",
  "back_home": "Back Home",
  "preview_gift": "Preview Gift",
  "add_to_cart": "Add to Cart",
  
  "write_your_message": "Write Your Message",
  "name_placeholder": "Name",
  "phone_placeholder": "Phone Number",
  "email_placeholder": "Email",
  "message_placeholder": "Write Your Message",
  "not_robot": "I am not a robot",
  "recaptcha_notice": "The reCAPTCHA service terms will change.",
  "recaptcha_action": "Action Required",
  "recaptcha": "reCAPTCHA",
  "privacy": "Privacy",
  "terms": "Terms",
  "send_message": "Send Message",
  "address": "Address",
  "address_value": "Saudi Arabia - Riyadh",
  "email": "Email",
  "email_value": "info@moalimy.com",
  "whatsapp": "WhatsApp",
  "whatsapp_value": "+966503565836",
  "other_departments": "Other Departments",
   "ceo_title": "Chief Executive Officer",
  "ceo_responsibilities": "Overall supervision of the platform's operations and working to achieve strategic objectives.",
  "academic_supervision_title": "Academic Supervision Department",
  "academic_supervision_responsibilities": "Supervising teachers, conducting interviews, and identifying the skills and suitable packages for each teacher.\nSupervising the process of package and product selection.\nReviewing proposals.",
 "roles_responsibilities": "Roles and Responsibilities:",
  "administrative_unit": "Administrative Unit",
  "responsibilities": "Responsibilities",
  "number": "Number",
  "contact_method": "Contact Method",
   "coordination_title": "Coordination Department",
  "coordination_responsibilities": "Coordinating and scheduling personal interviews for teachers.",
  "operations_title": "Operations Department",
  "operations_responsibilities": "Auditing documents and ensuring their accuracy, following up with teachers who have not completed uploading documents, and entering results.\nMonitoring lessons, training teachers, and providing support.\nProcessing teacher nomination requests.",
  "quality_title": "Quality Department",
  "quality_responsibilities": "Reviewing lesson reports and teacher performance and evaluating them based on feedback from students.",

 "it_support_title": "IT and Technical Support Department",
  "it_support_responsibilities": "Supervising the development and operation of the platform and applications.",
 "customer_service_title": "Customer Service Department",
  "customer_service_responsibilities": "Receiving inquiries, suggestions, and complaints through all approved communication channels on the platform and handling them, as well as receiving and following up on refund requests.",







    

    
    
    

    },

    "fr": {
        // Navbar
         platform_text: "Plateforme accréditée par :",
            platform_name: "Centre National pour l'Éducation en Ligne",
            videos_button: "Vidéos éducatives",
            gift_cards_button: "Cartes cadeaux",
            subscribe_button: "S'abonner",
            login_button: "Connexion",
            Registration_button:"Inscription",

        // Section 1
        "section1_subtitle": "La première plateforme pour fournir des enseignants",
        "section1_title": "Cours privés en ligne",
        "section1_text": "La plateforme Hesatak est conçue de manière innovante pour offrir plusieurs options pour obtenir des enseignants d'élite pour des cours privés en ligne afin d'aider les étudiants à réussir académiquement.",
        section2_title: "Choisissez le plan adapté",

        // Packages Section - Grades
        "grade_primary": "Primaire",
        "grade_middle": "Collège",
        "grade_secondary": "Secondaire",
        "grade_international": "International",
        "grade_university": "Université",
        "grade_qiyas": "Qiyas",
        "grade_skills": "Développement des compétences",
        "grade_various": "Forfait varié ✨",

        // Packages Section - Courses Tabs
        "course_kids": "Fondation des enfants",
        "course_quran": "Coran",
        "course_math": "Mathématiques",
        "course_science": "Sciences",
        "course_arabic": "Langue arabe",
        "course_english": "Langue anglaise",
        "course_social": "Études sociales",

        // Packages Section - Math
        "package_math_title": "Forfait Mathématiques",
        "package_math_teacher": "Enseignant de mathématiques pour toutes les classes primaires :",
        "package_math_duration": "🔹 Durée : 60 minutes",
        "package_math_follow": "🔹 Suivi des leçons",
        "package_math_homework": "🔹 Aide aux devoirs",
        "package_math_tests": "🔹 Pratique des tests",
        "package_math_8": "8 cours (Prix par cours : 56 SAR)",
        "package_math_2": "2 cours (Prix par cours : 64 SAR)",
        "package_math_urgent": "Cours urgent aujourd'hui (Prix par cours : 76 SAR)",
        "package_math_urgent_span": "Urgent",
        "package_math_details": "Voir les détails",

        // Packages Section - Quran
        "package_quran_title": "Forfait Coran",
        "package_quran_teacher": "Enseignant du Coran pour corriger la récitation, la mémorisation et le Tajweed :",
        "package_quran_duration": "🔹 Durée : 60 minutes",
        "package_quran_pronunciation": "🔹 Prononciation correcte",
        "package_quran_review": "🔹 Révision périodique",
        "package_quran_8": "8 cours (Prix par cours : 56 SAR)",
        "package_quran_2": "2 cours (Prix par cours : 64 SAR)",
        "package_quran_urgent": "Cours urgent aujourd'hui (Prix par cours : 76 SAR)",
        "package_quran_urgent_span": "Urgent",
        "package_quran_details": "Voir les détails",

        // Packages Section - Kids
        "package_kids_title": "Forfait Fondation des enfants",
        "package_kids_teacher": "Enseignant pour la fondation en lecture et écriture pour enfants :",
        "package_kids_duration": "🔹 Durée : 60 minutes",
        "package_kids_future": "🔹 Explication des leçons futures",
        "package_kids_pronunciation": "🔹 Prononciation correcte",
        "package_kids_8": "8 cours (Prix par cours : 56 SAR)",
        "package_kids_2": "2 cours (Prix par cours : 64 SAR)",
        "package_kids_urgent": "Cours urgent aujourd'hui (Prix par cours : 76 SAR)",
        "package_kids_urgent_span": "Urgent",
        "package_kids_details": "Voir les détails",
         "smart_devices": "📱 Appareils intelligents",
        "computer": "💻 Ordinateur",
        "ipad": "📱 iPad",
         "why_hastak": "Pourquoi",
    "hastak_span": "Hastak",
    "best_text": "est le meilleur",
    "price_title": "Prix",
    "price_text": "Forfaits abordables pour tous",
    "supervision_title": "Supervision",
    "supervision_text": "Équipe de supervision et académique pour évaluer le service et traiter les commentaires des étudiants",
    "time_title": "Temps",
    "time_text": "Flexibilité dans le choix des horaires et changement instantané de l'enseignant privé",
    "teaching_title": "Enseignement",
    "teaching_text": "Explication des cours, aide aux devoirs, préparation de recherches et brochures, entraînement aux tests",
    "quality_title": "Qualité",
    "quality_text": "Enseignants titulaires de diplômes scientifiques capables de donner des cours particuliers",
     customer_reviews_title: "Avis des clients",
        review1_text: "À la fin du deuxième trimestre, merci beaucoup ! Je me suis vraiment sentie soulagée, et ma fille a excellé dans ses notes et est devenue plus motivée à étudier. Les enseignants sont très coopératifs et s'assurent qu'elle comprend la leçon, donnant du temps supplémentaire si nécessaire. Ils sont vraiment dédiés à l'éducation.",
        review1_name: "Mère de deux enfants",
        review2_text: "Mon expérience avec la plateforme Maalimi était incroyable. J'ai commencé une semaine avant les examens de mi-parcours, j'ai suivi 4 cours intensifs et obtenu de très bonnes notes. Au second semestre, je me suis abonnée dès le début et heureusement, j'ai eu toutes les notes complètes. L'enseignante est très compétente et transmet l'information clairement.",
        review2_name: "Étudiante en première année du lycée",
        review3_text: "MashaAllah, la plateforme Maalimi est au-delà de merveilleuse 😍 Les enseignantes sont excellentes pour expliquer 👌 Je n'ai jamais quitté un cours sans comprendre 👩‍🏫. Vraiment formidable.",
        review3_name: "Lama",
         registration_title: "Étapes d'inscription sur le site",
        step1_title: "Inscription sur le site",
        step2_title: "Choisir le forfait et l'enseignant",
        step3_title: "Paiement et début des cours",
        experience_title: "Expérience",
        experience_text: "Offre une expérience d'apprentissage unique et personnalisée",
        habits_title: "Habitudes",
        habits_text: "Améliore les bonnes habitudes d'étude",
        performance_title: "Performance",
        performance_text: "Améliore les performances académiques et le développement personnel",
        thinking_title: "Réflexion",
        thinking_text: "Encourage la pensée de niveau supérieur",
        learning_title: "Apprentissage",
        learning_text: "Aide à devenir un apprenant autonome",
        school_title: "École",
        school_text: "Soutient l'apprentissage en classe",
        investment_title: "Investir dans l'éducation des enfants",
        investment_text: "Le meilleur investissement est ce que vous mettez dans l'esprit de vos enfants aujourd'hui pour qu'ils en récoltent demain",
        footer_description: "La première plateforme arabe fournissant les meilleurs enseignants pour donner des cours privés aux étudiants dans la région du Golfe à des prix compétitifs et avec une grande flexibilité permettant de changer d'enseignant et de choisir des horaires adaptés pour atteindre l'excellence académique.",
        contact_us_title: "Contactez-nous",
        about_title: "À propos de Hstak",
        Quick_links:"Liens rapides",
        home_link: "Accueil",
        student_registration_link: "Inscription Étudiants",
        teacher_registration_link: "Inscription Enseignants",
        marketer_registration_link: "Inscription Marketeur",
        subscriptions_link: "Abonnements",
        courses_guide_link: "Guide des Cours",
        more_title: "Plus",
        about_platform_link: "À propos de la plateforme",
        contact_link: "Contactez-nous",
        faq_link: "FAQ",
        how_it_works_link: "Comment ça marche",
        terms_link: "Conditions Générales",
        privacy_link: "Politique de Confidentialité",
        tabby: "tabby",
        tamara: "tamara",
        mada: "mada",
        copyright: "Droits d'auteur © 2026 moalimy.com Tous droits réservés",
         course_sections_guide_title: "Guide des sections principales des cours électroniques",

        course_section_1: "La première section du cours électronique contient l’index et les outils.",
        course_section_2: "La deuxième section du cours contient les sujets de la matière.",
        course_section_3: "La troisième section du cours électronique contient le matériel de formation.",
        course_section_4: "La quatrième section contient des exemples d'entraînement et des exercices pratiques.",
        course_section_5: "La cinquième section contient le modèle d'évaluation du projet et le système de notation.",
        course_section_6: "La sixième section est un guide des technologies disponibles.",
         footer_read_more: "En savoir plus",
        contact_info: "Informations de contact",
        follow_us_text: "Vous pouvez suivre les actualités de la plateforme Moalimy via les comptes de médias sociaux de la plateforme et communiquer par email :",
        whatsapp_text: "WhatsApp :",
        email_text: "Email :",
        copyright_text: "Droits d'auteur © 2022 moalimy.com Tous droits réservés",
         footer_description: "La première plateforme arabe qui fournit les meilleurs enseignants pour offrir des cours particuliers aux étudiants de la région du Golfe à des prix compétitifs, avec une grande flexibilité permettant de changer d'enseignants et de choisir des horaires appropriés pour atteindre l'excellence académique.",
        footer_read_more: "En savoir plus",
        about_platform_text11: "L'idée de notre plateforme est née des difficultés rencontrées par les parents et les élèves pour trouver des professeurs particuliers compétents et qualifiés pendant la pandémie de COVID-19. Nous avons concrétisé cette idée en un projet : une entreprise saoudienne et une plateforme en ligne proposant des enseignants expérimentés et certifiés pour dispenser des cours à distance à des prix abordables pour tous. Nous avons également intégré plusieurs fonctionnalités pour faciliter l'accès au service, notamment la possibilité de trouver rapidement le professeur idéal et de réserver l'intégralité du programme en une seule étape",
   
        "our_message_title": "Notre Message",
         "our_message_text": "L'équipe de la plateforme fournit les meilleurs enseignants pour aider les étudiants à exceller académiquement",

        "our_vision_title": "Notre Vision",
    "our_vision_text": "Être la plateforme arabe la plus fiable pour dispenser des cours particuliers en ligne",
      "join_us_title": "Rejoignez la plateforme Maalimi",
    "join_us_text": "Vous possédez des certifications professionnelles et de l'expérience dans l'enseignement privé. Inscrivez-vous maintenant et commencez votre parcours sur la plateforme Maalimi",
    "join_us_button": "Commencer ici",
     "gift_packages_title": "Acheter des forfaits cadeaux",

     
  "gift_description": "Grâce à ce service, vous pouvez offrir à vos amis et votre famille des forfaits éducatifs sur la plateforme Ma3lmy",
  "package_type": "Type de forfait",
  "specific_package": "Forfait spécifique",
  "varied_package": "Forfait varié",
  "recipient_name": "Nom du destinataire",
  "recipient_name_placeholder": "Nom du destinataire",
  "recipient_phone": "Téléphone du destinataire",
  "recipient_phone_placeholder": "Téléphone du destinataire",
  "phone_code": "+20 🇪🇬",
  "education_level": "Niveau d'éducation",
  "education_level_placeholder": "Choisir le niveau d'éducation",
  "primary": "Primaire",
  "middle": "Moyen",
  "secondary": "Secondaire",
  "subject": "Matière",
  "choose_subject": "Choisir la matière",
  "math": "Mathématiques",
  "english": "Anglais",
  "lesson_count": "Nombre de leçons",
  "2_lessons": "2 leçons (Prix par leçon 64 SAR)",
  "8_lessons": "8 leçons (Prix par leçon 56 SAR)",
  "back_home": "Retour à l'accueil",
  "preview_gift": "Aperçu du cadeau",
  "add_to_cart": "Ajouter au panier",
  
  "write_your_message": "Écrivez votre message",
  "name_placeholder": "Nom",
  "phone_placeholder": "Numéro de téléphone",
  "email_placeholder": "Email",
  "message_placeholder": "Écrivez votre message",
  "not_robot": "Je ne suis pas un robot",
  "recaptcha_notice": "Les conditions du service reCAPTCHA vont changer.",
  "recaptcha_action": "Action requise",
  "recaptcha": "reCAPTCHA",
  "privacy": "Confidentialité",
  "terms": "Conditions",
  "send_message": "Envoyer le message",
  "address": "Adresse",
  "address_value": "Arabie Saoudite - Riyad",
  "email": "Email",
  "email_value": "info@moalimy.com",
  "whatsapp": "WhatsApp",
  "whatsapp_value": "+966503565836",
  "other_departments": "Autres départements",
   "ceo_title": "Directeur général",
  "ceo_responsibilities": "Supervision générale du fonctionnement de la plateforme et travail pour atteindre les objectifs stratégiques.",
  "academic_supervision_title": "Direction de la supervision académique",
  "academic_supervision_responsibilities": "Supervision des enseignants, réalisation d'entretiens et identification des compétences et des forfaits adaptés à chaque enseignant.\nSupervision du processus de sélection des forfaits et produits.\nÉtude des propositions.",
 "roles_responsibilities": "Rôles et responsabilités:",
  "administrative_unit": "Unité administrative",
  "responsibilities": "Responsabilités",
  "number": "Nombre",
  "contact_method": "Méthode de contact",
  "coordination_title": "Direction de coordination",
  "coordination_responsibilities": "Coordonner et planifier les entretiens personnels pour les enseignants.",
   "operations_title": "Direction des opérations",
  "operations_responsibilities": "Audit des documents et vérification de leur exactitude, suivi des enseignants n'ayant pas terminé de télécharger les documents, et saisie des résultats.\nSuivi des cours, formation des enseignants et fourniture de soutien.\nTraitement des demandes de nomination des enseignants.",

 "quality_title": "Direction de la qualité",
  "quality_responsibilities": "Examen des rapports de cours et des performances des enseignants et évaluation basée sur les retours des étudiants.",
  "it_support_title": "Direction informatique et support technique",
  "it_support_responsibilities": "Superviser le développement et le fonctionnement de la plateforme et des applications.",
   "customer_service_title": "Service client",
  "customer_service_responsibilities": "Recevoir les demandes de renseignements, suggestions et plaintes via tous les canaux de communication approuvés sur la plateforme et les traiter, ainsi que recevoir et suivre les demandes de remboursement.",





    
    
    

    


    }
};


const lists = document.querySelectorAll("ol");

lists.forEach(list => {
    if (lang === "ar") {
        list.style.listStyleType = "arabic-indic";
    } else {
        list.style.listStyleType = "decimal";
    }
});
    // Function لتغيير اللغة
//     function setLanguage(lang) {
//         texts.forEach(el => {
//             const key = el.getAttribute("data-key");
//             if (translations[lang][key]) {
//                 el.textContent = translations[lang][key];
//             }
//         });
//         localStorage.setItem("selectedLang", lang);
//     }

//     // حدث الضغط على كل زر لغة
//     languageButtons.forEach(btn => {
//         btn.addEventListener("click", (e) => {
//             e.preventDefault();
//             const lang = btn.getAttribute("data-lang");
//             setLanguage(lang);
//         });
//     });

//     // لو في لغة مخزنة من قبل
//     const savedLang = localStorage.getItem("selectedLang") || "ar";
//     setLanguage(savedLang);
// });

