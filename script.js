(() => {
  "use strict";

  const CONTACT_PHONE = "919716548326";

  const I18N = {
    en: {
      topAddress: "Sector 75, Greater Faridabad, Haryana",
      brandName: "Kridha Astro Point",
      brandSub: "Dr. Dev Tiwari · Vedic Sciences",
      navPractice: "Practice",
      navCourses: "Courses",
      navAbout: "Dr. Dev Tiwari",
      navContact: "Contact",
      navWhatsappCta: "WhatsApp Now",
      menuLabel: "Menu",
      closeLabel: "Close",

      heroEyebrow: "Sector 75, Greater Faridabad · Advisory & Academy",
      heroTitle:
        "Classical <em>Jyotish</em>, Vastu &amp; Sacred Diagnostics &mdash; Practiced &amp; Taught.",
      heroRole: "डॉ. देव तिवारी — ज्योतिष, अंक ज्योतिष, वास्तु और हस्तरेखा विशेषज्ञ",
      heroLead:
        "Kridha Astro Point is the private consultation chamber and teaching practice of <strong>Dr. Dev Tiwari</strong>. Whether you seek disciplined, compassionate counsel through your Janma Kundali, home Vastu, Numerology, and Palmistry &mdash; or wish to learn these classical sciences from foundational principles to live chart reading &mdash; every session is grounded in clarity and empathy.",
      heroBtnCourses: "Explore Teaching Courses →",
      heroBtnWhatsapp: "Book on WhatsApp →",
      fact1Label: "Disciplines",
      fact1Value: "4 Vedic Sciences",
      fact2Label: "Instruction",
      fact2Value: "Live Theory + Practice",
      fact3Label: "Chamber",
      fact3Value: "Sector 75, Faridabad",
      fact4Label: "Medium",
      fact4Value: "Hindi & English",

      plateTitle: "Lagna Kundali & Dik-Chakra Plate",
      plateMeta1Label: "Practitioner & Guru",
      plateMeta1Val: "Dr. Dev Tiwari",
      plateMeta2Label: "Direct WhatsApp",

      practiceEyebrow: "Consultation Portfolio",
      practiceTitle: "Four Classical Disciplines, Integrated as One Reading",
      practiceDesc:
        "Rather than isolating a chart from the space you inhabit or the lines you carry, Dr. Dev Tiwari cross-verifies Jyotish, Numerology, Vastu, and Palmistry for accurate, actionable life guidance.",
      practiceTopBtn: "WhatsApp for Reading →",

      p1Title: "Vedic Astrology & Kundali",
      p1Body:
        "Comprehensive birth-chart reading examining planetary strength, Nakshatra padas, Vimshottari Dasha timelines, and upcoming transit windows for career, marriage, education, and health.",
      p1L1: "Janma Kundali Analysis",
      p1L2: "Vivah & Gun Milan",
      p1L3: "Career & Dasha Timing",
      p1L4: "Muhurta & Practical Remedies",
      p1Cta: "Book Astrology on WhatsApp →",

      p2Title: "Numerology & Lo Shu Grid",
      p2Body:
        "Precision diagnostics from your date of birth and full name. Evaluates Mulank, Bhagyank, missing planes in the Lo Shu Grid, business naming vibrations, and personal year alignment.",
      p2L1: "Mulank & Bhagyank Profile",
      p2L2: "Name & Business Correction",
      p2L3: "Mobile & Vehicle Numbers",
      p2L4: "Personal Year Forecasts",
      p2Cta: "Book Numerology on WhatsApp →",

      p3Title: "Residential & Commercial Vastu",
      p3Body:
        "Zone-by-zone floor plan evaluation balancing the Pancha Tatva (Five Elements) across 16 directional zones for homes, offices, clinics, and plots — focusing on non-demolition remedies.",
      p3L1: "16-Zone Floor Plan Audit",
      p3L2: "Entrance & Kitchen Alignment",
      p3L3: "Office & Industrial Vastu",
      p3L4: "Non-Structural Remedies",
      p3Cta: "Request Vastu on WhatsApp →",

      p4Title: "Classical Palmistry",
      p4Body:
        "Detailed examination of hand proportions, planetary mounts, major and minor lines, and rare auspicious markings — especially helpful when exact birth times are uncertain.",
      p4L1: "Major & Minor Lines",
      p4L2: "Planetary Mount Strength",
      p4L3: "Event Age Estimation",
      p4L4: "Birth-Time Cross Check",
      p4Cta: "Book Palmistry on WhatsApp →",

      coursesEyebrow: "Kridha Gurukul · Live Teaching Programs",
      coursesTitle: "Vedic & Occult Science Courses",
      coursesDesc:
        "Learn directly under Dr. Dev Tiwari. Every course begins from foundational classical principles and advances into live chart, floor-plan, date-of-birth, and palm readings practiced in class.",
      filterAll: "All Courses",
      filterAstro: "Astrology",
      filterNum: "Numerology",
      filterVastu: "Vastu",
      filterPalm: "Palmistry",

      courseBadge: "Foundation & Professional",
      courseLevel: "Basic · Advanced · Professional",
      courseFormat: "Live Interactive (Practical + Theory)",
      btnCourseDetails: "Get Course Details →",
      btnEnrollWhatsapp: "Enroll via WhatsApp →",

      c1Title: "Astrology Course",
      c1Desc:
        "Read a kundali with confidence. You learn houses, planets, signs, nakshatras, dashas, transits, and ethical remedial frameworks.",
      c1Dur: "Duration: <strong>2 &ndash; 5 Months</strong>",

      c2Title: "Numerology Course",
      c2Desc:
        "Turn a date of birth and a name into a clear reading. You learn Mulank, Bhagyank, the Lo Shu Grid, name correction, and cycles.",
      c2Dur: "Duration: <strong>2 &ndash; 4 Months</strong>",

      c3Title: "Vastu Course",
      c3Desc:
        "Read a floor plan zone by zone. You learn the five elements, the 16 directions, entrances, room placement, and remedies.",
      c3Dur: "Duration: <strong>2 &ndash; 4 Months</strong>",

      c4Title: "Palmistry Course",
      c4Desc:
        "Read hands the way classical palmists do. You learn hand types, mounts, major and minor lines, signs, and life-event timing.",
      c4Dur: "Duration: <strong>2 &ndash; 4 Months</strong>",

      ped1Title: "Live Small-Batch Teaching",
      ped1Desc: "Direct interaction with Dr. Dev Tiwari rather than passive pre-recorded slides.",
      ped2Title: "Case-Study Practicum",
      ped2Desc: "Students practice on real kundalis, floor plans, birth dates, and palm prints in class.",
      ped3Title: "Online & Chamber Batches",
      ped3Desc: "Attend remotely via live video or in-person at Sector 75, Greater Faridabad.",
      ped4Title: "Ethical Remedy Tradition",
      ped4Desc: "Learn simple, authentic Vedic remedies without fear-based or commercialized prescriptions.",

      shlokaTranslation:
        "“The beauty of Dharma resides not only in the evening lamps of temples, but also in the compassion that holds a stranger’s sorrow as one’s own.”",
      shlokaAttr: "Guiding Principle · Kridha Astro Point",
      drName: "Dr. Dev Tiwari",
      aboutEyebrow: "Founder, Consultant & Teacher",
      aboutTitle: "About Dr. Dev Tiwari",
      aboutP1:
        "<strong>Dr. Dev Tiwari</strong> founded <strong>Kridha Astro Point</strong> in Sector 75, Greater Faridabad with a clear conviction: authentic Jyotish and allied Vedic sciences exist to bring steadiness, self-awareness, and practical clarity during life&rsquo;s decisive turning points.",
      aboutP2:
        "As a specialist across <em>Jyotish</em>, <em>Ank Jyotish</em>, <em>Vastu Shastra</em>, and <em>Hastrekha</em>, Dr. Tiwari serves individuals and families seeking thoughtful counsel, while also mentoring dedicated students through structured courses so classical diagnostic literacy is passed on responsibly.",

      cred1Label: "Primary Chamber",
      cred1Val: "Sector 75, Greater Faridabad, Haryana",
      cred2Label: "Consultation Mode",
      cred2Val: "In-Person & Online Video / Call",
      cred3Label: "Teaching Track",
      cred3Val: "Astrology, Numerology, Vastu, Palmistry",
      cred4Label: "Direct Contact",

      contactEyebrow: "Instant WhatsApp Desk",
      contactTitle: "Connect in One Click on WhatsApp",
      contactDesc:
        "No lengthy forms. Choose whether you want a private consultation or course admission below and tap once to open WhatsApp directly with Dr. Dev Tiwari.",
      tabConsult: "Book Consultation",
      tabCourse: "Course Admission",
      waLeadConsult:
        "Tap any discipline below to open WhatsApp immediately with a pre-filled consultation request:",
      waLeadCourse:
        "Tap any course below to open WhatsApp immediately for batch dates, fees, and admission:",
      waDirectCta: "Send via WhatsApp (+91 97165 48326)",
      waFootnote:
        "Opens WhatsApp directly in one click — available for both Online & Sector 75 Chamber appointments.",

      chamberEyebrow: "Official Contact Coordinates",
      chamberLead:
        "Reach out directly on WhatsApp or phone for appointment availability, Vastu site visits in Delhi NCR / Faridabad, and course syllabi.",
      chamberPhoneLabel: "Phone & WhatsApp (संपर्क सूत्र)",
      chamberEmailLabel: "Email Address",
      chamberAddrLabel: "Consultation Chamber",
      chamberAddrVal: "Sector - 75, Greater Faridabad (Haryana)",
      chamberNote:
        "<strong>For Students:</strong> Ask for upcoming Basic-to-Professional batch dates in Astrology, Numerology, Vastu, or Palmistry via WhatsApp at <strong>9716548326</strong>.",

      footerDesc:
        "Consultation chamber & Vedic learning studio of Dr. Dev Tiwari — dedicated to Jyotish, Numerology, Vastu Shastra, and Palmistry.",
      footerNavTitle: "Navigation",
      footerLinkPractice: "Advisory Practice",
      footerLinkCourses: "Courses & Curriculum",
      footerLinkAbout: "About Dr. Dev Tiwari",
      footerLinkContact: "WhatsApp Desk",
      footerChamberTitle: "Chamber & Contact",
      footerCopy: "Kridha Astro Point · Dr. Dev Tiwari.",

      modalMasterHeading: "What You Will Master",
      modalEnrollBtn: "Enroll via WhatsApp →",
      modalDurationLabel: "Duration:",
      modalLevelLabel: "Level:",
      modalFormatLabel: "Format:"
    },

    hi: {
      topAddress: "सेक्टर 75, ग्रेटर फरीदाबाद, हरियाणा",
      brandName: "क्रिधा एस्ट्रो पॉइंट",
      brandSub: "डॉ. देव तिवारी · वैदिक विज्ञान विशेषज्ञ",
      navPractice: "परामर्श सेवाएं",
      navCourses: "पाठ्यक्रम",
      navAbout: "डॉ. देव तिवारी",
      navContact: "संपर्क",
      navWhatsappCta: "व्हाट्सऐप करें",
      menuLabel: "मेनू",
      closeLabel: "बंद करें",

      heroEyebrow: "सेक्टर 75, ग्रेटर फरीदाबाद · ज्योतिष परामर्श एवं गुरुकुल",
      heroTitle:
        "शास्त्रीय <em>ज्योतिष</em>, वास्तु एवं वैदिक विद्याएं — सटीक परामर्श और शिक्षण।",
      heroRole: "डॉ. देव तिवारी — ज्योतिष, अंक ज्योतिष, वास्तु और हस्तरेखा विशेषज्ञ",
      heroLead:
        "<strong>क्रिधा एस्ट्रो पॉइंट</strong>, <strong>डॉ. देव तिवारी</strong> का निजी परामर्श केंद्र और वैदिक शिक्षण संस्थान है। चाहे आप अपनी जन्म कुंडली, घर के वास्तु, अंक ज्योतिष या हस्तरेखा के माध्यम से स्पष्ट और करुणामय मार्गदर्शन चाहते हों, या इन प्राचीन शास्त्रों को मूल सिद्धांतों से लेकर व्यावहारिक स्तर तक सीखना चाहते हों — हर सत्र स्पष्टता और संवेदनशीलता पर आधारित है।",
      heroBtnCourses: "पाठ्यक्रम देखें →",
      heroBtnWhatsapp: "व्हाट्सऐप पर अपॉइंटमेंट लें →",
      fact1Label: "विद्याएं",
      fact1Value: "4 वैदिक विज्ञान",
      fact2Label: "शिक्षण शैली",
      fact2Value: "लाइव थ्योरी + प्रैक्टिकल",
      fact3Label: "परामर्श केंद्र",
      fact3Value: "सेक्टर 75, फरीदाबाद",
      fact4Label: "माध्यम",
      fact4Value: "हिंदी एवं अंग्रेजी",

      plateTitle: "लग्न कुंडली एवं दिक्-चक्र पटल",
      plateMeta1Label: "आचार्य एवं मार्गदर्शक",
      plateMeta1Val: "डॉ. देव तिवारी",
      plateMeta2Label: "सीधा व्हाट्सऐप",

      practiceEyebrow: "परामर्श पोर्टफोलियो",
      practiceTitle: "चार शास्त्रीय विद्याएं, एक समग्र जीवन विश्लेषण",
      practiceDesc:
        "केवल एक पहलू देखने के बजाय, डॉ. देव तिवारी सटीक और व्यावहारिक मार्गदर्शन के लिए ज्योतिष, अंक ज्योतिष, वास्तु और हस्तरेखा का समन्वित अध्ययन करते हैं।",
      practiceTopBtn: "परामर्श के लिए व्हाट्सऐप →",

      p1Title: "वैदिक ज्योतिष एवं जन्म कुंडली",
      p1Body:
        "करियर, विवाह, शिक्षा और स्वास्थ्य के लिए ग्रह बल, नक्षत्र चरण, विंशोत्तरी दशा समय-चक्र और गोचर का गहन एवं व्यावहारिक विश्लेषण।",
      p1L1: "जन्म कुंडली विश्लेषण",
      p1L2: "विवाह एवं गुण मिलान",
      p1L3: "करियर एवं दशा समय",
      p1L4: "मुहूर्त एवं सरल उपाय",
      p1Cta: "ज्योतिष परामर्श बुक करें →",

      p2Title: "अंक ज्योतिष एवं लो शु ग्रिड",
      p2Body:
        "जन्म तिथि और पूरे नाम से सटीक आकलन। मूलांक, भाग्यांक, लो शु ग्रिड के रिक्त अंक, व्यापार नाम सुधार और पर्सनल ईयर का मार्गदर्शन।",
      p2L1: "मूलांक व भाग्यांक प्रोफाइल",
      p2L2: "नाम व व्यापार सुधार",
      p2L3: "मोबाइल व वाहन अंक",
      p2L4: "वार्षिक अंक भविष्यफल",
      p2Cta: "अंक ज्योतिष परामर्श लें →",

      p3Title: "आवासीय एवं व्यावसायिक वास्तु",
      p3Body:
        "घर, ऑफिस, क्लिनिक और प्लॉट के लिए 16 दिशाओं व पंचतत्व (पृथ्वी, जल, अग्नि, वायु, आकाश) का संतुलन — बिना तोड़-फोड़ के सरल उपायों सहित।",
      p3L1: "16 ज़ोन फ्लोर प्लान जांच",
      p3L2: "मुख्य द्वार व रसोई वास्तु",
      p3L3: "ऑफिस व औद्योगिक वास्तु",
      p3L4: "बिना तोड़-फोड़ के उपाय",
      p3Cta: "वास्तु परामर्श बुक करें →",

      p4Title: "शास्त्रीय हस्तरेखा विज्ञान",
      p4Body:
        "हाथ के आकार, ग्रह पर्वतों, प्रमुख व सहायक रेखाओं और शुभ चिह्नों का सूक्ष्म परीक्षण — विशेष रूप से तब अत्यंत उपयोगी जब जन्म समय सटीक ज्ञात न हो।",
      p4L1: "प्रमुख व सहायक रेखाएं",
      p4L2: "ग्रह पर्वतों का बल",
      p4L3: "घटनाओं की आयु गणना",
      p4L4: "जन्म-समय का सत्यापन",
      p4Cta: "हस्तरेखा परामर्श बुक करें →",

      coursesEyebrow: "क्रिधा गुरुकुल · लाइव प्रशिक्षण पाठ्यक्रम",
      coursesTitle: "वैदिक एवं गूढ़ विज्ञान पाठ्यक्रम",
      coursesDesc:
        "डॉ. देव तिवारी के प्रत्यक्ष मार्गदर्शन में सीखें। प्रत्येक पाठ्यक्रम मूलभूत शास्त्रीय सिद्धांतों से शुरू होकर कक्षा में लाइव कुंडली, नक्शा, जन्म तिथि और हस्त परीक्षण के अभ्यास तक जाता है।",
      filterAll: "सभी कोर्स",
      filterAstro: "ज्योतिष",
      filterNum: "अंक ज्योतिष",
      filterVastu: "वास्तु",
      filterPalm: "हस्तरेखा",

      courseBadge: "बेसिक एवं प्रोफेशनल",
      courseLevel: "बेसिक · एडवांस · प्रोफेशनल",
      courseFormat: "लाइव इंटरैक्टिव (प्रैक्टिकल + थ्योरी)",
      btnCourseDetails: "कोर्स विवरण देखें →",
      btnEnrollWhatsapp: "व्हाट्सऐप से जुड़ें →",

      c1Title: "ज्योतिष पाठ्यक्रम (Astrology)",
      c1Desc:
        "आत्मविश्वास के साथ कुंडली पढ़ना सीखें। भाव, ग्रह, राशियाँ, नक्षत्र, दशाएं, गोचर और प्रामाणिक वैदिक उपायों का संपूर्ण ज्ञान।",
      c1Dur: "अवधि: <strong>2 – 5 माह</strong>",

      c2Title: "अंक ज्योतिष पाठ्यक्रम",
      c2Desc:
        "जन्म तिथि और नाम से सटीक फलादेश करना सीखें। मूलांक, भाग्यांक, लो शु ग्रिड, नाम संशोधन और अंक चक्र।",
      c2Dur: "अवधि: <strong>2 – 4 माह</strong>",

      c3Title: "वास्तु शास्त्र पाठ्यक्रम",
      c3Desc:
        "नक्शे को ज़ोन-दर-ज़ोन पढ़ना सीखें। पंचतत्व, 16 दिशाएं, मुख्य द्वार, कमरों का स्थान और बिना तोड़-फोड़ के उपाय।",
      c3Dur: "अवधि: <strong>2 – 4 माह</strong>",

      c4Title: "हस्तरेखा पाठ्यक्रम",
      c4Desc:
        "शास्त्रीय पद्धति से हाथ देखना सीखें। हाथ के प्रकार, पर्वत, प्रमुख व गौण रेखाएं, विशेष चिह्न और आयु गणना।",
      c4Dur: "अवधि: <strong>2 – 4 माह</strong>",

      ped1Title: "सीमित बैच में लाइव शिक्षण",
      ped1Desc: "रिकॉर्डेड स्लाइड्स नहीं, बल्कि डॉ. देव तिवारी के साथ सीधा संवाद और प्रश्नोत्तर।",
      ped2Title: "वास्तविक केस-स्टडी अभ्यास",
      ped2Desc: "कक्षा में वास्तविक कुंडलियों, फ्लोर प्लान, जन्म तिथियों और हथेली के नमूनों पर अभ्यास।",
      ped3Title: "ऑनलाइन एवं केंद्र पर कक्षाएं",
      ped3Desc: "लाइव वीडियो द्वारा घर बैठे या सेक्टर 75, ग्रेटर फरीदाबाद केंद्र में उपस्थित होकर सीखें।",
      ped4Title: "सात्विक व व्यावहारिक उपाय",
      ped4Desc: "भय या आडंबर से दूर, शास्त्रसम्मत और सरल जीवनोपयोगी उपायों का प्रशिक्षण।",

      shlokaTranslation:
        "“धर्म का सौंदर्य केवल मंदिरों की आरती में नहीं, उस भावना में भी है जो किसी अनजान के दुख को अपना समझ लेती है।”",
      shlokaAttr: "मूल सिद्धांत · क्रिधा एस्ट्रो पॉइंट",
      drName: "डॉ. देव तिवारी",
      aboutEyebrow: "संस्थापक, परामर्शदाता एवं शिक्षक",
      aboutTitle: "डॉ. देव तिवारी के बारे में",
      aboutP1:
        "<strong>डॉ. देव तिवारी</strong> ने सेक्टर 75, ग्रेटर फरीदाबाद में <strong>क्रिधा एस्ट्रो पॉइंट</strong> की स्थापना इस विश्वास के साथ की कि प्रामाणिक ज्योतिष और वैदिक विज्ञान जीवन के निर्णायक मोड़ों पर स्थिरता, आत्म-बोध और व्यावहारिक स्पष्टता प्रदान करते हैं।",
      aboutP2:
        "<em>ज्योतिष</em>, <em>अंक ज्योतिष</em>, <em>वास्तु शास्त्र</em> और <em>हस्तरेखा</em> के विशेषज्ञ के रूप में डॉ. तिवारी न केवल परिवारों और व्यक्तियों को मार्गदर्शन देते हैं, बल्कि जिज्ञासु विद्यार्थियों को भी व्यवस्थित पाठ्यक्रमों के माध्यम से योग्य साधक और परामर्शदाता बनने का प्रशिक्षण देते हैं।",

      cred1Label: "मुख्य परामर्श केंद्र",
      cred1Val: "सेक्टर 75, ग्रेटर फरीदाबाद, हरियाणा",
      cred2Label: "परामर्श माध्यम",
      cred2Val: "व्यक्तिगत भेंट एवं ऑनलाइन वीडियो / कॉल",
      cred3Label: "शिक्षण विषय",
      cred3Val: "ज्योतिष, अंक ज्योतिष, वास्तु, हस्तरेखा",
      cred4Label: "सीधा संपर्क सूत्र",

      contactEyebrow: "त्वरित व्हाट्सऐप डेस्क",
      contactTitle: "एक क्लिक में सीधे व्हाट्सऐप पर जुड़ें",
      contactDesc:
        "कोई लंबा फॉर्म भरने की आवश्यकता नहीं है। नीचे परामर्श या कोर्स प्रवेश चुनें और एक क्लिक में सीधे डॉ. देव तिवारी के व्हाट्सऐप पर संदेश भेजें।",
      tabConsult: "परामर्श बुक करें",
      tabCourse: "कोर्स में प्रवेश लें",
      waLeadConsult:
        "परामर्श के लिए नीचे किसी भी विषय पर क्लिक करें — तुरंत व्हाट्सऐप खुल जाएगा:",
      waLeadCourse:
        "नए बैच की तिथि, शुल्क और प्रवेश के लिए नीचे किसी भी कोर्स पर क्लिक करें:",
      waDirectCta: "व्हाट्सऐप पर संदेश भेजें (+91 97165 48326)",
      waFootnote:
        "एक क्लिक में सीधे व्हाट्सऐप खुलता है — ऑनलाइन और सेक्टर 75 केंद्र दोनों अपॉइंटमेंट उपलब्ध हैं।",

      chamberEyebrow: "आधिकारिक संपर्क विवरण",
      chamberLead:
        "अपॉइंटमेंट समय, दिल्ली एनसीआर / फरीदाबाद में वास्तु विजिट और पाठ्यक्रम विवरण के लिए सीधे व्हाट्सऐप या फोन पर संपर्क करें।",
      chamberPhoneLabel: "संपर्क सूत्र (फोन एवं व्हाट्सऐप)",
      chamberEmailLabel: "ईमेल पता",
      chamberAddrLabel: "परामर्श केंद्र",
      chamberAddrVal: "सेक्टर - 75, ग्रेटर फरीदाबाद (हरियाणा)",
      chamberNote:
        "<strong>विद्यार्थियों के लिए:</strong> ज्योतिष, अंक ज्योतिष, वास्तु या हस्तरेखा के आगामी बेसिक-टू-प्रोफेशनल बैच की जानकारी के लिए <strong>9716548326</strong> पर व्हाट्सऐप करें।",

      footerDesc:
        "डॉ. देव तिवारी का परामर्श केंद्र एवं वैदिक अध्ययन संस्थान — ज्योतिष, अंक ज्योतिष, वास्तु शास्त्र और हस्तरेखा के लिए समर्पित।",
      footerNavTitle: "नेविगेशन",
      footerLinkPractice: "परामर्श सेवाएं",
      footerLinkCourses: "पाठ्यक्रम",
      footerLinkAbout: "डॉ. देव तिवारी",
      footerLinkContact: "व्हाट्सऐप डेस्क",
      footerChamberTitle: "स्थान एवं संपर्क",
      footerCopy: "क्रिधा एस्ट्रो पॉइंट · डॉ. देव तिवारी।",

      modalMasterHeading: "इस पाठ्यक्रम में आप क्या सीखेंगे",
      modalEnrollBtn: "व्हाट्सऐप पर प्रवेश लें →",
      modalDurationLabel: "अवधि:",
      modalLevelLabel: "स्तर:",
      modalFormatLabel: "माध्यम:"
    }
  };

  const COURSE_CATALOG = {
    astrology: {
      en: {
        eyebrow: "Jyotish Shastra · Live Program",
        title: "Astrology Course (Jyotish)",
        duration: "2 – 5 Months",
        level: "Basic · Advanced · Professional",
        format: "Live Interactive (Practical + Theory)",
        summary:
          "A structured journey into Vedic Jyotish designed so you can interpret a Janma Kundali with confidence rather than relying on automated software summaries.",
        waMsg:
          "Namaste Dr. Dev Tiwari, I would like to know the batch dates and fee details for the Astrology Course at Kridha Astro Point.",
        modules: [
          "Panchang fundamentals, 12 Rashis (signs), 9 Grahas (planets), and their natural & functional karakas.",
          "The 12 Bhavas (houses), Lagna strength, planetary aspects (Drishti), exaltation, debilitation, and combustion.",
          "27 Nakshatras & padas: decoding personality, emotional patterns, and finer karmic triggers.",
          "Divisional charts (Vargas) with emphasis on Navamsha (D-9) and Dashamsha (D-10) for marriage and career.",
          "Vimshottari Mahadasha, Antardasha, and Gochar (transits) to time real-world events accurately.",
          "Live Kundali practicum, Gun Milan compatibility, and ethical, non-superstitious Vedic remedies."
        ]
      },
      hi: {
        eyebrow: "ज्योतिष शास्त्र · लाइव प्रशिक्षण कार्यक्रम",
        title: "वैदिक ज्योतिष पाठ्यक्रम",
        duration: "2 – 5 माह",
        level: "बेसिक · एडवांस · प्रोफेशनल",
        format: "लाइव इंटरैक्टिव (प्रैक्टिकल + थ्योरी)",
        summary:
          "वैदिक ज्योतिष का एक व्यवस्थित प्रशिक्षण ताकि आप सॉफ्टवेयर पर निर्भर रहे बिना आत्मविश्वास से जन्म कुंडली का सटीक विश्लेषण कर सकें।",
        waMsg:
          "नमस्ते डॉ. देव तिवारी जी, मैं क्रिधा एस्ट्रो पॉइंट के ज्योतिष पाठ्यक्रम (Astrology Course) के नए बैच और शुल्क की जानकारी चाहता/चाहती हूँ।",
        modules: [
          "पंचांग के मूल सिद्धांत, 12 राशियाँ, 9 ग्रह तथा उनके नैसर्गिक व तात्कालिक कारकत्व।",
          "12 भावों का महत्व, लग्न बल, ग्रहों की दृष्टियाँ, उच्च-नीच, अस्त और वक्री अवस्था का विश्लेषण।",
          "27 नक्षत्र व उनके चरण: स्वभाव, मानसिक प्रवृत्ति और सूक्ष्म कर्मफल की समझ।",
          "वर्ग कुंडलियां — विवाह हेतु नवमांश (D-9) और करियर हेतु दशमांश (D-10) का विशेष अध्ययन।",
          "विंशोत्तरी महादशा, अंतर्दशा और गोचर (ट्रांजिट) से जीवन की घटनाओं का सटीक समय निर्धारण।",
          "लाइव कुंडली अभ्यास, विवाह गुण मिलान और शास्त्रसम्मत, सात्विक वैदिक उपाय।"
        ]
      }
    },
    numerology: {
      en: {
        eyebrow: "Ank Jyotish · Live Program",
        title: "Numerology Course (Ank Jyotish)",
        duration: "2 – 4 Months",
        level: "Basic · Advanced · Professional",
        format: "Live Interactive (Practical + Theory)",
        summary:
          "Learn how numbers from 1 to 9 carry planetary archetypes and how to convert any date of birth and name into a structured, practical reading.",
        waMsg:
          "Namaste Dr. Dev Tiwari, I would like to know the batch dates and fee details for the Numerology Course at Kridha Astro Point.",
        modules: [
          "Planetary rulership of numbers 1–9, Mulank (Driver), Bhagyank (Conductor), and Kua number calculations.",
          "Constructing and interpreting the Lo Shu Grid: mental, emotional, practical, and willpower planes.",
          "Impact of missing and repeating numbers, Raj Yogas in the grid, and remedies through daily habits.",
          "Chaldean & Pythagorean name vibration analysis for personal names, newborns, and business brands.",
          "Evaluating mobile numbers, vehicle registration numbers, and house numbers for harmony.",
          "Personal Year, Month, and Day cycles for timing career shifts, launches, and major commitments."
        ]
      },
      hi: {
        eyebrow: "अंक ज्योतिष · लाइव प्रशिक्षण कार्यक्रम",
        title: "अंक ज्योतिष पाठ्यक्रम",
        duration: "2 – 4 माह",
        level: "बेसिक · एडवांस · प्रोफेशनल",
        format: "लाइव इंटरैक्टिव (प्रैक्टिकल + थ्योरी)",
        summary:
          "सीखें कि 1 से 9 तक के अंक किस प्रकार नवग्रहों की ऊर्जा धारण करते हैं और जन्म तिथि व नाम से स्पष्ट फलादेश कैसे किया जाता है।",
        waMsg:
          "नमस्ते डॉ. देव तिवारी जी, मैं क्रिधा एस्ट्रो पॉइंट के अंक ज्योतिष पाठ्यक्रम (Numerology Course) के बैच और प्रवेश की जानकारी चाहता/चाहती हूँ।",
        modules: [
          "अंक 1 से 9 के ग्रह स्वामी, मूलांक, भाग्यांक और कुआ (Kua) अंक की सटीक गणना।",
          "लो शु ग्रिड का निर्माण व विश्लेषण: मानसिक, भावनात्मक, व्यावहारिक और इच्छाशक्ति के तल।",
          "लुप्त व दोहराए गए अंकों का प्रभाव, ग्रिड के राजयोग और व्यावहारिक दैनिक उपाय।",
          "व्यक्तिगत नाम, नवजात शिशु के नाम और व्यापार ब्रांड के लिए नाम स्पंदन (Name Correction) पद्धति।",
          "मोबाइल नंबर, वाहन नंबर और मकान नंबर के शुभ-अशुभ प्रभाव का परीक्षण।",
          "करियर बदलाव व नए कार्यों के लिए पर्सनल ईयर, माह और दैनिक अंक चक्र।"
        ]
      }
    },
    vastu: {
      en: {
        eyebrow: "Vastu Shastra · Live Program",
        title: "Vastu Course (Spatial Alignment)",
        duration: "2 – 4 Months",
        level: "Basic · Advanced · Professional",
        format: "Live Interactive (Practical + Theory)",
        summary:
          "Master floor-plan diagnostics zone by zone so you can evaluate apartments, independent homes, offices, and commercial sites without suggesting needless demolition.",
        waMsg:
          "Namaste Dr. Dev Tiwari, I would like to know the batch dates and fee details for the Vastu Course at Kridha Astro Point.",
        modules: [
          "Foundations of Pancha Tatva (Earth, Water, Fire, Air, Space) and Vastu Purusha Mandala.",
          "Degree-accurate compass mapping: 8 cardinal/intercardinal directions and the 16 Vastu zones.",
          "Entrance analysis (32 Pada system) and assessing auspicious vs. draining main door placements.",
          "Ideal placement and corrections for kitchen, master bedroom, pooja room, study, toilets, and Brahmasthan.",
          "Commercial, office, clinic, and plot Vastu: cash flow, leadership zone, and staff productivity.",
          "Practical non-structural remedies using elemental balancing, colors, metals, and space decluttering."
        ]
      },
      hi: {
        eyebrow: "वास्तु शास्त्र · लाइव प्रशिक्षण कार्यक्रम",
        title: "वास्तु शास्त्र पाठ्यक्रम",
        duration: "2 – 4 माह",
        level: "बेसिक · एडवांस · प्रोफेशनल",
        format: "लाइव इंटरैक्टिव (प्रैक्टिकल + थ्योरी)",
        summary:
          "फ्लोर प्लान को ज़ोन-दर-ज़ोन पढ़ना सीखें ताकि आप फ्लैट, स्वतंत्र घर, ऑफिस और व्यावसायिक स्थानों का बिना तोड़-फोड़ समाधान बता सकें।",
        waMsg:
          "नमस्ते डॉ. देव तिवारी जी, मैं क्रिधा एस्ट्रो पॉइंट के वास्तु शास्त्र पाठ्यक्रम (Vastu Course) के बैच और शुल्क की जानकारी चाहता/चाहती हूँ।",
        modules: [
          "पंचतत्व (पृथ्वी, जल, अग्नि, वायु, आकाश) और वास्तु पुरुष मंडल के आधारभूत सिद्धांत।",
          "कंपास द्वारा सटीक डिग्री मैपिंग: 8 प्रमुख दिशाएं और 16 वास्तु ज़ोन की पहचान।",
          "मुख्य द्वार विश्लेषण (32 पद प्रणाली) और शुभ व अशुभ प्रवेश द्वारों का आकलन।",
          "रसोई, मास्टर बेडरूम, पूजा घर, अध्ययन कक्ष, शौचालय और ब्रह्मस्थान का संतुलन।",
          "ऑफिस, दुकान, क्लिनिक और प्लॉट वास्तु: समृद्धि, नेतृत्व और कार्यक्षमता के सिद्धांत।",
          "रंगों, धातुओं और तत्व-संतुलन द्वारा बिना तोड़-फोड़ के व्यावहारिक वास्तु उपाय।"
        ]
      }
    },
    palmistry: {
      en: {
        eyebrow: "Hastrekha Vigyan · Live Program",
        title: "Palmistry Course (Hastrekha)",
        duration: "2 – 4 Months",
        level: "Basic · Advanced · Professional",
        format: "Live Interactive (Practical + Theory)",
        summary:
          "Study the human hand as a living map of temperament and timing—learning classical Indian Samudrika Shastra alongside structured observation.",
        waMsg:
          "Namaste Dr. Dev Tiwari, I would like to know the batch dates and fee details for the Palmistry Course at Kridha Astro Point.",
        modules: [
          "Hand classification (Earth, Air, Fire, Water shapes), palm texture, thumb angles, and finger proportions.",
          "Evaluating the 9 planetary mounts (Jupiter, Saturn, Sun, Mercury, Mars, Moon, Venus, Rahu, Ketu).",
          "Major lines in depth: Life Line, Head Line, Heart Line, Fate Line, Sun Line, and Health/Mercury Line.",
          "Minor lines, marriage/relationship indicators, travel lines, and auspicious marks (Lotus, Fish, Trident, Swastika).",
          "Timing events accurately along major lines and comparing active vs. passive hands.",
          "Cross-verifying palm readings with Kundali and birth-date observations during live case practice."
        ]
      },
      hi: {
        eyebrow: "हस्तरेखा विज्ञान · लाइव प्रशिक्षण कार्यक्रम",
        title: "हस्तरेखा पाठ्यक्रम (सामुद्रिक शास्त्र)",
        duration: "2 – 4 माह",
        level: "बेसिक · एडवांस · प्रोफेशनल",
        format: "लाइव इंटरैक्टिव (प्रैक्टिकल + थ्योरी)",
        summary:
          "हथेली को स्वभाव और समय के जीवंत मानचित्र के रूप में पढ़ें — भारतीय सामुद्रिक शास्त्र और व्यावहारिक अवलोकन का समन्वित प्रशिक्षण।",
        waMsg:
          "नमस्ते डॉ. देव तिवारी जी, मैं क्रिधा एस्ट्रो पॉइंट के हस्तरेखा पाठ्यक्रम (Palmistry Course) के बैच और शुल्क की जानकारी चाहता/चाहती हूँ।",
        modules: [
          "हाथों का वर्गीकरण (पृथ्वी, वायु, अग्नि, जल), हथेली की बनावट, अंगूठे और अंगुलियों का अनुपात।",
          "नौ ग्रह पर्वतों का मूल्यांकन: गुरु, शनि, सूर्य, बुध, मंगल, चंद्र, शुक्र, राहु और केतु पर्वत।",
          "प्रमुख रेखाओं का गहन अध्ययन: जीवन रेखा, मस्तिष्क रेखा, हृदय रेखा, भाग्य रेखा और सूर्य रेखा।",
          "सहायक रेखाएं, विवाह व यात्रा संकेत तथा शुभ चिह्न (कमल, मत्स्य, त्रिशूल, स्वस्तिक)।",
          "रेखाओं पर आयु गणना और दाएं व बाएं हाथ की तुलनात्मक व्याख्या।",
          "लाइव अभ्यास में हस्तरेखा का कुंडली और अंक ज्योतिष के साथ मिलान व सत्यापन।"
        ]
      }
    }
  };

  const WA_QUICK_TILES = {
    consultation: {
      en: [
        {
          title: "Jyotish & Kundali",
          sub: "Birth chart, career & marriage",
          msg: "Namaste Dr. Dev Tiwari, I would like to book a Jyotish (Janma Kundali) consultation."
        },
        {
          title: "Ank Jyotish (Numerology)",
          sub: "DOB, Lo Shu Grid & name balance",
          msg: "Namaste Dr. Dev Tiwari, I would like to book a Numerology consultation."
        },
        {
          title: "Vastu Shastra Audit",
          sub: "Home, office or plot floor plan",
          msg: "Namaste Dr. Dev Tiwari, I would like to request a Vastu Shastra consultation."
        },
        {
          title: "Hastrekha (Palmistry)",
          sub: "Palm lines, mounts & timing",
          msg: "Namaste Dr. Dev Tiwari, I would like to book a Palmistry consultation."
        }
      ],
      hi: [
        {
          title: "ज्योतिष एवं जन्म कुंडली",
          sub: "करियर, विवाह, दशा व उपाय",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं जन्म कुंडली (ज्योतिष) परामर्श लेना चाहता/चाहती हूँ।"
        },
        {
          title: "अंक ज्योतिष (Numerology)",
          sub: "जन्म तिथि, लो शु ग्रिड व नाम सुधार",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं अंक ज्योतिष परामर्श लेना चाहता/चाहती हूँ।"
        },
        {
          title: "वास्तु शास्त्र परामर्श",
          sub: "घर, ऑफिस या प्लॉट का नक्शा",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं वास्तु शास्त्र परामर्श के लिए संपर्क कर रहा/रही हूँ।"
        },
        {
          title: "हस्तरेखा (Palmistry)",
          sub: "रेखाएं, ग्रह पर्वत व भविष्य संकेत",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं हस्तरेखा परीक्षण परामर्श लेना चाहता/चाहती हूँ।"
        }
      ]
    },
    course: {
      en: [
        {
          title: "Astrology Course",
          sub: "2–5 Months · Live Theory + Practice",
          msg: "Namaste Dr. Dev Tiwari, I want to join the Astrology Course at Kridha Astro Point. Please share batch details."
        },
        {
          title: "Numerology Course",
          sub: "2–4 Months · Live Theory + Practice",
          msg: "Namaste Dr. Dev Tiwari, I want to join the Numerology Course at Kridha Astro Point. Please share batch details."
        },
        {
          title: "Vastu Shastra Course",
          sub: "2–4 Months · Live Theory + Practice",
          msg: "Namaste Dr. Dev Tiwari, I want to join the Vastu Course at Kridha Astro Point. Please share batch details."
        },
        {
          title: "Palmistry Course",
          sub: "2–4 Months · Live Theory + Practice",
          msg: "Namaste Dr. Dev Tiwari, I want to join the Palmistry Course at Kridha Astro Point. Please share batch details."
        }
      ],
      hi: [
        {
          title: "ज्योतिष पाठ्यक्रम",
          sub: "2–5 माह · लाइव थ्योरी + प्रैक्टिकल",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं ज्योतिष पाठ्यक्रम में प्रवेश लेना चाहता/चाहती हूँ। कृपया नए बैच की जानकारी दें।"
        },
        {
          title: "अंक ज्योतिष पाठ्यक्रम",
          sub: "2–4 माह · लाइव थ्योरी + प्रैक्टिकल",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं अंक ज्योतिष पाठ्यक्रम में प्रवेश लेना चाहता/चाहती हूँ। कृपया नए बैच की जानकारी दें।"
        },
        {
          title: "वास्तु शास्त्र पाठ्यक्रम",
          sub: "2–4 माह · लाइव थ्योरी + प्रैक्टिकल",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं वास्तु शास्त्र पाठ्यक्रम में प्रवेश लेना चाहता/चाहती हूँ। कृपया नए बैच की जानकारी दें।"
        },
        {
          title: "हस्तरेखा पाठ्यक्रम",
          sub: "2–4 माह · लाइव थ्योरी + प्रैक्टिकल",
          msg: "नमस्ते डॉ. देव तिवारी जी, मैं हस्तरेखा पाठ्यक्रम में प्रवेश लेना चाहता/चाहती हूँ। कृपया नए बैच की जानकारी दें।"
        }
      ]
    }
  };

  // Elements
  const header = document.getElementById("siteHeader");
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const langButtons = document.querySelectorAll("[data-lang]");
  const filterPills = document.querySelectorAll(".filter-pill");
  const courseCards = document.querySelectorAll(".course-card");

  const deskTabs = document.querySelectorAll(".desk-tab");
  const waDeskLead = document.getElementById("waDeskLead");
  const waQuickGrid = document.getElementById("waQuickGrid");
  const waDirectBtn = document.getElementById("waDirectBtn");

  const modal = document.getElementById("courseModal");
  const modalClose = document.getElementById("modalClose");
  const modalEyebrow = document.getElementById("modalEyebrow");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalSummary = document.getElementById("modalSummary");
  const modalModules = document.getElementById("modalModules");
  const modalWhatsappBtn = document.getElementById("modalWhatsappBtn");

  let currentLang = "en";
  let activeDeskMode = "consultation";
  let activeModalCourseKey = null;

  try {
    const saved = localStorage.getItem("kridha_lang");
    if (saved === "hi" || saved === "en") {
      currentLang = saved;
    }
  } catch (_) {
    // Ignore storage restriction
  }

  function makeWaUrl(message) {
    return `https://wa.me/${CONTACT_PHONE}?text=${encodeURIComponent(message)}`;
  }

  function renderWaDesk() {
    if (!waQuickGrid) return;
    const dict = I18N[currentLang];

    if (waDeskLead) {
      waDeskLead.textContent =
        activeDeskMode === "course" ? dict.waLeadCourse : dict.waLeadConsult;
    }

    if (waDirectBtn) {
      const genericMsg =
        currentLang === "hi"
          ? activeDeskMode === "course"
            ? "नमस्ते डॉ. देव तिवारी जी, मुझे क्रिधा एस्ट्रो पॉइंट के पाठ्यक्रमों के बारे में जानकारी चाहिए।"
            : "नमस्ते डॉ. देव तिवारी जी, मैं क्रिधा एस्ट्रो पॉइंट में परामर्श के लिए संपर्क कर रहा/रही हूँ।"
          : activeDeskMode === "course"
          ? "Namaste Dr. Dev Tiwari, I would like details on upcoming courses at Kridha Astro Point."
          : "Namaste Dr. Dev Tiwari, I would like to connect for a consultation at Kridha Astro Point.";
      waDirectBtn.href = makeWaUrl(genericMsg);
    }

    const items = WA_QUICK_TILES[activeDeskMode][currentLang];
    waQuickGrid.innerHTML = "";

    items.forEach((item) => {
      const anchor = document.createElement("a");
      anchor.className = "wa-chip";
      anchor.href = makeWaUrl(item.msg);
      anchor.target = "_blank";
      anchor.rel = "noopener noreferrer";

      const textWrap = document.createElement("span");
      const titleEl = document.createElement("span");
      titleEl.className = "wa-chip__title";
      titleEl.textContent = item.title;

      const subEl = document.createElement("span");
      subEl.className = "wa-chip__sub";
      subEl.textContent = item.sub;

      textWrap.appendChild(titleEl);
      textWrap.appendChild(subEl);

      const arrowEl = document.createElement("span");
      arrowEl.className = "wa-chip__arrow";
      arrowEl.setAttribute("aria-hidden", "true");
      arrowEl.textContent = "→";

      anchor.appendChild(textWrap);
      anchor.appendChild(arrowEl);
      waQuickGrid.appendChild(anchor);
    });
  }

  function applyLanguage(lang) {
    currentLang = lang === "hi" ? "hi" : "en";
    document.documentElement.lang = currentLang;

    try {
      localStorage.setItem("kridha_lang", currentLang);
    } catch (_) {
      // Ignore storage restriction
    }

    langButtons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.getAttribute("data-lang") === currentLang);
    });

    const dict = I18N[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    if (menuToggle && navLinks) {
      menuToggle.textContent = navLinks.classList.contains("is-open")
        ? dict.closeLabel
        : dict.menuLabel;
    }

    renderWaDesk();

    if (activeModalCourseKey && modal && modal.classList.contains("is-open")) {
      populateModal(activeModalCourseKey);
    }
  }

  function populateModal(courseKey) {
    const courseLangData = COURSE_CATALOG[courseKey]?.[currentLang];
    const dict = I18N[currentLang];
    if (!courseLangData) return;

    if (modalEyebrow) modalEyebrow.textContent = courseLangData.eyebrow;
    if (modalTitle) modalTitle.textContent = courseLangData.title;
    if (modalMeta) {
      modalMeta.innerHTML = `
        <span><strong>${dict.modalDurationLabel}</strong> ${courseLangData.duration}</span>
        <span><strong>${dict.modalLevelLabel}</strong> ${courseLangData.level}</span>
        <span><strong>${dict.modalFormatLabel}</strong> ${courseLangData.format}</span>
      `;
    }
    if (modalSummary) modalSummary.textContent = courseLangData.summary;

    if (modalModules) {
      modalModules.innerHTML = "";
      courseLangData.modules.forEach((mod) => {
        const li = document.createElement("li");
        li.textContent = mod;
        modalModules.appendChild(li);
      });
    }

    if (modalWhatsappBtn) {
      modalWhatsappBtn.href = makeWaUrl(courseLangData.waMsg);
    }
  }

  function openCourseModal(courseKey) {
    if (!COURSE_CATALOG[courseKey] || !modal) return;
    activeModalCourseKey = courseKey;
    populateModal(courseKey);
    modal.classList.add("is-open");
    document.body.style.overflow = "hidden";
    if (modalClose) modalClose.focus();
  }

  function closeCourseModal() {
    if (!modal) return;
    activeModalCourseKey = null;
    modal.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  const yearEl = document.getElementById("yearNow");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  window.addEventListener(
    "scroll",
    () => {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    },
    { passive: true }
  );

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? I18N[currentLang].closeLabel : I18N[currentLang].menuLabel;
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = I18N[currentLang].menuLabel;
      });
    });
  }

  langButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.getAttribute("data-lang"));
    });
  });

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      const target = pill.getAttribute("data-filter");
      filterPills.forEach((p) => p.classList.remove("is-active"));
      pill.classList.add("is-active");

      courseCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        const shouldShow = target === "all" || category === target;
        card.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  deskTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      activeDeskMode = tab.getAttribute("data-mode");
      deskTabs.forEach((t) => {
        t.classList.toggle("is-active", t.getAttribute("data-mode") === activeDeskMode);
      });
      renderWaDesk();
    });
  });

  document.querySelectorAll("[data-course-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCourseModal(btn.getAttribute("data-course-modal"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeCourseModal);
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeCourseModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal && modal.classList.contains("is-open")) {
      closeCourseModal();
    }
  });

  applyLanguage(currentLang);
})();
