/* =====================================================================
   i18n.js — Çoklu Dil Desteği (Türkçe / English / العربية)
   Sitenin kendi içindeki tüm statik metinleri, dinamik veri dizilerini,
   arama indeksini ve Arapça için RTL (sağdan sola) yönünü yönetir.
   ===================================================================== */

const I18N_STATIC = {
    "Karadeniz Teknik Üniversitesi | Ana Sayfa": {
        "en": "Karadeniz Technical University | Home",
        "ar": "جامعة البحر الأسود التقنية | الرئيسية"
    },
    "Tarihçe & Kurumsal | Karadeniz Teknik Üniversitesi": {
        "en": "History & Institutional | Karadeniz Technical University",
        "ar": "التاريخ والمؤسسية | جامعة البحر الأسود التقنية"
    },
    "Programını Bul | Karadeniz Teknik Üniversitesi": {
        "en": "Find Your Program | Karadeniz Technical University",
        "ar": "ابحث عن برنامجك | جامعة البحر الأسود التقنية"
    },
    "İletişim & SSS | Karadeniz Teknik Üniversitesi": {
        "en": "Contact & FAQ | Karadeniz Technical University",
        "ar": "التواصل والأسئلة الشائعة | جامعة البحر الأسود التقنية"
    },
    "İçeriğe geç": {
        "en": "Skip to content",
        "ar": "انتقل إلى المحتوى"
    },
    "KARADENİZ TEKNİK ÜNİVERSİTESİ": {
        "en": "KARADENIZ TECHNICAL UNIVERSITY",
        "ar": "جامعة البحر الأسود التقنية"
    },
    "KURULUŞ 1955": {
        "en": "EST. 1955",
        "ar": "تأسست 1955"
    },
    "TRABZON • KANUNİ YERLEŞKESİ": {
        "en": "TRABZON • KANUNI CAMPUS",
        "ar": "طرابزون • حرم القانوني"
    },
    "KÜTÜPHANE": {
        "en": "LIBRARY",
        "ar": "المكتبة"
    },
    "WEBMAİL": {
        "en": "WEBMAIL",
        "ar": "البريد الإلكتروني"
    },
    "DİLLER": {
        "en": "LANGUAGES",
        "ar": "اللغات"
    },
    "Ana Sayfa": {
        "en": "Home",
        "ar": "الرئيسية"
    },
    "Tarihçe & Kurumsal": {
        "en": "History & Institutional",
        "ar": "التاريخ والمؤسسية"
    },
    "Programını Bul": {
        "en": "Find Program",
        "ar": "ابحث عن برنامجك"
    },
    "İletişim & SSS": {
        "en": "Contact & FAQ",
        "ar": "التواصل والأسئلة الشائعة"
    },
    "Ara": {
        "en": "Search",
        "ar": "بحث"
    },
    "Aday Öğrenci": {
        "en": "Prospective Student",
        "ar": "الطلاب المرشحون"
    },
    "MENÜ": {
        "en": "MENU",
        "ar": "القائمة"
    },
    "ARAMA": {
        "en": "SEARCH",
        "ar": "بحث"
    },
    "HABERLER & ETKİNLİKLER": {
        "en": "NEWS & EVENTS",
        "ar": "الأخبار والفعاليات"
    },
    "BAŞVURU": {
        "en": "APPLY",
        "ar": "التقديم"
    },
    "KAMPÜS ZİYARETİ": {
        "en": "CAMPUS VISIT",
        "ar": "زيارة الحرم"
    },
    "PROGRAMLARI GÖR": {
        "en": "VIEW PROGRAMS",
        "ar": "عرض البرامج"
    },
    "Haberler": {
        "en": "News",
        "ar": "الأخبار"
    },
    "Duyurular": {
        "en": "Announcements",
        "ar": "الإعلانات"
    },
    "Etkinlikler": {
        "en": "Events",
        "ar": "الفعاليات"
    },
    "Sayılarla KTÜ": {
        "en": "KTU in Numbers",
        "ar": "الجامعة بالأرقام"
    },
    "KURULUŞ 1955 • TRABZON": {
        "en": "EST. 1955 • TRABZON",
        "ar": "تأسست 1955 • طرابزون"
    },
    "Karadeniz Teknik Üniversitesi Kanuni Yerleşkesi, 61080 Ortahisar / Trabzon / TÜRKİYE.": {
        "en": "Karadeniz Technical University Kanuni Campus, 61080 Ortahisar / Trabzon / TÜRKIYE.",
        "ar": "جامعة البحر الأسود التقنية، حرم القانوني، 61080 أورتاهيسار / طرابزون / تركيا."
    },
    "Tel:": {
        "en": "Phone:",
        "ar": "الهاتف:"
    },
    "• E-posta:": {
        "en": "• Email:",
        "ar": "• البريد الإلكتروني:"
    },
    "Sayfalar": {
        "en": "Pages",
        "ar": "الصفحات"
    },
    "Hızlı Bağlantılar": {
        "en": "Quick Links",
        "ar": "روابط سريعة"
    },
    "Fakülteler": {
        "en": "Faculties",
        "ar": "الكليات"
    },
    "Kampüs Galerisi": {
        "en": "Campus Gallery",
        "ar": "معرض الحرم الجامعي"
    },
    "© 2026 Karadeniz Teknik Üniversitesi — Web Tasarımı Dersi Modern Prototipi": {
        "en": "© 2026 Karadeniz Technical University — Web Design Course Modern Prototype",
        "ar": "© 2026 جامعة البحر الأسود التقنية — النموذج الحديث لمقرر تصميم الويب"
    },
    "KTÜ MENÜ": {
        "en": "KTU MENU",
        "ar": "قائمة الجامعة"
    },
    "Site İçi Arama": {
        "en": "Site Search",
        "ar": "البحث في الموقع"
    },
    "Üniversite Menüsü": {
        "en": "University Menu",
        "ar": "قائمة الجامعة الرسمية"
    },
    "Ana Sayfalar": {
        "en": "Main Pages",
        "ar": "الصفحات الرئيسية"
    },
    "Ana Sayfa Bölümleri": {
        "en": "Homepage Sections",
        "ar": "أقسام الصفحة الرئيسية"
    },
    "KTÜ Dijital Servisler": {
        "en": "KTU Digital Services",
        "ar": "الخدمات الرقمية للجامعة"
    },
    "← Geri": {
        "en": "← Back",
        "ar": "← رجوع"
    },
    "KTÜ Akıllı Site İçi Arama": {
        "en": "KTU Smart Site Search",
        "ar": "البحث الذكي في موقع الجامعة"
    },
    "Tüm Menü & Birimler": {
        "en": "All Menus & Units",
        "ar": "جميع القوائم والوحدات"
    },
    "Gezin": {
        "en": "Navigate",
        "ar": "التنقل"
    },
    "Aç": {
        "en": "Open",
        "ar": "فتح"
    },
    "Kapat": {
        "en": "Close",
        "ar": "إغلاق"
    },
    "Kısayol:": {
        "en": "Shortcut:",
        "ar": "الاختصار:"
    },
    "KTÜ Başvuru Kanalları": {
        "en": "KTU Application Channels",
        "ar": "قنوات التقديم للجامعة"
    },
    "Önlisans & Lisans (YKS)": {
        "en": "Associate & Undergraduate (YKS)",
        "ar": "الدبلوم والبكالوريوس (YKS)"
    },
    "ÖSYM yerleştirme sonuçlarının ardından e-Devlet üzerinden çevrimiçi kayıt.": {
        "en": "Online registration via e-Devlet following OSYM placement results.",
        "ar": "التسجيل الإلكتروني عبر بوابة الحكومة الإلكترونية بعد نتائج القبول."
    },
    "Lisansüstü (Yüksek Lisans / Doktora)": {
        "en": "Graduate (Master's / PhD)",
        "ar": "الدراسات العليا (ماجستير / دكتوراه)"
    },
    "Fen, Sosyal, Sağlık ve Deniz Bilimleri Enstitüleri çevrimiçi başvuru portalı.": {
        "en": "Online application portal for Science, Social, Health and Marine Sciences Institutes.",
        "ar": "بوابة التقديم الإلكترونية لمعاهد العلوم والعلوم الاجتماعية والصحية والبحرية."
    },
    "Uluslararası Öğrenci (KTÜ-YÖS)": {
        "en": "International Students (KTU-YOS)",
        "ar": "الطلاب الدوليون (KTÜ-YÖS)"
    },
    "Dış İlişkiler Koordinatörlüğü üzerinden TR-YÖS ve uluslararası diploma başvuruları.": {
        "en": "TR-YOS and international diploma applications via the International Relations Office.",
        "ar": "تقديم طلبات TR-YÖS والشهادات الدولية عبر مكتب العلاقات الدولية."
    },
    "Tüm Programları İncele →": {
        "en": "Explore All Programs →",
        "ar": "استعراض جميع البرامج ←"
    },
    "DETAY": {
        "en": "DETAILS",
        "ar": "التفاصيل"
    },
    "KTÜ'YÜ KEŞFET ↓": {
        "en": "EXPLORE KTU ↓",
        "ar": "استكشف الجامعة ↓"
    },
    "ARAŞTIRMA ÜNİVERSİTESİ VİZYONU": {
        "en": "RESEARCH UNIVERSITY VISION",
        "ar": "رؤية الجامعة البحثية"
    },
    "Bilim & Teknoloji": {
        "en": "Science & Technology",
        "ar": "العلم والتكنولوجيا"
    },
    "Geleceği Şekillendirir.": {
        "en": "Shapes the Future.",
        "ar": "يصنعان المستقبل."
    },
    "Trabzon Kanuni Yerleşkesi'nde 70 yılı aşan köklü teknik miras, güçlü araştırma merkezleri ve uluslararası iş birlikleriyle bilimin öncüsü.": {
        "en": "A pioneer of science at Trabzon Kanuni Campus with over 70 years of technical heritage, strong research centers, and international collaborations.",
        "ar": "رائدة العلم في حرم القانوني بطرابزون بإرث تقني يتجاوز 70 عاماً ومراكز بحثية قوية وشراكات دولية."
    },
    "GÜNCEL KAMPÜS BASINI": {
        "en": "CAMPUS PRESS",
        "ar": "أخبار الحرم الجامعي"
    },
    "Bilim, teknoloji ve kampüsten öne çıkan gelişmeler": {
        "en": "Highlights from science, technology, and campus life",
        "ar": "أبرز المستجدات من العلوم والتكنولوجيا والحياة الجامعية"
    },
    "RESMİ İLAN & BİLGİLENDİRME": {
        "en": "OFFICIAL NOTICES",
        "ar": "الإعلانات والتنبيهات الرسمية"
    },
    "Resmi birim renk kodlu güncel akademik ve idari duyurular": {
        "en": "Up-to-date academic and administrative notices color-coded by unit",
        "ar": "إعلانات أكاديمية وإدارية محدثة مصنفة بألوان الوحدات الرسمية"
    },
    "KÜLTÜR, BİLİM & KARİYER TAKVİMİ": {
        "en": "CULTURE, SCIENCE & CAREER CALENDAR",
        "ar": "تقويم الثقافة والعلم والمهنة"
    },
    "Yaklaşan konferans, zirve, sergi ve kampüs etkinlikleri": {
        "en": "Upcoming conferences, summits, exhibitions, and campus events",
        "ar": "المؤتمرات والقمم والمعارض والفعاليات الجامعية القادمة"
    },
    "STRATEJİK AR-GE": {
        "en": "STRATEGIC R&D",
        "ar": "البحث والتطوير الاستراتيجي"
    },
    "Odak & Araştırma Alanları": {
        "en": "Focus & Research Areas",
        "ar": "مجالات التركيز والبحث"
    },
    "Mühendislik & Teknoloji": {
        "en": "Engineering & Technology",
        "ar": "الهندسة والتكنولوجيا"
    },
    "Deniz & Doğa Bilimleri": {
        "en": "Marine & Natural Sciences",
        "ar": "علوم البحار والطبيعة"
    },
    "Sağlık & Yaşam Bilimleri": {
        "en": "Health & Life Sciences",
        "ar": "علوم الصحة والحياة"
    },
    "AKADEMİK BİRİMLER": {
        "en": "ACADEMIC UNITS",
        "ar": "الوحدات الأكاديمية"
    },
    "Fakülteler Vitrini": {
        "en": "Faculties Showcase",
        "ar": "دليل الكليات"
    },
    "Tüm Programları Filtrele →": {
        "en": "Filter All Programs →",
        "ar": "تصفية جميع البرامج ←"
    },
    "GÜNCEL RESMİ İSTATİSTİKLER": {
        "en": "OFFICIAL STATISTICS",
        "ar": "الإحصاءات الرسمية المحدثة"
    },
    "Öğrenci": {
        "en": "Students",
        "ar": "طالب وطالبة"
    },
    "Mezun": {
        "en": "Alumni",
        "ar": "خريج وخريجة"
    },
    "Akademik Personel": {
        "en": "Academic Staff",
        "ar": "عضو هيئة تدريس"
    },
    "İdari Personel": {
        "en": "Administrative Staff",
        "ar": "موظف إداري"
    },
    "Aktif Program": {
        "en": "Active Programs",
        "ar": "برنامج نشط"
    },
    "Akredite Birim": {
        "en": "Accredited Units",
        "ar": "وحدة معتمدة"
    },
    "Öğretim Üyesi Başına Öğrenci": {
        "en": "Students per Faculty",
        "ar": "طالب لكل عضو هيئة تدريس"
    },
    "Kütüphane Kaynağı": {
        "en": "Library Resources",
        "ar": "مصدر مكتبي"
    },
    "KAMPÜSTE YAŞAM": {
        "en": "CAMPUS LIFE",
        "ar": "الحياة في الحرم"
    },
    "Kanuni Yerleşkesi Galerisi": {
        "en": "Kanuni Campus Gallery",
        "ar": "معرض حرم القانوني"
    },
    "KURUMSAL MİRAS • 1955": {
        "en": "INSTITUTIONAL HERITAGE • 1955",
        "ar": "الإرث المؤسسي • 1955"
    },
    "20 Mayıs 1955 tarihinde 6594 sayılı kanunla kurulan Karadeniz Teknik Üniversitesi, Türkiye’nin dördüncü, Ankara ve İstanbul dışında Anadolu’da kurulan ilk teknik üniversitesidir.": {
        "en": "Founded on May 20, 1955 by Law No. 6594, Karadeniz Technical University is Türkiye's fourth university and the first technical university established in Anatolia outside Ankara and Istanbul.",
        "ar": "تأسست جامعة البحر الأسود التقنية في 20 مايو 1955 بموجب القانون رقم 6594، وهي رابع جامعة في تركيا وأول جامعة تقنية تُنشأ في الأناضول خارج أنقرة وإسطنبول."
    },
    "KÖKLÜ GEÇMİŞ": {
        "en": "DEEP-ROOTED PAST",
        "ar": "ماضٍ عريق"
    },
    "1955’ten Günümüze Kilometre Taşları": {
        "en": "Milestones from 1955 to Today",
        "ar": "محطات تاريخية منذ 1955 حتى اليوم"
    },
    "Kuruluş Kanunu": {
        "en": "Founding Law",
        "ar": "قانون التأسيس"
    },
    "20 Mayıs 1955’te 6594 sayılı kanunla Türkiye’nin dördüncü, Anadolu’nun ilk teknik üniversitesi olarak Trabzon’da kuruldu.": {
        "en": "Established in Trabzon on May 20, 1955 by Law No. 6594 as Türkiye's fourth university and Anatolia's first technical university.",
        "ar": "تأسست في طرابزون بتاريخ 20 مايو 1955 بموجب القانون رقم 6594 كرابع جامعة في تركيا وأول جامعة تقنية في الأناضول."
    },
    "İlk Açılış Töreni": {
        "en": "First Opening Ceremony",
        "ar": "حفل الافتتاح الأول"
    },
    "2 Aralık 1963 tarihinde ilk açılış töreni gerçekleştirilerek eğitim-öğretim faaliyetlerine fiilen başlandı.": {
        "en": "Academic education officially commenced with the first opening ceremony held on December 2, 1963.",
        "ar": "أُقيم حفل الافتتاح الأول في 2 ديسمبر 1963 لتبدأ الأنشطة التعليمية والأكاديمية فعلياً."
    },
    "KTÜ Amblemi": {
        "en": "KTU Emblem",
        "ar": "شعار الجامعة"
    },
    "Evren, insan ve bilimi simgeleyen KTÜ ambleminin ilk örneği 1968 yılında ilk mezunlara rozet olarak takdim edildi.": {
        "en": "The first version of the KTU emblem, symbolizing the universe, humanity, and science, was presented as badges to the first graduates in 1968.",
        "ar": "قُدّمت النسخة الأولى من شعار الجامعة الذي يرمز للكون والإنسان والعلم كشارات لأول دفعة خريجين عام 1968."
    },
    "2015 – Günümüz": {
        "en": "2015 – Present",
        "ar": "2015 – الحاضر"
    },
    "Modern Araştırma Üniversitesi": {
        "en": "Modern Research University",
        "ar": "جامعة بحثية حديثة"
    },
    "2015’te güncellenen amblemi, 12 fakültesi, 264 aktif programı ve 267 bini aşan mezunuyla uluslararası alanda büyümesini sürdürüyor.": {
        "en": "With its refreshed 2015 emblem, 12 faculties, 264 active programs, and over 267,000 alumni, KTU continues to grow internationally.",
        "ar": "بشعارها المحدث عام 2015 و12 كلية و264 برنامجاً نشطاً وأكثر من 267 ألف خريج، تواصل الجامعة نموها الدولي."
    },
    "KURUMSAL VİZYON & DEĞERLER": {
        "en": "INSTITUTIONAL VISION & VALUES",
        "ar": "الرؤية والقيم المؤسسية"
    },
    "Köklü Geçmişten Evrensel Bilime": {
        "en": "From Deep Heritage to Universal Science",
        "ar": "من إرث عريق إلى علم عالمي"
    },
    "“Türkiye’de kurulan dördüncü üniversite olarak köklü bir geçmişi ve bilgi birikimi ile evrensel değerlere sahip çıkan, insan haklarına saygı gösteren ve hukukun üstünlüğünü gözeten Üniversitemiz; eğitim, öğretim, araştırma-geliştirme ve toplumsal hizmet alanlarında etkin, verimli ve rekabetçi olmayı, süreç odaklı hizmet ve sürekli kalite iyileştirmeyi benimsemiştir.”": {
        "en": "“As the fourth university established in Türkiye, with its deep-rooted history and knowledge base, our University upholds universal values, respects human rights, and observes the rule of law; embracing effectiveness, efficiency, competitiveness, process-oriented service, and continuous quality improvement in education, R&D, and community service.”",
        "ar": "«بصفتها رابع جامعة تأسست في تركيا، وبإرثها العريق ورصيدها المعرفي، تتبنى جامعتنا القيم العالمية واحترام حقوق الإنسان وسيادة القانون؛ وتسعى إلى الفاعلية والكفاءة والتنافسية والخدمة الموجهة بالعمليات والتحسين المستمر للجودة في التعليم والبحث والتطوير وخدمة المجتمع.»"
    },
    "Karadeniz Teknik Üniversitesi Kurumsal İlkeleri": {
        "en": "Karadeniz Technical University Institutional Principles",
        "ar": "المبادئ المؤسسية لجامعة البحر الأسود التقنية"
    },
    "1968’DEN BUGÜNE": {
        "en": "SINCE 1968",
        "ar": "منذ 1968 وحتى اليوم"
    },
    "Amblemimizin Anlamı": {
        "en": "Meaning of Our Emblem",
        "ar": "دلالة شعارنا"
    },
    "Prof. Dr. Halis Duman’ın 1975 yılında yayımlanan kitabında aktarıldığı üzere KTÜ ambleminin dışındaki yuvarlak çember": {
        "en": "As recorded in Prof. Dr. Halis Duman's 1975 book, the outer circular ring of the KTU emblem represents",
        "ar": "كما ورد في كتاب البروفيسور خالص دومان الصادر عام 1975، فإن الحلقة الدائرية الخارجية لشعار الجامعة تمثل"
    },
    "evreni": {
        "en": "the universe",
        "ar": "الكون"
    },
    ", alt kısımdan merkeze doğru yükselen iki dikey kolundan biri": {
        "en": ", while one of the two vertical arms rising toward the center represents",
        "ar": "، بينما يمثل أحد الذراعين العموديين الصاعدين نحو المركز"
    },
    "insanı": {
        "en": "humanity",
        "ar": "الإنسان"
    },
    ", diğeri ise": {
        "en": ", and the other represents",
        "ar": "، ويمثل الآخر"
    },
    "bilimi": {
        "en": "science",
        "ar": "العلم"
    },
    "temsil eder.": {
        "en": ".",
        "ar": "."
    },
    "1968 yılında ilk mezunlara rozet olarak verilmesiyle kullanılmaya başlanan amblem, 2015’te çağdaş geometrik oranlarına kavuşmuş; 14.05.2020 tarih ve 308 sayılı Senato kararıyla resmî kurumsal kimlik standardına bağlanmıştır.": {
        "en": "First used in 1968 as badges for the inaugural graduates, the emblem attained its modern geometric proportions in 2015 and was formalized as the official corporate identity standard by Senate Decision No. 308 on May 14, 2020.",
        "ar": "بدأ استخدام الشعار عام 1968 كشارات لأول الخريجين، واكتسب أبعاده الهندسية المعاصرة عام 2015؛ وأصبح معياراً رسمياً للهوية المؤسسية بقرار مجلس الجامعة رقم 308 بتاريخ 14.05.2020."
    },
    "Kurumsal Kimlik Rehberi": {
        "en": "Corporate Identity Guide",
        "ar": "دليل الهوية المؤسسية"
    },
    "KANUNİ YERLEŞKESİ": {
        "en": "KANUNI CAMPUS",
        "ar": "حرم القانوني"
    },
    "Rakamlarla KTÜ & Kampüsümüz": {
        "en": "KTU in Figures & Our Campus",
        "ar": "الجامعة بالأرقام وحرمنا الجامعي"
    },
    "Akademik Programları İncele →": {
        "en": "Explore Academic Programs →",
        "ar": "استعراض البرامج الأكاديمية ←"
    },
    "Kuruluş Yılı": {
        "en": "Founded",
        "ar": "سنة التأسيس"
    },
    "Fakülte": {
        "en": "Faculties",
        "ar": "كلية"
    },
    "AKADEMİK PROGRAM ARAMA": {
        "en": "ACADEMIC PROGRAM SEARCH",
        "ar": "البحث في البرامج الأكاديمية"
    },
    "Karadeniz Teknik Üniversitesi fakülte, enstitü ve meslek yüksekokullarında yer alan güncel programları anlık olarak arayın ve filtreleyin.": {
        "en": "Instantly search and filter current programs across Karadeniz Technical University faculties, institutes, and vocational schools.",
        "ar": "ابحث وصفِّ البرامج الأكاديمية الحالية في كليات ومعاهد ومدارس جامعة البحر الأسود التقنية بشكل فوري."
    },
    "Detay için karta tıklayın": {
        "en": "Click a card for details",
        "ar": "انقر على البطاقة لعرض التفاصيل"
    },
    "KANUNİ YERLEŞKESİ • TRABZON": {
        "en": "KANUNI CAMPUS • TRABZON",
        "ar": "حرم القانوني • طرابزون"
    },
    "İletişim & Sıkça Sorulan Sorular": {
        "en": "Contact & Frequently Asked Questions",
        "ar": "التواصل والأسئلة الشائعة"
    },
    "Üniversitemiz yerleşke konumu, resmi iletişim kanalları ve aday/mevcut öğrencilerin en çok merak ettiği sorular.": {
        "en": "Campus location, official contact channels, and answers to the most frequently asked questions from prospective and current students.",
        "ar": "موقع الحرم الجامعي وقنوات التواصل الرسمية وإجابات أكثر الأسئلة شيوعاً للطلاب المرشحين والحاليين."
    },
    "Rektörlük İletişim Bilgileri": {
        "en": "Rectorate Contact Information",
        "ar": "بيانات التواصل مع رئاسة الجامعة"
    },
    "Adres:": {
        "en": "Address:",
        "ar": "العنوان:"
    },
    "Karadeniz Teknik Üniversitesi Kanuni Yerleşkesi, 61080 Ortahisar / Trabzon / TÜRKİYE": {
        "en": "Karadeniz Technical University Kanuni Campus, 61080 Ortahisar / Trabzon / TÜRKIYE",
        "ar": "جامعة البحر الأسود التقنية، حرم القانوني، 61080 أورتاهيسار / طرابزون / تركيا"
    },
    "Telefon:": {
        "en": "Phone:",
        "ar": "الهاتف:"
    },
    "Faks:": {
        "en": "Fax:",
        "ar": "الفاكس:"
    },
    "E-Posta:": {
        "en": "Email:",
        "ar": "البريد الإلكتروني:"
    },
    "Web:": {
        "en": "Web:",
        "ar": "الموقع:"
    },
    "Bize Mesaj Gönderin": {
        "en": "Send Us a Message",
        "ar": "أرسل لنا رسالة"
    },
    "Ad Soyad": {
        "en": "Full Name",
        "ar": "الاسم الكامل"
    },
    "E-Posta": {
        "en": "Email",
        "ar": "البريد الإلكتروني"
    },
    "Konu": {
        "en": "Subject",
        "ar": "الموضوع"
    },
    "Öğrenci İşleri & Kayıt": {
        "en": "Student Affairs & Registration",
        "ar": "شؤون الطلاب والتسجيل"
    },
    "Akademik Programlar": {
        "en": "Academic Programs",
        "ar": "البرامج الأكاديمية"
    },
    "Kampüs Ziyareti & Tanıtım": {
        "en": "Campus Visit & Tour",
        "ar": "زيارة الحرم والتعريف"
    },
    "Diğer Kurumsal Talepler": {
        "en": "Other Institutional Inquiries",
        "ar": "طلبات مؤسسية أخرى"
    },
    "Mesajınız": {
        "en": "Your Message",
        "ar": "رسالتك"
    },
    "Mesajı Gönder": {
        "en": "Send Message",
        "ar": "إرسال الرسالة"
    },
    "Sıkça Sorulan Sorular (SSS)": {
        "en": "Frequently Asked Questions (FAQ)",
        "ar": "الأسئلة الشائعة"
    },
    "KONUM & ULAŞIM": {
        "en": "LOCATION & ACCESS",
        "ar": "الموقع والوصول"
    },
    "Kanuni Yerleşkesi Haritası": {
        "en": "Kanuni Campus Map",
        "ar": "خريطة حرم القانوني"
    },
    "Google Maps’te Aç ↗": {
        "en": "Open in Google Maps ↗",
        "ar": "فتح في خرائط Google ↗"
    },
    "ŞEHİR MERKEZİ": {
        "en": "CITY CENTER",
        "ar": "وسط المدينة"
    },
    "Trabzon Meydan": {
        "en": "Trabzon Meydan Square",
        "ar": "ميدان طرابزون"
    },
    "Meydan’dan hareket eden KTÜ ve sahil güzergâhı dolmuşları ile belediye otobüsleriyle yaklaşık 10–15 dakika.": {
        "en": "Approx. 10–15 minutes via KTU and coastal minibuses or municipal buses departing from Meydan.",
        "ar": "حوالي 10 إلى 15 دقيقة عبر الحافلات البلدية والميني باص المتجهة إلى الجامعة من الميدان."
    },
    "HAVA ULAŞIMI": {
        "en": "AIRPORT ACCESS",
        "ar": "الوصول من المطار"
    },
    "Trabzon Havalimanı": {
        "en": "Trabzon Airport",
        "ar": "مطار طرابزون"
    },
    "Kanuni Yerleşkesi’ne komşu konumdaki havalimanından kampüs ana kapılarına birkaç dakika içinde ulaşım sağlanır.": {
        "en": "Located adjacent to Kanuni Campus, reaching the main campus gates takes only a few minutes.",
        "ar": "يقع المطار بمحاذاة حرم القانوني ويمكن الوصول إلى بوابات الحرم الرئيسية خلال دقائق معدودة."
    },
    "KAMPÜS KAPILARI": {
        "en": "CAMPUS GATES",
        "ar": "بوابات الحرم"
    },
    "A Kapısı, C Kapısı & Farabi": {
        "en": "Gate A, Gate C & Farabi Gate",
        "ar": "البوابة A والبوابة C وبوابة الفارابي"
    },
    "Sahil yolundan A ve C kapıları, hastane ve üst yerleşke güzergâhından Farabi kapısı ziyaretçilere açıktır.": {
        "en": "Gates A and C are accessible from the coastal road; Farabi Gate serves the hospital and upper campus.",
        "ar": "البوابتان A و C مفتوحتان من الطريق الساحلي، وبوابة الفارابي من جهة المستشفى والحرم العلوي."
    },
    "Bölüm, fakülte, BYS, YBS, UYGAR, hastane, kütüphane, menü ara...": {
        "en": "Search departments, faculties, BYS, MIS, hospital, library, menu...",
        "ar": "ابحث عن الأقسام، الكليات، المستشفى، المكتبة، الخدمات..."
    },
    "Bölüm, fakülte veya puan türü ara (örn: Bilgisayar, YBS, Tıp)...": {
        "en": "Search department, faculty, or score type (e.g. Computer, MIS, Medicine)...",
        "ar": "ابحث عن القسم أو الكلية أو نوع القبول (مثل: الحاسوب، الطب)..."
    },
    "Adınız Soyadınız": {
        "en": "Your Full Name",
        "ar": "الاسم واللقب"
    },
    "ornek@ktu.edu.tr": {
        "en": "example@ktu.edu.tr",
        "ar": "example@ktu.edu.tr"
    },
    "Talebinizi kısaca yazınız...": {
        "en": "Briefly describe your request...",
        "ar": "اكتب طلبك باختصار..."
    }
};

const I18N_UI = {
    "tr": {
        "langLabel": "DİLLER",
        "readMore": "DETAYI OKU →",
        "noticeDetail": "DUYURU DETAYI →",
        "deptsCount": "Bölüm/Alan",
        "detailAndWeb": "DETAY & WEB →",
        "slide": "SLAYT",
        "detailShort": "DETAY →",
        "degree": "DERECE",
        "scoreType": "PUAN TÜRÜ",
        "langOfEdu": "EĞİTİM DİLİ",
        "progDesc": "Karadeniz Teknik Üniversitesi {faculty} bünyesinde yer alan {name} programı, güncel müfredatı, laboratuvar altyapısı ve Erasmus+ değişim anlaşmalarıyla uluslararası standartlarda eğitim sunmaktadır.",
        "facWebsite": "{name} Web Sitesi ↗",
        "unitCode": "BİRİM KODU",
        "duration": "EĞİTİM SÜRESİ",
        "accreditation": "AKREDİTASYON",
        "highlightsTitle": "Öne Çıkan Özellikler",
        "deptsTitle": "Bölümler & Lisans Programları ({count})",
        "goFacWeb": "Fakülte Web Sitesine Git ↗",
        "filterProgs": "Programları Filtrele ({count}) →",
        "facultyBadge": "FAKÜLTE",
        "faqModalTitle": "SIKÇA SORULAN SORULAR",
        "faqAllLink": "İletişim & Tüm SSS’ler →",
        "groupAll": "Tümü",
        "groupFac": "Fakülteler",
        "groupInst": "Enstitüler",
        "groupMyo": "MYO",
        "progsListed": "{count} Program Listeleniyor",
        "progsListedFac": "{fac} — {count} Program Listeleniyor",
        "facPill": "Fakülte: {name} ({code})",
        "noProgsTitle": "Eşleşen program bulunamadı",
        "noProgsDesc": "Arama kelimesini değiştirebilir veya filtreleri sıfırlayarak tüm KTÜ programlarını görebilirsiniz.",
        "resetFilters": "Filtreleri Sıfırla",
        "msgReceivedTitle": "Mesajınız Alındı",
        "msgReceivedBody": "Teşekkürler <strong>{name}</strong>, \"<strong>{topic}</strong>\" konulu mesajınız KTÜ İletişim Birimine iletildi. Dilerseniz <a href=\"{href}\" class=\"underline-link font-bold\">e-posta uygulamanızla doğrudan information@ktu.edu.tr adresine de gönderebilirsiniz</a>.",
        "msgToast": "Teşekkürler {name}, mesajınız KTÜ İletişim Birimine iletildi.",
        "recentSearches": "Son Aramalar",
        "popularSearches": "Popüler & Hızlı Aramalar",
        "searchIndexNote": "Toplam <span class=\"text-ktu-navy font-extrabold\">{count}</span> kayıt taranıyor: tüm üniversite menüsü, fakülteler, programlar, dijital servisler, haberler, duyurular, etkinlikler ve SSS.",
        "resultsFound": "{count} sonuç bulundu{fuzzy}",
        "fuzzyTag": " (yakın eşleşme)",
        "top20Note": "En alakalı ilk 20 sonuç gösteriliyor",
        "noResultsTitle": "“{q}” için sonuç bulunamadı.",
        "noResultsHint": "Daha kısa bir kelime deneyebilir veya aşağıdan hızlı seçim yapabilirsiniz.",
        "catAll": "Tümü",
        "catMenu": "Üniversite Menüsü",
        "catAkademik": "Akademik & Program",
        "catServis": "Dijital Servisler",
        "catGuncel": "Güncel",
        "catSayfa": "Sayfa & SSS",
        "playVideo": "Videoyu oynat",
        "pauseVideo": "Videoyu duraklat",
        "langChangedToast": "Dil Türkçe olarak değiştirildi.",
        "serviceBadge": "DİJİTAL SERVİS",
        "programBadge": "PROGRAM",
        "newsBadge": "HABER",
        "noticeBadge": "DUYURU",
        "eventBadge": "ETKİNLİK",
        "pageBadge": "SAYFA",
        "faqBadge": "SSS",
        "intlSiteTitle": "KTU English Website (International)",
        "intlSiteSub": "Üniversite Menüsü › INTERNATIONAL"
    },
    "en": {
        "langLabel": "EN",
        "readMore": "READ MORE →",
        "noticeDetail": "VIEW NOTICE →",
        "deptsCount": "Depts/Fields",
        "detailAndWeb": "DETAILS & WEB →",
        "slide": "SLIDE",
        "detailShort": "DETAILS →",
        "degree": "DEGREE",
        "scoreType": "SCORE TYPE",
        "langOfEdu": "LANGUAGE",
        "progDesc": "Offered by {faculty} at Karadeniz Technical University, the {name} program delivers international-standard education with modern curricula, laboratory infrastructure, and Erasmus+ exchange opportunities.",
        "facWebsite": "{name} Website ↗",
        "unitCode": "UNIT CODE",
        "duration": "DURATION",
        "accreditation": "ACCREDITATION",
        "highlightsTitle": "Key Highlights",
        "deptsTitle": "Departments & Programs ({count})",
        "goFacWeb": "Visit Faculty Website ↗",
        "filterProgs": "Filter Programs ({count}) →",
        "facultyBadge": "FACULTY",
        "faqModalTitle": "FREQUENTLY ASKED QUESTIONS",
        "faqAllLink": "Contact & All FAQs →",
        "groupAll": "All",
        "groupFac": "Faculties",
        "groupInst": "Institutes",
        "groupMyo": "Vocational",
        "progsListed": "{count} Programs Listed",
        "progsListedFac": "{fac} — {count} Programs Listed",
        "facPill": "Faculty: {name} ({code})",
        "noProgsTitle": "No matching programs found",
        "noProgsDesc": "Try changing your search keyword or reset filters to view all KTU programs.",
        "resetFilters": "Reset Filters",
        "msgReceivedTitle": "Message Received",
        "msgReceivedBody": "Thank you <strong>{name}</strong>, your message regarding \"<strong>{topic}</strong>\" has been forwarded to the KTU Communications Office. You may also <a href=\"{href}\" class=\"underline-link font-bold\">send it directly to information@ktu.edu.tr via your email app</a>.",
        "msgToast": "Thank you {name}, your message has been sent to KTU.",
        "recentSearches": "Recent Searches",
        "popularSearches": "Popular & Quick Searches",
        "searchIndexNote": "Searching <span class=\"text-ktu-navy font-extrabold\">{count}</span> records across menus, faculties, programs, digital services, news, notices, events, and FAQs.",
        "resultsFound": "{count} results found{fuzzy}",
        "fuzzyTag": " (close match)",
        "top20Note": "Showing top 20 most relevant results",
        "noResultsTitle": "No results found for “{q}”.",
        "noResultsHint": "Try a shorter keyword or pick one of the quick options below.",
        "catAll": "All",
        "catMenu": "University Menu",
        "catAkademik": "Academic & Programs",
        "catServis": "Digital Services",
        "catGuncel": "Latest",
        "catSayfa": "Pages & FAQ",
        "playVideo": "Play video",
        "pauseVideo": "Pause video",
        "langChangedToast": "Language switched to English.",
        "serviceBadge": "DIGITAL SERVICE",
        "programBadge": "PROGRAM",
        "newsBadge": "NEWS",
        "noticeBadge": "NOTICE",
        "eventBadge": "EVENT",
        "pageBadge": "PAGE",
        "faqBadge": "FAQ",
        "intlSiteTitle": "KTU English Website (International)",
        "intlSiteSub": "University Menu › INTERNATIONAL"
    },
    "ar": {
        "langLabel": "AR",
        "readMore": "اقرأ المزيد ←",
        "noticeDetail": "تفاصيل الإعلان ←",
        "deptsCount": "أقسام/تخصصات",
        "detailAndWeb": "التفاصيل والموقع ←",
        "slide": "شريحة",
        "detailShort": "التفاصيل ←",
        "degree": "الدرجة",
        "scoreType": "نوع القبول",
        "langOfEdu": "لغة الدراسة",
        "progDesc": "يقدم برنامج {name} التابع لكلية {faculty} في جامعة البحر الأسود التقنية تعليماً بمعايير دولية ومناهج حديثة ومختبرات متطورة وبرامج تبادل إيراسموس+.",
        "facWebsite": "موقع {name} ↗",
        "unitCode": "رمز الوحدة",
        "duration": "مدة الدراسة",
        "accreditation": "الاعتماد",
        "highlightsTitle": "أبرز المزايا",
        "deptsTitle": "الأقسام وبرامج البكالوريوس ({count})",
        "goFacWeb": "زيارة موقع الكلية ↗",
        "filterProgs": "تصفية البرامج ({count}) ←",
        "facultyBadge": "كلية",
        "faqModalTitle": "الأسئلة الشائعة",
        "faqAllLink": "التواصل وجميع الأسئلة الشائعة ←",
        "groupAll": "الكل",
        "groupFac": "الكليات",
        "groupInst": "المعاهد",
        "groupMyo": "المدارس المهنية",
        "progsListed": "عرض {count} برنامج",
        "progsListedFac": "{fac} — عرض {count} برنامج",
        "facPill": "الكلية: {name} ({code})",
        "noProgsTitle": "لم يتم العثور على برامج مطابقة",
        "noProgsDesc": "يمكنك تغيير كلمة البحث أو إعادة تعيين الفلاتر لعرض جميع برامج الجامعة.",
        "resetFilters": "إعادة تعيين الفلاتر",
        "msgReceivedTitle": "تم استلام رسالتك",
        "msgReceivedBody": "شكراً لك <strong>{name}</strong>، تم إرسال رسالتك حول \"<strong>{topic}</strong>\" إلى وحدة التواصل بالجامعة. يمكنك أيضاً <a href=\"{href}\" class=\"underline-link font-bold\">إرسالها مباشرة إلى information@ktu.edu.tr عبر تطبيق البريد</a>.",
        "msgToast": "شكراً لك {name}، تم إرسال رسالتك بنجاح.",
        "recentSearches": "عمليات البحث الأخيرة",
        "popularSearches": "عمليات البحث الشائعة والسريعة",
        "searchIndexNote": "يتم البحث في <span class=\"text-ktu-navy font-extrabold\">{count}</span> سجلاً: القوائم، الكليات، البرامج، الخدمات الرقمية، الأخبار، الإعلانات، الفعاليات والأسئلة الشائعة.",
        "resultsFound": "تم العثور على {count} نتيجة{fuzzy}",
        "fuzzyTag": " (تطابق تقريبي)",
        "top20Note": "عرض أبرز 20 نتيجة مطابقة",
        "noResultsTitle": "لم يتم العثور على نتائج لـ “{q}”.",
        "noResultsHint": "جرّب كلمة أقصر أو اختر من الاقتراحات السريعة أدناه.",
        "catAll": "الكل",
        "catMenu": "قائمة الجامعة",
        "catAkademik": "أكاديمي وبرامج",
        "catServis": "خدمات رقمية",
        "catGuncel": "الأحدث",
        "catSayfa": "صفحات وأسئلة",
        "playVideo": "تشغيل الفيديو",
        "pauseVideo": "إيقاف الفيديو مؤقتاً",
        "langChangedToast": "تم تغيير اللغة إلى العربية.",
        "serviceBadge": "خدمة رقمية",
        "programBadge": "برنامج",
        "newsBadge": "خبر",
        "noticeBadge": "إعلان",
        "eventBadge": "فعالية",
        "pageBadge": "صفحة",
        "faqBadge": "سؤال شائع",
        "intlSiteTitle": "الموقع الإنجليزي للجامعة (الدولي)",
        "intlSiteSub": "قائمة الجامعة › الدولي"
    }
};

const I18N_DATA = {
    "en": {
        "NEWS_DATA": {
            "haberler": [
                {
                    "tag": "RESEARCH",
                    "date": "December 01, 2026",
                    "title": "KTU AI and Autonomous Systems Lab Launches New Maritime Project",
                    "summary": "Funded by TÜBITAK 1001, the project develops smart sensor fusion for Black Sea maritime transport.",
                    "body": "Conducted jointly by the Faculty of Engineering and BAUM researchers, the project will produce real-time route optimization and radar fusion algorithms for domestic autonomous marine vehicles."
                },
                {
                    "tag": "ACHIEVEMENT",
                    "date": "November 28, 2026",
                    "title": "KTU Student Teams Win Three Awards at TEKNOFEST Finals",
                    "summary": "Our UAV, Rocket, and Electric Vehicle teams returned to Trabzon with top national rankings.",
                    "body": "Four student teams prepared in the Kanuni Campus Project Production Center workshops earned awards across design and performance categories."
                },
                {
                    "tag": "MARINE SCIENCES",
                    "date": "November 24, 2026",
                    "title": "Sürmene Faculty of Marine Sciences Publishes Black Sea Ecosystem Report",
                    "summary": "Data collected over 12 months aboard our research vessel was shared in international scientific journals.",
                    "body": "Examining biodiversity and climate change impacts along the Eastern Black Sea coast, the comprehensive report was presented to the European marine research consortium."
                },
                {
                    "tag": "HEALTH",
                    "date": "November 20, 2026",
                    "title": "Next-Generation Robotic Surgery Unit Opens at Farabi Hospital",
                    "summary": "High-precision surgical operations have begun at our hospital, the reference healthcare center of the Eastern Black Sea.",
                    "body": "Led by Faculty of Medicine professors, the robotic surgery training and practice unit delivers advanced healthcare technology to the region."
                }
            ],
            "duyurular": [
                {
                    "tag": "ACADEMIC CALENDAR",
                    "date": "December 01, 2026",
                    "title": "2026-2027 Fall Semester Final Exam Schedule Announced",
                    "summary": "End-of-term exam schedules for all faculties and vocational schools are now available on BYS.",
                    "body": "Students can view updated exam halls and times by logging into the Information Management System (BYS)."
                },
                {
                    "tag": "PROJECT & INTERNSHIP",
                    "date": "November 29, 2026",
                    "title": "FEAS Fall Capstone Project and Internship Presentation Schedule",
                    "summary": "Capstone project jury lists for Management Information Systems and Economics departments have been published.",
                    "body": "Senior students must submit end-of-term projects to department secretariats by December 15, 2026 at 17:00."
                },
                {
                    "tag": "GRADUATE",
                    "date": "November 27, 2026",
                    "title": "2026-2027 Spring Semester Graduate Application Guide",
                    "summary": "Master's and PhD quotas and ALES/YDS requirements for the Institute of Natural Sciences have been announced.",
                    "body": "Applicants may apply to up to two graduate departments through the online application portal."
                },
                {
                    "tag": "ERASMUS+",
                    "date": "November 25, 2026",
                    "title": "Erasmus+ Study and Traineeship Mobility Foreign Language Exam",
                    "summary": "School of Foreign Languages exam dates for spring mobility applications have been published.",
                    "body": "Language score thresholds and quota distributions managed by the International Relations Office are now available."
                },
                {
                    "tag": "SCHOLARSHIP & SUPPORT",
                    "date": "November 21, 2026",
                    "title": "Part-Time Student Employment Results Announced",
                    "summary": "The Department of Health, Culture and Sports published 2026-2027 part-time placement lists.",
                    "body": "Selected students must submit required documents to their assigned unit secretariats within 5 business days."
                },
                {
                    "tag": "DIGITAL SERVICE",
                    "date": "November 18, 2026",
                    "title": "Campus-Wide Eduroam Wi-Fi 6 Infrastructure Upgrade Completed",
                    "summary": "The Computer Sciences Research Center deployed new high-speed wireless access points across campus.",
                    "body": "High-bandwidth Eduroam connectivity is now active in Kanuni Campus classrooms and the Central Library using university email credentials."
                }
            ],
            "etkinlikler": [
                {
                    "month": "DEC",
                    "venue": "Prof. Dr. Osman Turan Congress Center",
                    "title": "Black Sea Artificial Intelligence and Data Science Summit",
                    "summary": "Industry leaders, data scientists, and academics gather for AI and digital transformation sessions.",
                    "body": "Co-organized by Management Information Systems and the Faculty of Engineering, the summit covers machine learning and data engineering."
                },
                {
                    "month": "DEC",
                    "venue": "Congress Center Foyer",
                    "title": "KTU Career Center Technology & Internship Days",
                    "summary": "HR teams from national defense, software, and energy firms will conduct one-on-one student interviews.",
                    "body": "CV workshops, technical interview simulations, and long-term internship applications will take place in the foyer area."
                },
                {
                    "month": "DEC",
                    "venue": "Faculty of Architecture Exhibition Hall",
                    "title": "Faculty of Architecture Fall Term Design Exhibition",
                    "summary": "Student projects on urban transformation, sustainable timber structures, and Black Sea architecture are on display.",
                    "body": "Studio models by Architecture, Interior Architecture, and Urban Planning students are open to all visitors."
                },
                {
                    "month": "DEC",
                    "venue": "Kanuni Campus Coastal Facilities",
                    "title": "Kanuni Campus Winter Run and Student Club Festival",
                    "summary": "A 4 km campus run and student club booths along the Coastal Facilities route.",
                    "body": "Co-hosted by the Physical Education Department and SKSDB, bringing together students and staff."
                }
            ]
        },
        "FOCUS_DATA": [
            {
                "badge": "ENGINEERING & TECHNOLOGY",
                "title": "Artificial Intelligence, Defense Technologies and Sustainable Infrastructure",
                "desc": "Our Computer, Software, Electrical-Electronics, Mechanical, and Civil Engineering departments lead industry-driven R&D projects with MERLAB and Trabzon Technopark.",
                "metrics": [
                    "45+ R&D Laboratories",
                    "Trabzon Technopark Collaboration",
                    "MÜDEK Accreditation"
                ]
            },
            {
                "badge": "MARINE & NATURAL SCIENCES",
                "title": "Black Sea Marine Ecosystem, Forestry and Climate Research",
                "desc": "Our Sürmene Marine Sciences and Forestry faculties lead international projects protecting Black Sea basin resources and supporting the blue economy.",
                "metrics": [
                    "Research Vessel Fleet",
                    "Black Sea Climate Monitoring",
                    "Biodiversity Bank"
                ]
            },
            {
                "badge": "HEALTH & LIFE SCIENCES",
                "title": "Pharmaceutical Technologies, Clinical Trials and Advanced Medicine",
                "desc": "Our Medicine, Dentistry, Pharmacy, Health Sciences faculties and ILAFAR center deliver high-impact health science research for the region and nation.",
                "metrics": [
                    "Farabi Research Hospital",
                    "ILAFAR Drug Center",
                    "Clinical Research Ethics Network"
                ]
            }
        ],
        "FACULTIES_DATA": [
            {
                "name": "Faculty of Engineering",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Computer, Software, AI & Data, Electrical-Electronics, Mechanical, Civil, and Industrial Engineering.",
                "desc": "Carrying KTU's founding technical legacy, the Faculty of Engineering ranks among Türkiye's leading engineering schools with strong labs, Trabzon Technopark ecosystem, and accredited programs.",
                "departments": [
                    "Computer Engineering",
                    "Electrical-Electronics Eng.",
                    "Industrial Engineering",
                    "Geomatics Engineering",
                    "Civil Engineering",
                    "Geological Engineering",
                    "Mining Engineering",
                    "Mechanical Engineering",
                    "Metallurgical & Materials Eng.",
                    "AI & Data Engineering (Eng.)",
                    "Software Engineering (Eng.)"
                ],
                "highlights": [
                    "MÜDEK-accredited undergraduate programs and English-medium options",
                    "Joint R&D projects with MERLAB, Project Production Center, and Trabzon Technopark",
                    "Active student teams in TEKNOFEST and international engineering competitions"
                ]
            },
            {
                "name": "Faculty of Architecture",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Studio-focused design education in Architecture, Interior Architecture, and Urban & Regional Planning.",
                "desc": "Continuing its tradition of design, urbanism, and conservation since 1963, the faculty trains creative architects and planners through workshops, galleries, and international studios.",
                "departments": [
                    "Architecture",
                    "Interior Architecture",
                    "Urban and Regional Planning"
                ],
                "highlights": [
                    "Strong design studio culture and model/digital fabrication labs",
                    "Research on Black Sea vernacular architecture, urban renewal, and sustainability",
                    "Distinguished record in national and international architectural competitions"
                ]
            },
            {
                "name": "Faculty of Economics and Administrative Sciences",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Management Information Systems, Economics, Business, Public Finance, Econometrics, and International Relations.",
                "desc": "Uniting economics, management, and digital information systems, FEAS prepares well-equipped professionals for both private industry and public institutions.",
                "departments": [
                    "Management Information Systems",
                    "Economics",
                    "Business Administration",
                    "Public Finance",
                    "Public Administration",
                    "International Relations",
                    "Econometrics",
                    "Labor Economics & Ind. Relations"
                ],
                "highlights": [
                    "MIS bridging IT and management, plus English International Relations",
                    "Erasmus+ exchange agreements and double major / minor opportunities",
                    "Career days, finance/data analytics labs, and active student clubs"
                ]
            },
            {
                "name": "Faculty of Medicine",
                "campus": "Kanuni Campus",
                "duration": "6 Years (MD)",
                "summary": "Integrated 6-year medical education with Farabi Hospital, simulation center, and advanced clinical research.",
                "desc": "Operating alongside Farabi Research Hospital, the Eastern Black Sea's reference healthcare center, the Faculty of Medicine trains skilled physicians through multidisciplinary clinics.",
                "departments": [
                    "Basic Medical Sciences",
                    "Internal Medical Sciences",
                    "Surgical Medical Sciences"
                ],
                "highlights": [
                    "Intensive hands-on clinical training at Farabi Research Hospital",
                    "Good Medical Practice Simulation Center and Clinical Research Center",
                    "Strong academic staff in undergraduate and specialty medical education"
                ]
            },
            {
                "name": "Faculty of Science",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Mathematics, Computer Science, Software Development, Physics, Chemistry, Biology, and Molecular Biology.",
                "desc": "Forming the basic-science backbone of the university, the Faculty of Science leads scientific output with strong international publications and next-generation computing programs.",
                "departments": [
                    "Computer Science",
                    "Software Development",
                    "Mathematics",
                    "Physics",
                    "Chemistry",
                    "Biology",
                    "Molecular Biology & Genetics"
                ],
                "highlights": [
                    "Computer Science and Software Development alongside core natural sciences",
                    "High faculty participation in TÜBITAK and international research grants",
                    "Interdisciplinary lab infrastructure and graduate research opportunities"
                ]
            },
            {
                "name": "Faculty of Letters",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Psychology, History, Sociology, Archaeology, Turkish, English, and Russian Language & Literature.",
                "desc": "Centering critical inquiry in social sciences and humanities, the Faculty of Letters offers a broad academic spectrum across language, history, culture, and behavioral sciences.",
                "departments": [
                    "Psychology",
                    "History",
                    "Sociology",
                    "Turkish Language & Literature",
                    "Archaeology",
                    "English Language & Literature",
                    "Russian Language & Literature"
                ],
                "highlights": [
                    "Strong foreign language training in English and Russian literature programs",
                    "Black Sea history, archaeological excavations, and social research projects",
                    "Qualitative analysis workshops, symposia, and cultural publications"
                ]
            },
            {
                "name": "Faculty of Dentistry",
                "campus": "Kanuni Campus",
                "duration": "5 Years (Integrated Master's)",
                "summary": "5-year oral and dental health education with modern clinics and preclinical phantom laboratories.",
                "desc": "With its own Dental Hospital, the faculty delivers quality public healthcare while giving students early hands-on bedside clinical experience.",
                "departments": [
                    "Basic Sciences",
                    "Clinical Sciences (8 Departments)"
                ],
                "highlights": [
                    "Modern preclinical phantom labs and digital imaging systems",
                    "High patient diversity clinical internships at the Dental Hospital",
                    "Specialization (DUS) and PhD academic pathways"
                ]
            },
            {
                "name": "Faculty of Pharmacy",
                "campus": "Kanuni Campus",
                "duration": "5 Years (Integrated Master's)",
                "summary": "Advanced pharmaceutical sciences in drug design, pharmacology, and ILAFAR collaboration.",
                "desc": "Through its 5-year integrated master's curriculum, the faculty trains research-oriented pharmacists in clinical pharmacy, drug development, toxicology, and phytotherapy.",
                "departments": [
                    "Basic Pharmaceutical Sciences",
                    "Professional Pharmaceutical Sciences",
                    "Pharmaceutical Technology"
                ],
                "highlights": [
                    "Direct R&D collaboration with ILAFAR Drug & Pharmaceutical Center",
                    "Phytopharmacy research on Eastern Black Sea endemic flora",
                    "Practice-intensive training across hospital, retail, and industry internships"
                ]
            },
            {
                "name": "Faculty of Forestry",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Forest Engineering, Forest Industry Engineering, Landscape Architecture, and Wildlife Ecology.",
                "desc": "Located in the heart of the Eastern Black Sea forest ecosystem, the faculty pioneers sustainable forestry, wood technology, landscape design, and biodiversity conservation.",
                "departments": [
                    "Forest Engineering",
                    "Forest Industry Engineering",
                    "Landscape Architecture",
                    "Wildlife Ecology & Management"
                ],
                "highlights": [
                    "Herbarium, greenhouses, and applied forestry/wood technology labs",
                    "Fieldwork directly inside the Eastern Black Sea ecosystem",
                    "Climate change, ecotourism, and sustainable material research"
                ]
            },
            {
                "name": "Faculty of Health Sciences",
                "campus": "Kanuni Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Nursing, Physiotherapy and Rehabilitation, Nutrition and Dietetics, and Health Management.",
                "desc": "Training essential healthcare professionals through modern skill laboratories and clinical practice at Farabi Hospital.",
                "departments": [
                    "Nursing",
                    "Physiotherapy & Rehabilitation",
                    "Nutrition & Dietetics",
                    "Health Management"
                ],
                "highlights": [
                    "Accredited Nursing program and applied professional skills labs",
                    "Clinical placements at Farabi Hospital and community health centers",
                    "Multidisciplinary health sciences research and outreach projects"
                ]
            },
            {
                "name": "Of Faculty of Technology",
                "campus": "Of Campus",
                "duration": "4 Years (Bachelor's)",
                "summary": "Software Engineering, Electronics & Communications, Energy Systems, and Civil Engineering.",
                "desc": "Distinguished by its 7+1 workplace training model and industry-focused curriculum, preparing job-ready engineers in software, renewable energy, and communications.",
                "departments": [
                    "Software Engineering",
                    "Electronics & Comm. Eng.",
                    "Energy Systems Engineering",
                    "Civil Engineering"
                ],
                "highlights": [
                    "Full-semester workplace training for pre-graduation industry experience",
                    "Applied software, embedded systems, and renewable energy labs",
                    "Curriculum continuously updated with industry advisory boards"
                ]
            },
            {
                "name": "Sürmene Faculty of Marine Sciences",
                "campus": "Sürmene Campus (Çamburnu)",
                "duration": "4 Years (Bachelor's)",
                "summary": "Maritime Transportation, Naval Architecture, Marine Engineering, Fisheries Technology, and Maritime Management.",
                "desc": "Positioned on the Black Sea coast at Çamburnu, the faculty trains international maritime engineers and officers with bridge simulators, a research vessel, and shipyard ties.",
                "departments": [
                    "Maritime Transportation & Mgmt. Eng.",
                    "Naval Architecture & Marine Eng.",
                    "Marine Engineering Operations",
                    "Fisheries Technology Eng.",
                    "Maritime Business Administration"
                ],
                "highlights": [
                    "Research vessel and advanced bridge / engine-room simulators",
                    "Internships with Çamburnu shipyards and international maritime fleets",
                    "Leading role in Black Sea marine ecology and blue economy research"
                ]
            }
        ],
        "INSTITUTIONAL_VALUES": [
            {
                "badge": "EDUCATION & TEACHING",
                "title": "Academic Quality at Universal Standards",
                "desc": "Student-centered, applied, and continuously improving technical and academic education across 29 accredited units and 264 active programs."
            },
            {
                "badge": "RESEARCH & DEVELOPMENT",
                "title": "Science and Technology Driven Innovation",
                "desc": "National and international R&D projects powered by research centers, MERLAB, and the Trabzon Technopark ecosystem."
            },
            {
                "badge": "SOCIAL CONTRIBUTION",
                "title": "Regional and Global Responsibility",
                "desc": "Serving society through human-rights-centered governance, Farabi Hospital, and public-industry partnerships."
            }
        ],
        "CAMPUS_HIGHLIGHTS": [
            {
                "tag": "KANUNI CAMPUS",
                "title": "Central Campus Where Green Meets the Sea",
                "desc": "Overlooking the Black Sea in Ortahisar, Trabzon, uniting faculties, green walking paths, and vibrant social spaces in one center."
            },
            {
                "tag": "CENTRAL LIBRARY",
                "title": "Knowledge Hub with 1,578,775 Resources",
                "desc": "Faik Ahmet Barutçu Central Library offers students and researchers a modern study environment with vast print and digital collections."
            },
            {
                "tag": "CULTURE & SCIENCE",
                "title": "Prof. Dr. Osman Turan Congress Center",
                "desc": "A cultural meeting point hosting national and international congresses, student summits, concerts, and scientific symposia."
            }
        ],
        "GALLERY_DATA": [
            {
                "location": "KANUNI CAMPUS • ORTAHISAR",
                "title": "KTU Kanuni Campus",
                "desc": "The main campus in Trabzon where greenery meets the Black Sea; faculty buildings, forest walkways, and vibrant campus life."
            },
            {
                "location": "CENTRAL LIBRARY",
                "title": "Faik Ahmet Barutçu Central Library",
                "desc": "The heart of research with 1,578,775 print and electronic resources, reference halls, and modern study areas."
            },
            {
                "location": "CULTURE & CONGRESS CENTER",
                "title": "Prof. Dr. Osman Turan Culture and Congress Center",
                "desc": "The venue for international symposia, career summits, concerts, and student club events."
            },
            {
                "location": "CAMPUS SQUARE",
                "title": "Atatürk and Nutuk Monument",
                "desc": "The iconic square of Kanuni Campus inscribed with 'The truest guide in life is science', hosting academic ceremonies and gatherings."
            },
            {
                "location": "MAIN ENTRANCE • KANUNI CAMPUS",
                "title": "KTU Central Gate",
                "desc": "The iconic main entrance welcoming visitors and students to Kanuni Campus from the Trabzon coastal axis."
            },
            {
                "location": "COASTAL FACILITIES • BLACK SEA",
                "title": "KTU Coastal Facilities",
                "desc": "Seaside social facilities, cafeteria, walking trails, and sports grounds along the Black Sea shore."
            }
        ],
        "PROGRAMS_DATA": [
            {
                "name": "Computer Engineering",
                "faculty": "Faculty of Engineering",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish / 30% Eng."
            },
            {
                "name": "AI and Data Engineering",
                "faculty": "Faculty of Engineering",
                "degree": "Bachelor's (4 Yr)",
                "lang": "English"
            },
            {
                "name": "Electrical-Electronics Engineering",
                "faculty": "Faculty of Engineering",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish / Eng."
            },
            {
                "name": "Mechanical Engineering",
                "faculty": "Faculty of Engineering",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Civil Engineering",
                "faculty": "Faculty of Engineering",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish / Eng."
            },
            {
                "name": "Software Engineering",
                "faculty": "Of Faculty of Technology",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Energy Systems Engineering",
                "faculty": "Of Faculty of Technology",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Architecture",
                "faculty": "Faculty of Architecture",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Interior Architecture",
                "faculty": "Faculty of Architecture",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Management Information Systems",
                "faculty": "Faculty of Econ. & Admin. Sci.",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Economics",
                "faculty": "Faculty of Econ. & Admin. Sci.",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "International Relations",
                "faculty": "Faculty of Econ. & Admin. Sci.",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish / Eng."
            },
            {
                "name": "Medicine",
                "faculty": "Faculty of Medicine",
                "degree": "MD (6 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Dentistry",
                "faculty": "Faculty of Dentistry",
                "degree": "Integrated MSc (5 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Pharmacy",
                "faculty": "Faculty of Pharmacy",
                "degree": "Integrated MSc (5 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Computer Science",
                "faculty": "Faculty of Science",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Mathematics",
                "faculty": "Faculty of Science",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Molecular Biology and Genetics",
                "faculty": "Faculty of Science",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Psychology",
                "faculty": "Faculty of Letters",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "History",
                "faculty": "Faculty of Letters",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "English Language and Literature",
                "faculty": "Faculty of Letters",
                "degree": "Bachelor's (4 Yr)",
                "lang": "English"
            },
            {
                "name": "Nursing",
                "faculty": "Faculty of Health Sciences",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Physiotherapy and Rehabilitation",
                "faculty": "Faculty of Health Sciences",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Nutrition and Dietetics",
                "faculty": "Faculty of Health Sciences",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Maritime Transportation & Mgmt. Eng.",
                "faculty": "Sürmene Marine Sciences Fac.",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Forest Engineering",
                "faculty": "Faculty of Forestry",
                "degree": "Bachelor's (4 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "AI and Data Engineering (MSc)",
                "faculty": "Institute of Natural Sciences",
                "degree": "Master's",
                "lang": "Turkish / Eng."
            },
            {
                "name": "Business Administration (MBA)",
                "faculty": "Institute of Social Sciences",
                "degree": "Master's",
                "lang": "Turkish"
            },
            {
                "name": "Computer Programming",
                "faculty": "Trabzon Vocational School",
                "degree": "Associate (2 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Shipbuilding",
                "faculty": "Sürmene Abdullah Kanca VS",
                "degree": "Associate (2 Yr)",
                "lang": "Turkish"
            },
            {
                "name": "Medical Imaging Techniques",
                "faculty": "Health Services Vocational Sch.",
                "degree": "Associate (2 Yr)",
                "lang": "Turkish"
            }
        ],
        "FAQ_DATA": [
            {
                "q": "How do I reach KTU Kanuni Campus from Trabzon city center?",
                "a": "Municipal buses and minibuses departing from Trabzon Meydan and the airport route reach the main campus gates in 10–15 minutes."
            },
            {
                "q": "How can I obtain my Information Management System (BYS) password?",
                "a": "Newly enrolled students can set their password via the 'Create First Password' step on the BYS login screen using their student number and ID information."
            },
            {
                "q": "When are Double Major and Minor applications accepted?",
                "a": "Applications are submitted to the relevant faculty dean's offices at the start of each Fall semester on dates announced in the academic calendar."
            },
            {
                "q": "Who is eligible to apply for the Erasmus+ exchange program?",
                "a": "All KTU students with a minimum GPA of 2.20 (undergraduate) or 2.50 (graduate) may apply to calls published by the International Relations Office."
            },
            {
                "q": "What are the Central Library operating hours?",
                "a": "Faik Ahmet Barutçu Central Library operates 24/7 during exam periods and stays open late every day of the week during regular semesters."
            },
            {
                "q": "Are dormitories and dining halls available on campus?",
                "a": "Yes, Kanuni Campus hosts KYK dormitories as well as student dining halls and social facilities operated by SKSDB."
            }
        ],
        "QUICK_LINKS": [
            {
                "title": "BYS",
                "sub": "Information Management System"
            },
            {
                "title": "EBYS",
                "sub": "Electronic Document System"
            },
            {
                "title": "Webmail",
                "sub": "KTU Email Service"
            },
            {
                "title": "AVESIS",
                "sub": "Academic Data & Research"
            },
            {
                "title": "Quality & Strategy",
                "sub": "Planning, Performance, Process"
            },
            {
                "title": "KIK",
                "sub": "Corporate Communications Office"
            },
            {
                "title": "Library",
                "sub": "Central Library"
            },
            {
                "title": "UZEM",
                "sub": "Distance Education Center"
            }
        ]
    },
    "ar": {
        "NEWS_DATA": {
            "haberler": [
                {
                    "tag": "بحث علمي",
                    "date": "01 ديسمبر 2026",
                    "title": "مختبر الذكاء الاصطناعي والأنظمة الذاتية بالجامعة يطلق مشروعه البحري الجديد",
                    "summary": "بدعم من توبيتاك 1001، يطور المشروع دمجاً ذكياً للمستشعرات للنقل البحري في البحر الأسود.",
                    "body": "ينفذ باحثو كلية الهندسة ومركز BAUM المشروع لإنتاج خوارزميات تحسين المسار ودمج الرادار في الزمن الحقيقي للمركبات البحرية الذاتية المحلية."
                },
                {
                    "tag": "إنجاز",
                    "date": "28 نوفمبر 2026",
                    "title": "فرق طلاب الجامعة تفوز بثلاث جوائز في نهائيات تكنوفيست",
                    "summary": "عادت فرق الطائرات المسيرة والصواريخ والمركبات الكهربائية إلى طرابزون بمراكز متقدمة على مستوى تركيا.",
                    "body": "نالت 4 فرق طلابية أُعدت في ورش مركز إنتاج المشاريع بحرم القانوني جوائز في فئتي التصميم والأداء."
                },
                {
                    "tag": "علوم البحار",
                    "date": "24 نوفمبر 2026",
                    "title": "كلية علوم البحار في سورمنة تنشر تقرير النظام البيئي للبحر الأسود",
                    "summary": "تم نشر البيانات التي جُمعت على مدى 12 شهراً عبر سفينة الأبحاث في مجلات علمية دولية.",
                    "body": "يتناول التقرير التنوع البيولوجي وتأثيرات التغير المناخي في سواحل شرق البحر الأسود وقُدم إلى اتحاد الأبحاث البحرية الأوروبي."
                },
                {
                    "tag": "صحة",
                    "date": "20 نوفمبر 2026",
                    "title": "افتتاح وحدة الجراحة الروبوتية من الجيل الجديد في مستشفى الفارابي",
                    "summary": "بدأت العمليات الجراحية عالية الدقة في مستشفانا، المركز الصحي المرجعي لشرق البحر الأسود.",
                    "body": "تقدم وحدة التدريب والتطبيق للجراحة الروبوتية بإشراف أساتذة كلية الطب خدمات صحية متقدمة لأبناء المنطقة."
                }
            ],
            "duyurular": [
                {
                    "tag": "التقويم الأكاديمي",
                    "date": "01 ديسمبر 2026",
                    "title": "إعلان جدول الامتحانات النهائية لفصل الخريف 2026-2027",
                    "summary": "أصبحت جداول الامتحانات النهائية لجميع الكليات والمدارس المهنية متاحة عبر نظام BYS.",
                    "body": "يمكن للطلاب الاطلاع على قاعات وأوقات الامتحانات المحدثة بتسجيل الدخول إلى نظام إدارة المعلومات (BYS)."
                },
                {
                    "tag": "المشاريع والتدريب",
                    "date": "29 نوفمبر 2026",
                    "title": "جدول مناقشة مشاريع التخرج والتدريب في كلية الاقتصاد والعلوم الإدارية",
                    "summary": "تم نشر قوائم لجان مناقشة مشاريع التخرج لقسمي نظم المعلومات الإدارية والاقتصاد.",
                    "body": "يجب على طلاب السنة الأخيرة تسليم مشاريعهم إلى سكرتارية الأقسام حتى 15 ديسمبر 2026 الساعة 17:00."
                },
                {
                    "tag": "الدراسات العليا",
                    "date": "27 نوفمبر 2026",
                    "title": "دليل التقديم للدراسات العليا لفصل الربيع 2026-2027",
                    "summary": "تم إعلان مقاعد الماجستير والدكتوراه وشروط ALES/YDS في معهد العلوم الطبيعية.",
                    "body": "يمكن للمتقدمين التقديم إلى قسمين كحد أقصى عبر بوابة التقديم الإلكترونية."
                },
                {
                    "tag": "إيراسموس+",
                    "date": "25 نوفمبر 2026",
                    "title": "امتحان اللغة الأجنبية لبرنامج التبادل والتدريب إيراسموس+",
                    "summary": "تم إعلان مواعيد امتحان مدرسة اللغات الأجنبية لطلبات التبادل لفصل الربيع.",
                    "body": "نُشرت حدود درجات اللغة وتوزيع المقاعد التي يديرها مكتب العلاقات الدولية."
                },
                {
                    "tag": "المنح والدعم",
                    "date": "21 نوفمبر 2026",
                    "title": "إعلان نتائج التوظيف الطلابي بدوام جزئي",
                    "summary": "نشرت دائرة الصحة والثقافة والرياضة قوائم المقبولين للعمل بدوام جزئي لعام 2026-2027.",
                    "body": "يتعين على الطلاب المقبولين تسليم الوثائق المطلوبة إلى سكرتارية الوحدات المعنية خلال 5 أيام عمل."
                },
                {
                    "tag": "خدمات رقمية",
                    "date": "18 نوفمبر 2026",
                    "title": "اكتمال تحديث البنية التحتية لشبكة Eduroam Wi-Fi 6 في الحرم الجامعي",
                    "summary": "فعّل مركز أبحاث علوم الحاسوب نقاط اتصال لاسلكية جديدة فائقة السرعة.",
                    "body": "أصبحت شبكة Eduroam عالية السرعة متاحة في قاعات الكليات والمكتبة المركزية باستخدام البريد الجامعي."
                }
            ],
            "etkinlikler": [
                {
                    "month": "ديسمبر",
                    "venue": "مركز المؤتمرات بروفيسور عثمان توران",
                    "title": "قمة البحر الأسود للذكاء الاصطناعي وعلوم البيانات",
                    "summary": "يجتمع قادة القطاع وعلماء البيانات والأكاديميون في جلسات الذكاء الاصطناعي والتحول الرقمي.",
                    "body": "تتناول القمة المنظمة بالتعاون بين قسم نظم المعلومات الإدارية وكلية الهندسة تعلم الآلة وهندسة البيانات."
                },
                {
                    "month": "ديسمبر",
                    "venue": "بهو مركز المؤتمرات",
                    "title": "أيام التكنولوجيا والتدريب بمركز المسار المهني بالجامعة",
                    "summary": "تجري فرق الموارد البشرية لشركات الدفاع والبرمجيات والطاقة مقابلات فردية مع الطلاب.",
                    "body": "تشمل الفعالية ورش إعداد السيرة الذاتية ومحاكاة المقابلات التقنية وطلبات التدريب طويل الأمد."
                },
                {
                    "month": "ديسمبر",
                    "venue": "قاعة المعارض بكلية العمارة",
                    "title": "معرض التصميم لفصل الخريف بكلية العمارة",
                    "summary": "تُعرض مشاريع الطلاب في التحول الحضري والمنشآت الخشبية المستدامة وعمارة البحر الأسود.",
                    "body": "نماذج استوديوهات طلاب العمارة والعمارة الداخلية والتخطيط الحضري مفتوحة لجميع الزوار."
                },
                {
                    "month": "ديسمبر",
                    "venue": "المرافق الساحلية بحرم القانوني",
                    "title": "سباق الشتاء ومهرجان الأندية الطلابية بحرم القانوني",
                    "summary": "سباق لمسافة 4 كم داخل الحرم وأجنحة تعريفية للأندية الطلابية على المسار الساحلي.",
                    "body": "فعالية مشتركة بين قسم التربية البدنية ودائرة الصحة والثقافة والرياضة تجمع الطلاب والموظفين."
                }
            ]
        },
        "FOCUS_DATA": [
            {
                "badge": "الهندسة والتكنولوجيا",
                "title": "الذكاء الاصطناعي وتقنيات الدفاع والبنية التحتية المستدامة",
                "desc": "تقود أقسام هندسة الحاسوب والبرمجيات والكهرباء والميكانيك والمدنية مشاريع بحث وتطوير صناعية بالتعاون مع MERLAB وتكنوبارك طرابزون.",
                "metrics": [
                    "45+ مختبر بحث وتطوير",
                    "شراكة تكنوبارك طرابزون",
                    "اعتماد MÜDEK"
                ]
            },
            {
                "badge": "علوم البحار والطبيعة",
                "title": "النظام البيئي للبحر الأسود والغابات وأبحاث المناخ",
                "desc": "تقود كليتا علوم البحار والغابات مشاريع دولية لحماية الموارد الطبيعية لحوض البحر الأسود ودعم الاقتصاد الأزرق.",
                "metrics": [
                    "أسطول سفن الأبحاث",
                    "مراقبة مناخ البحر الأسود",
                    "بنك التنوع البيولوجي"
                ]
            },
            {
                "badge": "علوم الصحة والحياة",
                "title": "تقنيات الدواء والأبحاث السريرية والطب المتقدم",
                "desc": "تقدم كليات الطب وطب الأسنان والصيدلة والعلوم الصحية ومركز İLAFAR إنتاجاً علمياً صحياً متميزاً للمنطقة والبلاد.",
                "metrics": [
                    "مستشفى الفارابي التعليمي",
                    "مركز İLAFAR للدواء",
                    "شبكة أخلاقيات الأبحاث السريرية"
                ]
            }
        ],
        "FACULTIES_DATA": [
            {
                "name": "كلية الهندسة",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "هندسة الحاسوب، البرمجيات، الذكاء الاصطناعي والبيانات، الكهرباء والإلكترونيك، الميكانيك، المدنية والصناعية.",
                "desc": "تحمل الإرث التقني المؤسس للجامعة وتعد من أبرز كليات الهندسة في تركيا بمختبراتها القوية وتعاونها مع تكنوبارك طرابزون.",
                "departments": [
                    "هندسة الحاسوب",
                    "الهندسة الكهربائية والإلكترونية",
                    "الهندسة الصناعية",
                    "هندسة المساحة",
                    "الهندسة المدنية",
                    "الهندسة الجيولوجية",
                    "هندسة التعدين",
                    "الهندسة الميكانيكية",
                    "هندسة المعادن والمواد",
                    "هندسة الذكاء الاصطناعي والبيانات",
                    "هندسة البرمجيات"
                ],
                "highlights": [
                    "برامج بكالوريوس معتمدة من MÜDEK وخيارات دراسة باللغة الإنجليزية",
                    "مشاريع بحثية مشتركة مع MERLAB وتكنوبارك طرابزون",
                    "فرق طلابية نشطة في تكنوفيست والمسابقات الهندسية الدولية"
                ]
            },
            {
                "name": "كلية العمارة",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "تعليم تصميمي قائم على الاستوديو في العمارة والعمارة الداخلية والتخطيط الحضري والإقليمي.",
                "desc": "تواصل تقليدها في التصميم والتخطيط منذ عام 1963 عبر الورش التطبيقية وقاعات المعارض والعمل الميداني.",
                "departments": [
                    "العمارة",
                    "العمارة الداخلية",
                    "التخطيط الحضري والإقليمي"
                ],
                "highlights": [
                    "ثقافة استوديو تصميم عريقة ومختبرات نماذج وإنتاج رقمي",
                    "أبحاث في عمارة البحر الأسود والتحول الحضري المستدام",
                    "سجل متميز في المسابقات المعمارية الوطنية والدولية"
                ]
            },
            {
                "name": "كلية الاقتصاد والعلوم الإدارية",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "نظم المعلومات الإدارية، الاقتصاد، إدارة الأعمال، المالية، الاقتصاد القياسي والعلاقات الدولية.",
                "desc": "تجمع بين الاقتصاد والإدارة ونظم المعلومات الرقمية لإعداد كوادر مؤهلة للقطاعين العام والخاص.",
                "departments": [
                    "نظم المعلومات الإدارية",
                    "الاقتصاد",
                    "إدارة الأعمال",
                    "المالية العامة",
                    "الإدارة العامة",
                    "العلاقات الدولية",
                    "الاقتصاد القياسي",
                    "اقتصاد العمل والعلاقات الصناعية"
                ],
                "highlights": [
                    "برنامج نظم المعلومات الإدارية وبرنامج العلاقات الدولية بالإنجليزية",
                    "اتفاقيات إيراسموس+ وفرص التخصص المزدوج والفرعي",
                    "أيام مهنية وتطبيقات تحليل البيانات والأندية الطلابية"
                ]
            },
            {
                "name": "كلية الطب",
                "campus": "حرم القانوني",
                "duration": "6 سنوات (طب بشري)",
                "summary": "تعليم طبي متكامل لمدة 6 سنوات مع مستشفى الفارابي ومركز المحاكاة والأبحاث السريرية.",
                "desc": "تعمل بالتكامل مع مستشفى الفارابي التعليمي المرجعي لإعداد أطباء أكفاء عبر عيادات متعددة التخصصات.",
                "departments": [
                    "العلوم الطبية الأساسية",
                    "العلوم الطبية الباطنية",
                    "العلوم الطبية الجراحية"
                ],
                "highlights": [
                    "تدريب سريري مكثف في مستشفى الفارابي التعليمي والبحثي",
                    "مركز محاكاة الممارسة الطبية الجيدة ومركز الأبحاث السريرية",
                    "كادر أكاديمي متميز في التعليم الجامعي والاختصاص الطبي"
                ]
            },
            {
                "name": "كلية العلوم",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "الرياضيات، علوم الحاسوب، تطوير البرمجيات، الفيزياء، الكيمياء، الأحياء والبيولوجيا الجزيئية.",
                "desc": "تمثل العمود الفقري للعلوم الأساسية في الجامعة بأدائها البحثي الدولي وبرامجها الحاسوبية الحديثة.",
                "departments": [
                    "علوم الحاسوب",
                    "تطوير البرمجيات",
                    "الرياضيات",
                    "الفيزياء",
                    "الكيمياء",
                    "الأحياء",
                    "البيولوجيا الجزيئية والوراثة"
                ],
                "highlights": [
                    "برامج علوم الحاسوب وتطوير البرمجيات إلى جانب العلوم الأساسية",
                    "مشاركة واسعة في مشاريع توبيتاك والأبحاث الدولية",
                    "مختبرات متعددة التخصصات وفرص بحثية للدراسات العليا"
                ]
            },
            {
                "name": "كلية الآداب",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "علم النفس، التاريخ، علم الاجتماع، الآثار، والآداب التركية والإنجليزية والروسية.",
                "desc": "تقدم طيفاً أكاديمياً واسعاً في اللغات والتاريخ والثقافة والعلوم السلوكية مع تركيز على التفكير النقدي.",
                "departments": [
                    "علم النفس",
                    "التاريخ",
                    "علم الاجتماع",
                    "اللغة التركية وآدابها",
                    "الآثار",
                    "اللغة الإنجليزية وآدابها",
                    "اللغة الروسية وآدابها"
                ],
                "highlights": [
                    "برامج قوية في اللغتين الإنجليزية والروسية وآدابهما",
                    "أبحاث في تاريخ البحر الأسود والتنقيب الأثري والدراسات الاجتماعية",
                    "ورش تحليل البيانات والندوات والمنشورات الثقافية"
                ]
            },
            {
                "name": "كلية طب الأسنان",
                "campus": "حرم القانوني",
                "duration": "5 سنوات (ماجستير مدمج)",
                "summary": "تعليم لمدة 5 سنوات في صحة الفم والأسنان عبر عيادات حديثة ومختبرات ما قبل السريرية.",
                "desc": "تقدم خدمات صحية متميزة عبر مستشفى طب الأسنان التابع لها وتمنح الطلاب خبرة سريرية مبكرة.",
                "departments": [
                    "العلوم الأساسية",
                    "العلوم السريرية (8 أقسام)"
                ],
                "highlights": [
                    "مختبرات محاكاة حديثة وأنظمة تصوير رقمي متطورة",
                    "تدريب سريري متنوع الحالات في مستشفى طب الأسنان",
                    "مسارات الاختصاص والدكتوراه الأكاديمية"
                ]
            },
            {
                "name": "كلية الصيدلة",
                "campus": "حرم القانوني",
                "duration": "5 سنوات (ماجستير مدمج)",
                "summary": "علوم صيدلانية متقدمة في تصميم الأدوية وعلم الأدوية بالتعاون مع مركز İLAFAR.",
                "desc": "تؤهل صيادلة باحثين ومتخصصين في الصيدلة السريرية وتطوير الأدوية وعلم السموم والعلاج بالنباتات.",
                "departments": [
                    "العلوم الصيدلانية الأساسية",
                    "العلوم الصيدلانية المهنية",
                    "تكنولوجيا الصيدلة"
                ],
                "highlights": [
                    "تعاون بحثي مباشر مع مركز İLAFAR للدواء والتكنولوجيا الصيدلانية",
                    "أبحاث النباتات الطبية المتوطنة في شرق البحر الأسود",
                    "تدريب عملي في المستشفيات والصيدليات وصناعة الدواء"
                ]
            },
            {
                "name": "كلية الغابات",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "هندسة الغابات، هندسة صناعة الغابات، عمارة المناظر الطبيعية وبيئة الحياة البرية.",
                "desc": "تقع في قلب غابات شرق البحر الأسود وتقود أبحاث الإدارة المستدامة للغابات وتكنولوجيا الأخشاب.",
                "departments": [
                    "هندسة الغابات",
                    "هندسة صناعة الغابات",
                    "عمارة المناظر الطبيعية",
                    "بيئة وإدارة الحياة البرية"
                ],
                "highlights": [
                    "مختبرات تطبيقية للغابات وتكنولوجيا الأخشاب والبيوت المحمية",
                    "تدريب ميداني مباشر في النظام البيئي لشرق البحر الأسود",
                    "أبحاث التغير المناخي والسياحة البيئية والمواد المستدامة"
                ]
            },
            {
                "name": "كلية العلوم الصحية",
                "campus": "حرم القانوني",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "التمريض، العلاج الطبيعي وإعادة التأهيل، التغذية والحمية، والإدارة الصحية.",
                "desc": "تؤهل كوادر صحية متمكنة عبر مختبرات المهارات والتدريب السريري في مستشفى الفارابي.",
                "departments": [
                    "التمريض",
                    "العلاج الطبيعي وإعادة التأهيل",
                    "التغذية والحمية",
                    "الإدارة الصحية"
                ],
                "highlights": [
                    "برنامج تمريض معتمد ومختبرات مهارات مهنية تطبيقية",
                    "تدريب سريري في مستشفى الفارابي ومراكز الصحة المجتمعية",
                    "مشاريع بحثية ومجتمعية متعددة التخصصات"
                ]
            },
            {
                "name": "كلية التكنولوجيا في أوف",
                "campus": "حرم أوف",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "هندسة البرمجيات، الإلكترونيك والاتصالات، أنظمة الطاقة والهندسة المدنية.",
                "desc": "تتميز بنموذج التدريب الميداني (7+1) ومناهجها المرتبطة مباشرة بسوق العمل والصناعة.",
                "departments": [
                    "هندسة البرمجيات",
                    "هندسة الإلكترونيك والاتصالات",
                    "هندسة أنظمة الطاقة",
                    "الهندسة المدنية"
                ],
                "highlights": [
                    "فصل دراسي كامل للتدريب في بيئة العمل قبل التخرج",
                    "مختبرات تطبيقية للبرمجيات والأنظمة المدمجة والطاقة المتجددة",
                    "مناهج محدثة باستمرار بالتعاون مع مجالس القطاع"
                ]
            },
            {
                "name": "كلية علوم البحار في سورمنة",
                "campus": "حرم سورمنة (تشامبورنو)",
                "duration": "4 سنوات (بكالوريوس)",
                "summary": "النقل البحري، بناء السفن، آلات السفن، تكنولوجيا المصايد وإدارة الأعمال البحرية.",
                "desc": "تقع على ساحل البحر الأسود وتؤهل مهندسين وضباطاً بحريين عبر أجهزة المحاكاة وسفينة الأبحاث.",
                "departments": [
                    "هندسة النقل والإدارة البحرية",
                    "هندسة بناء السفن وآلاتها",
                    "هندسة تشغيل آلات السفن",
                    "هندسة تكنولوجيا المصايد",
                    "إدارة الأعمال البحرية"
                ],
                "highlights": [
                    "سفينة أبحاث وأجهزة محاكاة متقدمة لجسر القيادة وغرفة المحركات",
                    "تدريب في أحواض السفن والأساطيل البحرية الدولية",
                    "دور ريادي في أبحاث البيئة البحرية والاقتصاد الأزرق"
                ]
            }
        ],
        "INSTITUTIONAL_VALUES": [
            {
                "badge": "التعليم والتدريس",
                "title": "جودة أكاديمية بمعايير عالمية",
                "desc": "تعليم تقني وأكاديمي تطبيقي يتمحور حول الطالب ويتطور باستمرار عبر 29 وحدة معتمدة و264 برنامجاً نشطاً."
            },
            {
                "badge": "البحث والتطوير",
                "title": "إنتاج معرفي قائم على العلم والتكنولوجيا",
                "desc": "مشاريع بحث وتطوير وطنية ودولية عبر مراكز الأبحاث وMERLAB ومنظومة تكنوبارك طرابزون."
            },
            {
                "badge": "المساهمة المجتمعية",
                "title": "مسؤولية إقليمية وعالمية",
                "desc": "خدمة المجتمع وفق مبادئ حقوق الإنسان وسيادة القانون عبر مستشفى الفارابي والشراكات مع القطاع العام والصناعة."
            }
        ],
        "CAMPUS_HIGHLIGHTS": [
            {
                "tag": "حرم القانوني",
                "title": "الحرم المركزي حيث تلتقي الخضرة بالبحر",
                "desc": "يطل على البحر الأسود في أورتاهيسار بطرابزون، ويجمع الكليات ومسارات المشي الخضراء والمرافق الاجتماعية في مركز واحد."
            },
            {
                "tag": "المكتبة المركزية",
                "title": "مركز معرفة يضم 1,578,775 مصدراً",
                "desc": "توفر مكتبة فائق أحمد باروتشو المركزية بيئة دراسة حديثة بمجموعاتها الورقية والإلكترونية الواسعة."
            },
            {
                "tag": "الثقافة والعلم",
                "title": "مركز المؤتمرات بروفيسور عثمان توران",
                "desc": "نقطة التقاء ثقافية تستضيف المؤتمرات الوطنية والدولية والقمم الطلابية والندوات العلمية."
            }
        ],
        "GALLERY_DATA": [
            {
                "location": "حرم القانوني • أورتاهيسار",
                "title": "حرم القانوني بجامعة البحر الأسود التقنية",
                "desc": "الحرم الرئيسي في طرابزون حيث يلتقي الأخضر بالبحر الأسود؛ مباني الكليات ومسارات المشي والحياة الجامعية النشطة."
            },
            {
                "location": "المكتبة المركزية",
                "title": "مكتبة فائق أحمد باروتشو المركزية",
                "desc": "قلب البحث العلمي بـ 1,578,775 مصدراً مطبوعاً وإلكترونياً وقاعات مطالعة حديثة."
            },
            {
                "location": "مركز الثقافة والمؤتمرات",
                "title": "مركز الثقافة والمؤتمرات بروفيسور عثمان توران",
                "desc": "ملتقى الندوات الدولية وقمم المسار المهني والحفلات وفعاليات الأندية الطلابية."
            },
            {
                "location": "ساحة الحرم",
                "title": "نصب أتاتورك والخطاب",
                "desc": "الساحة الرمزية لحرم القانوني التي تحتضن الاحتفالات الأكاديمية ولقاءات الطلاب."
            },
            {
                "location": "المدخل الرئيسي • حرم القانوني",
                "title": "البوابة المركزية للجامعة",
                "desc": "البوابة الرئيسية الرمزية التي تستقبل الزوار والطلاب من الطريق الساحلي لطرابزون."
            },
            {
                "location": "المرافق الساحلية • البحر الأسود",
                "title": "المرافق الساحلية للجامعة",
                "desc": "مرافق اجتماعية ومقاهٍ ومسارات مشي وملاعب رياضية على ضفاف البحر الأسود."
            }
        ],
        "PROGRAMS_DATA": [
            {
                "name": "هندسة الحاسوب",
                "faculty": "كلية الهندسة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي / 30% إنجليزي"
            },
            {
                "name": "هندسة الذكاء الاصطناعي والبيانات",
                "faculty": "كلية الهندسة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "إنجليزي"
            },
            {
                "name": "الهندسة الكهربائية والإلكترونية",
                "faculty": "كلية الهندسة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي / إنجليزي"
            },
            {
                "name": "الهندسة الميكانيكية",
                "faculty": "كلية الهندسة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "الهندسة المدنية",
                "faculty": "كلية الهندسة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي / إنجليزي"
            },
            {
                "name": "هندسة البرمجيات",
                "faculty": "كلية التكنولوجيا في أوف",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "هندسة أنظمة الطاقة",
                "faculty": "كلية التكنولوجيا في أوف",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "العمارة",
                "faculty": "كلية العمارة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "العمارة الداخلية",
                "faculty": "كلية العمارة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "نظم المعلومات الإدارية",
                "faculty": "كلية الاقتصاد والعلوم الإدارية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "الاقتصاد",
                "faculty": "كلية الاقتصاد والعلوم الإدارية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "العلاقات الدولية",
                "faculty": "كلية الاقتصاد والعلوم الإدارية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي / إنجليزي"
            },
            {
                "name": "الطب البشري",
                "faculty": "كلية الطب",
                "degree": "طب (6 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "طب الأسنان",
                "faculty": "كلية طب الأسنان",
                "degree": "ماجستير مدمج (5 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "الصيدلة",
                "faculty": "كلية الصيدلة",
                "degree": "ماجستير مدمج (5 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "علوم الحاسوب",
                "faculty": "كلية العلوم",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "الرياضيات",
                "faculty": "كلية العلوم",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "البيولوجيا الجزيئية والوراثة",
                "faculty": "كلية العلوم",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "علم النفس",
                "faculty": "كلية الآداب",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "التاريخ",
                "faculty": "كلية الآداب",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "اللغة الإنجليزية وآدابها",
                "faculty": "كلية الآداب",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "إنجليزي"
            },
            {
                "name": "التمريض",
                "faculty": "كلية العلوم الصحية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "العلاج الطبيعي وإعادة التأهيل",
                "faculty": "كلية العلوم الصحية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "التغذية والحمية",
                "faculty": "كلية العلوم الصحية",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "هندسة النقل والإدارة البحرية",
                "faculty": "كلية علوم البحار في سورمنة",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "هندسة الغابات",
                "faculty": "كلية الغابات",
                "degree": "بكالوريوس (4 سنوات)",
                "lang": "تركي"
            },
            {
                "name": "هندسة الذكاء الاصطناعي والبيانات (ماجستير)",
                "faculty": "معهد العلوم الطبيعية",
                "degree": "ماجستير",
                "lang": "تركي / إنجليزي"
            },
            {
                "name": "إدارة الأعمال (MBA)",
                "faculty": "معهد العلوم الاجتماعية",
                "degree": "ماجستير",
                "lang": "تركي"
            },
            {
                "name": "برمجة الحاسوب",
                "faculty": "المدرسة المهنية بطرابزون",
                "degree": "دبلوم (سنتان)",
                "lang": "تركي"
            },
            {
                "name": "بناء السفن",
                "faculty": "مدرسة عبدالله كانجا المهنية",
                "degree": "دبلوم (سنتان)",
                "lang": "تركي"
            },
            {
                "name": "تقنيات التصوير الطبي",
                "faculty": "مدرسة الخدمات الصحية المهنية",
                "degree": "دبلوم (سنتان)",
                "lang": "تركي"
            }
        ],
        "FAQ_DATA": [
            {
                "q": "كيف يمكن الوصول إلى حرم القانوني من وسط مدينة طرابزون؟",
                "a": "تصل الحافلات البلدية والميني باص المنطلقة من ميدان طرابزون وطريق المطار إلى بوابات الحرم الرئيسية خلال 10 إلى 15 دقيقة."
            },
            {
                "q": "كيف أحصل على كلمة مرور نظام إدارة المعلومات (BYS)؟",
                "a": "يمكن للطلاب المسجلين حديثاً إنشاء كلمة المرور من خيار 'إنشاء كلمة المرور الأولى' في شاشة دخول BYS باستخدام الرقم الجامعي وبيانات الهوية."
            },
            {
                "q": "متى تُفتح طلبات التخصص المزدوج والفرعي؟",
                "a": "تُقدم الطلبات إلى عمادات الكليات المعنية في بداية فصل الخريف من كل عام دراسي وفق التواريخ المعلنة في التقويم الأكاديمي."
            },
            {
                "q": "من يمكنه التقديم لبرنامج التبادل إيراسموس+؟",
                "a": "يمكن لجميع طلاب الجامعة بمعدل تراكمي لا يقل عن 2.20 للبكالوريوس و2.50 للدراسات العليا التقديم لإعلانات مكتب العلاقات الدولية."
            },
            {
                "q": "ما هي ساعات عمل المكتبة المركزية؟",
                "a": "تعمل مكتبة فائق أحمد باروتشو المركزية على مدار الساعة 24/7 خلال فترات الامتحانات، وحتى ساعات متأخرة يومياً في الفترات العادية."
            },
            {
                "q": "هل تتوفر مساكن طلابية ومطاعم داخل الحرم الجامعي؟",
                "a": "نعم، يضم حرم القانوني مساكن طلابية حكومية (KYK) ومطاعم طلابية ومرافق اجتماعية تديرها دائرة الصحة والثقافة والرياضة."
            }
        ],
        "QUICK_LINKS": [
            {
                "title": "BYS",
                "sub": "نظام إدارة المعلومات"
            },
            {
                "title": "EBYS",
                "sub": "نظام الوثائق الإلكتروني"
            },
            {
                "title": "Webmail",
                "sub": "البريد الإلكتروني للجامعة"
            },
            {
                "title": "AVESİS",
                "sub": "البيانات الأكاديمية والبحث"
            },
            {
                "title": "الجودة والاستراتيجية",
                "sub": "التخطيط والأداء والعمليات"
            },
            {
                "title": "KİK",
                "sub": "منسقية الاتصال المؤسسي"
            },
            {
                "title": "المكتبة",
                "sub": "المكتبة المركزية"
            },
            {
                "title": "UZEM",
                "sub": "مركز التعليم عن بُعد"
            }
        ]
    }
};

const I18N_MEGA_LABELS = {
    "KURUMSAL": {
        "en": "INSTITUTIONAL",
        "ar": "المؤسسية"
    },
    "ÖĞRENCİ": {
        "en": "STUDENT",
        "ar": "الطلاب"
    },
    "AKADEMİK": {
        "en": "ACADEMIC",
        "ar": "الأكاديمي"
    },
    "İDARİ": {
        "en": "ADMINISTRATIVE",
        "ar": "الإداري"
    },
    "ARAŞTIRMA": {
        "en": "RESEARCH",
        "ar": "البحث العلمي"
    },
    "INTERNATIONAL": {
        "en": "INTERNATIONAL",
        "ar": "الدولي"
    },
    "HIZLI ERİŞİM": {
        "en": "QUICK ACCESS",
        "ar": "الوصول السريع"
    },
    "Genel": {
        "en": "General",
        "ar": "عام"
    },
    "Yönetim": {
        "en": "Administration",
        "ar": "الإدارة"
    },
    "Bağlı Birimler": {
        "en": "Affiliated Units",
        "ar": "الوحدات التابعة"
    },
    "Kurullar ve Komisyonlar": {
        "en": "Boards & Commissions",
        "ar": "المجالس واللجان"
    },
    "Birimler": {
        "en": "Units",
        "ar": "الوحدات"
    },
    "E-Öğrenci": {
        "en": "E-Student",
        "ar": "الطالب الإلكتروني"
    },
    "Eğitim": {
        "en": "Education",
        "ar": "التعليم"
    },
    "Aday Öğrenci": {
        "en": "Prospective Student",
        "ar": "الطلاب المرشحون"
    },
    "Kampüs Yaşamı": {
        "en": "Campus Life",
        "ar": "الحياة الجامعية"
    },
    "Fakülteler": {
        "en": "Faculties",
        "ar": "الكليات"
    },
    "Enstitüler": {
        "en": "Institutes",
        "ar": "المعاهد"
    },
    "Yüksekokullar": {
        "en": "Schools",
        "ar": "المدارس العليا"
    },
    "Meslek Yüksekokulları": {
        "en": "Vocational Schools",
        "ar": "المدارس المهنية"
    },
    "Rektörlüğe Bağlı Bölümler": {
        "en": "Rectorate Departments",
        "ar": "الأقسام التابعة للرئاسة"
    },
    "Akademik Kaynaklar": {
        "en": "Academic Resources",
        "ar": "الموارد الأكاديمية"
    },
    "Genel Sekreterlik": {
        "en": "General Secretariat",
        "ar": "الأمانة العامة"
    },
    "Daire Başkanlıkları": {
        "en": "Directorates",
        "ar": "رئاسات الدوائر"
    },
    "Diğer Birimler": {
        "en": "Other Units",
        "ar": "وحدات أخرى"
    },
    "İdari Sistemler": {
        "en": "Administrative Systems",
        "ar": "الأنظمة الإدارية"
    },
    "Uygulama ve Araştırma Merkezleri": {
        "en": "Research Centers (UYGAR)",
        "ar": "مراكز التطبيق والبحث"
    },
    "Laboratuvarlar": {
        "en": "Laboratories",
        "ar": "المختبرات"
    },
    "Etik Kurullar": {
        "en": "Ethics Committees",
        "ar": "لجان الأخلاقيات"
    },
    "Proje": {
        "en": "Projects",
        "ar": "المشاريع"
    },
    "Diğer": {
        "en": "Other",
        "ar": "أخرى"
    },
    "E-Hizmetler": {
        "en": "E-Services",
        "ar": "الخدمات الإلكترونية"
    },
    "Bilgi İşlem": {
        "en": "IT Department",
        "ar": "معالجة المعلومات"
    },
    "Toplumsal Hizmetler": {
        "en": "Community Services",
        "ar": "الخدمات المجتمعية"
    },
    "Tarihçe": {
        "en": "History",
        "ar": "التاريخ"
    },
    "Rektör Mesajı": {
        "en": "Rector's Message",
        "ar": "كلمة رئيس الجامعة"
    },
    "Misyon ve Vizyon": {
        "en": "Mission & Vision",
        "ar": "الرسالة والرؤية"
    },
    "Genel Tanıtım": {
        "en": "General Overview",
        "ar": "نظرة عامة"
    },
    "Tanıtım Sunumu": {
        "en": "Introductory Presentation",
        "ar": "العرض التعريفي"
    },
    "Sosyal Yaşam": {
        "en": "Social Life",
        "ar": "الحياة الاجتماعية"
    },
    "Harita": {
        "en": "Campus Map",
        "ar": "خريطة الحرم"
    },
    "Sanal Gezinti": {
        "en": "Virtual Tour",
        "ar": "جولة افتراضية"
    },
    "Fahri Doktora": {
        "en": "Honorary Doctorates",
        "ar": "الدكتوراه الفخرية"
    },
    "Kalite Güvence Sistemi": {
        "en": "Quality Assurance System",
        "ar": "نظام ضمان الجودة"
    },
    "Stratejik Plan 2024-2028": {
        "en": "Strategic Plan 2024-2028",
        "ar": "الخطة الاستراتيجية 2024-2028"
    },
    "Uluslararası Üyeliklerimiz": {
        "en": "International Memberships",
        "ar": "العضويات الدولية"
    },
    "Akredite Birimler": {
        "en": "Accredited Units",
        "ar": "الوحدات المعتمدة"
    },
    "Kurumsal Kimlik": {
        "en": "Corporate Identity",
        "ar": "الهوية المؤسسية"
    },
    "Sayılarla KTÜ": {
        "en": "KTU in Numbers",
        "ar": "الجامعة بالأرقام"
    },
    "Mevzuat": {
        "en": "Legislation",
        "ar": "التشريعات واللوائح"
    },
    "KVKK Aydınlatma Metni": {
        "en": "PDPL Privacy Notice",
        "ar": "بيان حماية البيانات الشخصية"
    },
    "Basında KTÜ": {
        "en": "KTU in the Press",
        "ar": "الجامعة في الصحافة"
    },
    "Rektör": {
        "en": "Rector",
        "ar": "رئيس الجامعة"
    },
    "Rektör Yardımcıları": {
        "en": "Vice Rectors",
        "ar": "نواب رئيس الجامعة"
    },
    "Üniversite Senatosu": {
        "en": "University Senate",
        "ar": "مجلس الجامعة (السيناتو)"
    },
    "Üniversite Yönetim Kurulu": {
        "en": "University Executive Board",
        "ar": "مجلس إدارة الجامعة"
    },
    "Rektör Danışmanları": {
        "en": "Advisors to the Rector",
        "ar": "مستشارو رئيس الجامعة"
    },
    "Genel Sekreter": {
        "en": "Secretary General",
        "ar": "الأمين العام"
    },
    "Genel Sekreter Yardımcıları": {
        "en": "Deputy Secretaries General",
        "ar": "نواب الأمين العام"
    },
    "Daire Başkanları": {
        "en": "Heads of Departments",
        "ar": "رؤساء الدوائر"
    },
    "İç Denetim Birimi Başkanlığı": {
        "en": "Internal Audit Unit",
        "ar": "رئاسة وحدة التدقيق الداخلي"
    },
    "Organizasyon Şeması": {
        "en": "Organization Chart",
        "ar": "الهيكل التنظيمي"
    },
    "Akademik Yapı": {
        "en": "Academic Structure",
        "ar": "الهيكل الأكاديمي"
    },
    "Önceki Rektörlerimiz": {
        "en": "Former Rectors",
        "ar": "رؤساء الجامعة السابقون"
    },
    "Kurumsal İletişim Koordinatörlüğü": {
        "en": "Corporate Communications Office",
        "ar": "منسقية الاتصال المؤسسي"
    },
    "Kurumsal Gelişim ve Planlama Koordinatörlüğü": {
        "en": "Institutional Development & Planning",
        "ar": "منسقية التطوير والتخطيط المؤسسي"
    },
    "Dış İlişkiler Genel Koordinatörlüğü": {
        "en": "International Relations Office",
        "ar": "المنسقية العامة للعلاقات الخارجية"
    },
    "Dijital Dönüşüm Ofisi": {
        "en": "Digital Transformation Office",
        "ar": "مكتب التحول الرقمي"
    },
    "Proje Üretim Merkezi": {
        "en": "Project Production Center",
        "ar": "مركز إنتاج المشاريع"
    },
    "Öğretim Üyesi Yetiştirme Programı Koordinatörlüğü": {
        "en": "Faculty Training Program (ÖYP)",
        "ar": "منسقية برنامج إعداد أعضاء هيئة التدريس"
    },
    "MYO Koordinatörlüğü": {
        "en": "Vocational Schools Coordination",
        "ar": "منسقية المدارس المهنية"
    },
    "Kültür Hizmetleri Koordinatörlüğü": {
        "en": "Cultural Services Office",
        "ar": "منسقية الخدمات الثقافية"
    },
    "Mezunlarla İlişkiler Koordinatörlüğü": {
        "en": "Alumni Relations Office",
        "ar": "منسقية شؤون الخريجين"
    },
    "YLSY Burs Koordinatörlüğü": {
        "en": "YLSY Scholarship Office",
        "ar": "منسقية منح YLSY"
    },
    "Üniversite Seçmeli Dersler Koordinatörlüğü": {
        "en": "University Elective Courses Office",
        "ar": "منسقية المقررات الاختيارية الجامعية"
    },
    "Kişisel Verilerin Korunması Birimi": {
        "en": "Personal Data Protection Unit",
        "ar": "وحدة حماية البيانات الشخصية"
    },
    "Öğretme ve Öğrenme Merkezi": {
        "en": "Center for Teaching & Learning",
        "ar": "مركز التعليم والتعلم"
    },
    "Teknoloji Yarışmaları Koordinatörlüğü": {
        "en": "Technology Competitions Office",
        "ar": "منسقية المسابقات التكنولوجية"
    },
    "Araştırma Koordinatörlüğü": {
        "en": "Research Coordination Office",
        "ar": "منسقية الأبحاث"
    },
    "İç Kontrol": {
        "en": "Internal Control",
        "ar": "الرقابة الداخلية"
    },
    "Kalite Komisyonu": {
        "en": "Quality Commission",
        "ar": "لجنة الجودة"
    },
    "Strateji Geliştirme Kurulu": {
        "en": "Strategy Development Board",
        "ar": "مجلس تطوير الاستراتيجية"
    },
    "Araştırma Üst Kurulu": {
        "en": "Supreme Research Board",
        "ar": "المجلس الأعلى للبحث العلمي"
    },
    "Eğitim Komisyonu": {
        "en": "Education Commission",
        "ar": "لجنة التعليم"
    },
    "KTÜ Şehir İş Birliği Komisyonu": {
        "en": "KTU-City Cooperation Commission",
        "ar": "لجنة التعاون بين الجامعة والمدينة"
    },
    "KTÜ Danışma Kurulu": {
        "en": "KTU Advisory Board",
        "ar": "المجلس الاستشاري للجامعة"
    },
    "Uluslararasılaşma Çalışma Grubu": {
        "en": "Internationalization Working Group",
        "ar": "مجموعة عمل التدويل"
    },
    "Akreditasyon Çalışma Grubu": {
        "en": "Accreditation Working Group",
        "ar": "مجموعة عمل الاعتماد"
    },
    "Sanayi İş Birliği Çalışma Grubu": {
        "en": "Industry Cooperation Group",
        "ar": "مجموعة عمل التعاون الصناعي"
    },
    "Enstitü Çalışma Grubu": {
        "en": "Institutes Working Group",
        "ar": "مجموعة عمل المعاهد"
    },
    "UYGAR Çalışma Grubu": {
        "en": "Research Centers Working Group",
        "ar": "مجموعة عمل مراكز البحث"
    },
    "Bilimsel Araştırma Projeleri Komisyonu": {
        "en": "Scientific Research Projects Commission",
        "ar": "لجنة مشاريع البحث العلمي"
    },
    "Uluslararası Danışma Kurulu": {
        "en": "International Advisory Board",
        "ar": "المجلس الاستشاري الدولي"
    },
    "Yayın Komisyonu": {
        "en": "Publications Commission",
        "ar": "لجنة النشر"
    },
    "Toplumsal Katkı Komisyonu": {
        "en": "Social Contribution Commission",
        "ar": "لجنة المساهمة المجتمعية"
    },
    "Uluslararası Akademisyen Bilgilendirmesi": {
        "en": "International Faculty Guide",
        "ar": "دليل الأكاديميين الدوليين"
    },
    "Öğrenci İşleri Daire Başkanlığı": {
        "en": "Student Affairs Directorate",
        "ar": "رئاسة دائرة شؤون الطلاب"
    },
    "Uluslararası Öğrenci Birimi": {
        "en": "International Student Office",
        "ar": "وحدة الطلاب الدوليين"
    },
    "Türkçe Öğretimi Uyg. ve Araş. Mrk.": {
        "en": "Turkish Teaching Center (TÖMER)",
        "ar": "مركز تطبيق وبحوث تعليم اللغة التركية"
    },
    "Değişim Programları (Erasmus+)": {
        "en": "Exchange Programs (Erasmus+)",
        "ar": "برامج التبادل (إيراسموس+)"
    },
    "Kariyer Geliştirme Uyg. ve Araş. Mrk.": {
        "en": "Career Development Center",
        "ar": "مركز التطوير المهني"
    },
    "Dezavantajlı Gruplar Birimi": {
        "en": "Accessible Campus & Support Unit",
        "ar": "وحدة دعم الفئات الخاصة"
    },
    "Öğrenci Kulüpleri": {
        "en": "Student Clubs",
        "ar": "الأندية الطلابية"
    },
    "Öğrenci Girişi": {
        "en": "Student Login (BYS)",
        "ar": "دخول الطلاب (BYS)"
    },
    "Mezun Bilgi Sistemi": {
        "en": "Alumni Information System",
        "ar": "نظام معلومات الخريجين"
    },
    "Staj İşlemleri": {
        "en": "Internship Procedures",
        "ar": "إجراءات التدريب الميداني"
    },
    "Memnuniyet Anketi": {
        "en": "Satisfaction Survey",
        "ar": "استبيان الرضا"
    },
    "Bize Yazın": {
        "en": "Write to Us",
        "ar": "راسلنا"
    },
    "Akademik Takvim": {
        "en": "Academic Calendar",
        "ar": "التقويم الأكاديمي"
    },
    "AKTS Ders Bilgi Paketi": {
        "en": "ECTS Course Catalog",
        "ar": "دليل المقررات (ECTS)"
    },
    "Dönem Dersleri": {
        "en": "Semester Courses",
        "ar": "مقررات الفصل الدراسي"
    },
    "Ders Programı": {
        "en": "Class Schedule",
        "ar": "الجدول الدراسي"
    },
    "Uzaktan Eğitim Merkezi": {
        "en": "Distance Education Center",
        "ar": "مركز التعليم عن بُعد"
    },
    "Sürekli Eğitim Merkezi": {
        "en": "Continuing Education Center",
        "ar": "مركز التعليم المستمر"
    },
    "Aday Öğrencilerimiz": {
        "en": "Prospective Students",
        "ar": "طلابنا المرشحون"
    },
    "Programını Bul": {
        "en": "Find Your Program",
        "ar": "ابحث عن برنامجك"
    },
    "YKS & Kayıt Rehberi": {
        "en": "YKS & Registration Guide",
        "ar": "دليل القبول والتسجيل"
    },
    "Lisansüstü Başvuru": {
        "en": "Graduate Applications",
        "ar": "التقديم للدراسات العليا"
    },
    "Uluslararası Öğrenci (KTÜ-YÖS)": {
        "en": "International Students (KTU-YOS)",
        "ar": "الطلاب الدوليون (KTÜ-YÖS)"
    },
    "Sıkça Sorulan Sorular": {
        "en": "Frequently Asked Questions",
        "ar": "الأسئلة الشائعة"
    },
    "Merkez Kütüphane": {
        "en": "Central Library",
        "ar": "المكتبة المركزية"
    },
    "Yemek Menüsü & Yemekhaneler": {
        "en": "Dining Menu & Cafeterias",
        "ar": "قائمة الطعام والمطاعم الجامعية"
    },
    "Sahil Tesisleri & Spor": {
        "en": "Coastal Facilities & Sports",
        "ar": "المرافق الساحلية والرياضة"
    },
    "Barınma & Yurtlar": {
        "en": "Housing & Dormitories",
        "ar": "السكن الطلابي"
    },
    "Sağlık ve Rehberlik (SKSDB)": {
        "en": "Health & Counseling (SKSDB)",
        "ar": "الصحة والإرشاد الطلابي"
    },
    "Diş Hekimliği Fakültesi": {
        "en": "Faculty of Dentistry",
        "ar": "كلية طب الأسنان"
    },
    "Eczacılık Fakültesi": {
        "en": "Faculty of Pharmacy",
        "ar": "كلية الصيدلة"
    },
    "Edebiyat Fakültesi": {
        "en": "Faculty of Letters",
        "ar": "كلية الآداب"
    },
    "Fen Fakültesi": {
        "en": "Faculty of Science",
        "ar": "كلية العلوم"
    },
    "İktisadi ve İdari Bilimler Fakültesi": {
        "en": "Faculty of Economics & Admin. Sciences",
        "ar": "كلية الاقتصاد والعلوم الإدارية"
    },
    "Mimarlık Fakültesi": {
        "en": "Faculty of Architecture",
        "ar": "كلية العمارة"
    },
    "Mühendislik Fakültesi": {
        "en": "Faculty of Engineering",
        "ar": "كلية الهندسة"
    },
    "Of Teknoloji Fakültesi": {
        "en": "Of Faculty of Technology",
        "ar": "كلية التكنولوجيا في أوف"
    },
    "Orman Fakültesi": {
        "en": "Faculty of Forestry",
        "ar": "كلية الغابات"
    },
    "Sağlık Bilimleri Fakültesi": {
        "en": "Faculty of Health Sciences",
        "ar": "كلية العلوم الصحية"
    },
    "Sürmene Deniz Bilimleri Fakültesi": {
        "en": "Sürmene Faculty of Marine Sciences",
        "ar": "كلية علوم البحار في سورمنة"
    },
    "Tıp Fakültesi": {
        "en": "Faculty of Medicine",
        "ar": "كلية الطب"
    },
    "Adli Bilimler Enstitüsü": {
        "en": "Institute of Forensic Sciences",
        "ar": "معهد العلوم الجنائية"
    },
    "Afet Araştırma Enstitüsü": {
        "en": "Disaster Research Institute",
        "ar": "معهد أبحاث الكوارث"
    },
    "Deniz Bilimleri ve Teknolojisi Enstitüsü": {
        "en": "Institute of Marine Sciences & Tech.",
        "ar": "معهد علوم وتكنولوجيا البحار"
    },
    "Fen Bilimleri Enstitüsü": {
        "en": "Institute of Natural Sciences",
        "ar": "معهد العلوم الطبيعية"
    },
    "Karadeniz Araştırmaları Enstitüsü": {
        "en": "Institute of Black Sea Studies",
        "ar": "معهد دراسات البحر الأسود"
    },
    "Sağlık Bilimleri Enstitüsü": {
        "en": "Institute of Health Sciences",
        "ar": "معهد العلوم الصحية"
    },
    "Sosyal Bilimler Enstitüsü": {
        "en": "Institute of Social Sciences",
        "ar": "معهد العلوم الاجتماعية"
    },
    "Yabancı Diller Yüksekokulu": {
        "en": "School of Foreign Languages",
        "ar": "مدرسة اللغات الأجنبية"
    },
    "Araklı Ali Cevat Özyurt Meslek Yüksekokulu": {
        "en": "Araklı Ali Cevat Özyurt Vocational School",
        "ar": "المدرسة المهنية في أراكلي"
    },
    "Arsin Meslek Yüksekokulu": {
        "en": "Arsin Vocational School",
        "ar": "المدرسة المهنية في أرسين"
    },
    "Çaykara Meslek Yüksekokulu": {
        "en": "Çaykara Vocational School",
        "ar": "المدرسة المهنية في تشايكارا"
    },
    "Maçka Meslek Yüksekokulu": {
        "en": "Maçka Vocational School",
        "ar": "المدرسة المهنية في ماتشكا"
    },
    "Of Meslek Yüksekokulu": {
        "en": "Of Vocational School",
        "ar": "المدرسة المهنية في أوف"
    },
    "Sağlık Hizmetleri Meslek Yüksekokulu": {
        "en": "Health Services Vocational School",
        "ar": "مدرسة الخدمات الصحية المهنية"
    },
    "Sürmene Abdullah Kanca Meslek Yüksekokulu": {
        "en": "Sürmene Abdullah Kanca Vocational School",
        "ar": "مدرسة عبدالله كانجا المهنية"
    },
    "Trabzon Meslek Yüksekokulu": {
        "en": "Trabzon Vocational School",
        "ar": "المدرسة المهنية بطرابزون"
    },
    "Atatürk İlkeleri ve İnkılap Tarihi Bölümü": {
        "en": "Atatürk's Principles & History Dept.",
        "ar": "قسم مبادئ أتاتورك وتاريخ الثورة"
    },
    "Beden Eğitimi Bölümü": {
        "en": "Physical Education Department",
        "ar": "قسم التربية البدنية"
    },
    "Güzel Sanatlar Bölümü": {
        "en": "Fine Arts Department",
        "ar": "قسم الفنون الجميلة"
    },
    "Türk Dili Bölümü": {
        "en": "Turkish Language Department",
        "ar": "قسم اللغة التركية"
    },
    "Yabancı Diller Bölümü": {
        "en": "Foreign Languages Department",
        "ar": "قسم اللغات الأجنبية"
    },
    "Tüm Programlar": {
        "en": "All Programs",
        "ar": "جميع البرامج"
    },
    "AVESİS Akademik Veri": {
        "en": "AVESIS Academic Data",
        "ar": "البيانات الأكاديمية AVESİS"
    },
    "Ders Bilgi Paketi (ECTS)": {
        "en": "Course Catalog (ECTS)",
        "ar": "حزمة معلومات المقررات (ECTS)"
    },
    "Akademik Kadro İlanları": {
        "en": "Academic Job Postings",
        "ar": "إعلانات الوظائف الأكاديمية"
    },
    "Üniversite Yönetim Kurulu Kararları": {
        "en": "Executive Board Decisions",
        "ar": "قرارات مجلس إدارة الجامعة"
    },
    "Senato Kararları": {
        "en": "Senate Decisions",
        "ar": "قرارات مجلس الجامعة"
    },
    "Süreçler, Prosedürler, İş Akışları": {
        "en": "Processes, Procedures & Workflows",
        "ar": "العمليات والإجراءات وسير العمل"
    },
    "Formlar": {
        "en": "Forms",
        "ar": "النماذج الرسمية"
    },
    "KTÜ İdari Takvim": {
        "en": "KTU Administrative Calendar",
        "ar": "التقويم الإداري للجامعة"
    },
    "Bilgi İşlem Daire Başkanlığı": {
        "en": "IT Department",
        "ar": "رئاسة دائرة معالجة المعلومات"
    },
    "İdari ve Mali İşler Daire Başkanlığı": {
        "en": "Administrative & Financial Affairs",
        "ar": "رئاسة دائرة الشؤون الإدارية والمالية"
    },
    "Kütüphane ve Dokümantasyon Daire Başkanlığı": {
        "en": "Library & Documentation Directorate",
        "ar": "رئاسة دائرة المكتبة والتوثيق"
    },
    "Personel Daire Başkanlığı": {
        "en": "Human Resources Directorate",
        "ar": "رئاسة دائرة شؤون الموظفين"
    },
    "Sağlık Kültür ve Spor Daire Başkanlığı": {
        "en": "Health, Culture & Sports Directorate",
        "ar": "رئاسة دائرة الصحة والثقافة والرياضة"
    },
    "Strateji Geliştirme Daire Başkanlığı": {
        "en": "Strategy Development Directorate",
        "ar": "رئاسة دائرة تطوير الاستراتيجية"
    },
    "Yapı İşleri ve Teknik Daire Başkanlığı": {
        "en": "Construction & Technical Works",
        "ar": "رئاسة دائرة الإنشاءات والشؤون الفنية"
    },
    "Döner Sermaye İşletme Müdürlüğü": {
        "en": "Revolving Fund Management",
        "ar": "مديرية تشغيل رأس المال الدائر"
    },
    "Hukuk Müşavirliği": {
        "en": "Legal Counsel Office",
        "ar": "المستشارية القانونية"
    },
    "Sivil Savunma Uzmanlığı": {
        "en": "Civil Defense Office",
        "ar": "مكتب الدفاع المدني"
    },
    "İşyeri Sağlık ve Güvenlik Birimi": {
        "en": "Occupational Health & Safety Unit",
        "ar": "وحدة الصحة والسلامة المهنية"
    },
    "Bilgi Edinme Birimi": {
        "en": "Right to Information Unit",
        "ar": "وحدة الحصول على المعلومات"
    },
    "Sıfır Atık Koordinatörlüğü": {
        "en": "Zero Waste Coordination Office",
        "ar": "منسقية صفر نفايات"
    },
    "EBYS Belge Yönetimi": {
        "en": "EBYS Document Management",
        "ar": "نظام إدارة الوثائق EBYS"
    },
    "KTÜ Webmail": {
        "en": "KTU Webmail",
        "ar": "البريد الإلكتروني للجامعة"
    },
    "Personel Portalı": {
        "en": "Staff Portal",
        "ar": "بوابة الموظفين"
    },
    "İhale ve Satın Alma": {
        "en": "Tenders & Procurement",
        "ar": "المناقصات والمشتريات"
    },
    "Arı ve Arı Ürünleri UYGAR": {
        "en": "Bee & Bee Products Research Center",
        "ar": "مركز أبحاث النحل ومنتجاته"
    },
    "Çevre ve İklim Değişikliği UYGAR": {
        "en": "Environment & Climate Change Center",
        "ar": "مركز البيئة وتغير المناخ"
    },
    "Deney Hayvanları UYGAR": {
        "en": "Laboratory Animals Research Center",
        "ar": "مركز أبحاث حيوانات التجارب"
    },
    "Deprem ve Yapı Sağlığı UYGAR": {
        "en": "Earthquake & Structural Health Center",
        "ar": "مركز الزلازل وسلامة المنشآت"
    },
    "Fındık Çay UYGAR": {
        "en": "Hazelnut & Tea Research Center",
        "ar": "مركز أبحاث البندق والشاي"
    },
    "Heyelan UYGAR": {
        "en": "Landslide Research Center",
        "ar": "مركز أبحاث الانهيارات الأرضية"
    },
    "İlaç ve Farmasötik Teknoloji UYGAR": {
        "en": "Drug & Pharmaceutical Tech. (ILAFAR)",
        "ar": "مركز تكنولوجيا الدواء والصيدلة"
    },
    "Kadın ve Aile Çalışmaları UYGAR": {
        "en": "Women & Family Studies Center",
        "ar": "مركز دراسات المرأة والأسرة"
    },
    "Kariyer Geliştirme UYGAR": {
        "en": "Career Development Research Center",
        "ar": "مركز التطوير المهني"
    },
    "Manyetik Malzemeler Tasarım ve Üretim UYGAR": {
        "en": "Magnetic Materials Design Center",
        "ar": "مركز تصميم وإنتاج المواد المغناطيسية"
    },
    "Medikal Cihaz Tasarım ve Üretimi UYGAR": {
        "en": "Medical Device Design Center (METÜM)",
        "ar": "مركز تصميم وإنتاج الأجهزة الطبية"
    },
    "Merkezi Araştırma Laboratuvarı UYGAR": {
        "en": "Central Research Lab (MERLAB)",
        "ar": "المختبر البحثي المركزي (MERLAB)"
    },
    "Sensör ve Dedektör Teknolojileri UYGAR": {
        "en": "Sensor & Detector Tech. Center",
        "ar": "مركز تقنيات المستشعرات والكواشف"
    },
    "Stratejik Araştırma Merkezi": {
        "en": "Strategic Research Center",
        "ar": "مركز الأبحاث الاستراتيجية"
    },
    "Sürekli Eğitim UYGAR": {
        "en": "Continuing Education Center (SEM)",
        "ar": "مركز التعليم المستمر"
    },
    "Teknoloji Transferi UYGAR": {
        "en": "Technology Transfer Center (TTO)",
        "ar": "مركز نقل التكنولوجيا"
    },
    "Türkçe Öğretimi UYGAR": {
        "en": "Turkish Teaching Center (TÖMER)",
        "ar": "مركز تعليم اللغة التركية"
    },
    "Uzaktan Eğitim UYGAR": {
        "en": "Distance Education Center (UZEM)",
        "ar": "مركز التعليم عن بُعد"
    },
    "Yapay Zeka ve Veri Bilimi UYGAR": {
        "en": "AI & Data Science Research Center",
        "ar": "مركز الذكاء الاصطناعي وعلوم البيانات"
    },
    "KTÜLabs": {
        "en": "KTULabs",
        "ar": "مختبرات الجامعة KTÜLabs"
    },
    "Merkezi Araştırma Laboratuvarı": {
        "en": "Central Research Laboratory",
        "ar": "المختبر البحثي المركزي"
    },
    "Diş Hekimliği Fakültesi Bilimsel Araştırmalar Etik Kurulu": {
        "en": "Dentistry Scientific Research Ethics Board",
        "ar": "لجنة أخلاقيات البحث بكلية طب الأسنان"
    },
    "Fen ve Mühendislik Etik Kurulu": {
        "en": "Science & Engineering Ethics Board",
        "ar": "لجنة أخلاقيات العلوم والهندسة"
    },
    "Hayvan Deneyleri Yerel Etik Kurulu": {
        "en": "Animal Experiments Ethics Board",
        "ar": "لجنة أخلاقيات تجارب الحيوانات"
    },
    "Klinik Araştırmalar Etik Kurulu": {
        "en": "Clinical Research Ethics Board",
        "ar": "لجنة أخلاقيات الأبحاث السريرية"
    },
    "Sağlık Bilimleri Bilimsel Araştırmalar Etik Kurulu": {
        "en": "Health Sciences Research Ethics Board",
        "ar": "لجنة أخلاقيات أبحاث العلوم الصحية"
    },
    "Sağlık Bilimleri Etik Kurulu": {
        "en": "Health Sciences Ethics Board",
        "ar": "لجنة أخلاقيات العلوم الصحية"
    },
    "Sosyal ve Beşeri Bilimler Etik Kurulu": {
        "en": "Social & Humanities Ethics Board",
        "ar": "لجنة أخلاقيات العلوم الاجتماعية والإنسانية"
    },
    "Sucul Omurgalı Canlı Deneyleri Yerel Etik Kurulu": {
        "en": "Aquatic Vertebrates Ethics Board",
        "ar": "لجنة أخلاقيات تجارب الفقاريات المائية"
    },
    "Tıp Fakültesi Bilimsel Araştırmalar Etik Kurulu": {
        "en": "Medicine Scientific Research Ethics Board",
        "ar": "لجنة أخلاقيات البحث بكلية الطب"
    },
    "BAP Koordinasyon Birimi": {
        "en": "Scientific Research Projects Unit (BAP)",
        "ar": "وحدة تنسيق مشاريع البحث العلمي (BAP)"
    },
    "Proje Etkinlikleri": {
        "en": "Project Events",
        "ar": "فعاليات المشاريع"
    },
    "Düşünden Gerçeğine Proje Pazarı": {
        "en": "Idea-to-Reality Project Market",
        "ar": "سوق المشاريع من الفكرة إلى الواقع"
    },
    "Dergilerimiz": {
        "en": "Our Journals",
        "ar": "مجلاتنا العلمية"
    },
    "KTÜ Yayınları": {
        "en": "KTU Publications",
        "ar": "منشورات الجامعة"
    },
    "Trabzon Teknokent": {
        "en": "Trabzon Technopark",
        "ar": "تكنوبارك طرابزون"
    },
    "Araştırma Grupları": {
        "en": "Research Groups",
        "ar": "المجموعات البحثية"
    },
    "Akademik Yazma Merkezi": {
        "en": "Academic Writing Center",
        "ar": "مركز الكتابة الأكاديمية"
    },
    "AVESİS Araştırma Portalı": {
        "en": "AVESIS Research Portal",
        "ar": "بوابة الأبحاث AVESİS"
    },
    "Araştırma Üniversitesi Vizyonu": {
        "en": "Research University Vision",
        "ar": "رؤية الجامعة البحثية"
    },
    "KTÜ E-Posta": {
        "en": "KTU Email",
        "ar": "البريد الإلكتروني للجامعة"
    },
    "KTÜ AVES": {
        "en": "KTU AVES",
        "ar": "نظام AVES"
    },
    "KTÜ BAPSİS": {
        "en": "KTU BAPSIS",
        "ar": "نظام BAPSİS"
    },
    "KTÜ DAPSİS": {
        "en": "KTU DAPSIS",
        "ar": "نظام DAPSİS"
    },
    "KTÜ APSİS": {
        "en": "KTU APSIS",
        "ar": "نظام APSİS"
    },
    "Web Yönetim Sistemi": {
        "en": "Web Management System",
        "ar": "نظام إدارة الويب"
    },
    "Online KTÜ": {
        "en": "Online KTU",
        "ar": "الجامعة أونلاين"
    },
    "Kampüs Kart": {
        "en": "Campus Card",
        "ar": "بطاقة الحرم الجامعي"
    },
    "Salon Kullanım Talebi": {
        "en": "Hall Reservation Request",
        "ar": "طلب حجز القاعات"
    },
    "Satın Alma İlanları": {
        "en": "Procurement Notices",
        "ar": "إعلانات المشتريات"
    },
    "Kulüp Yönetim Sistemi": {
        "en": "Club Management System",
        "ar": "نظام إدارة الأندية"
    },
    "Destek Sistemleri": {
        "en": "Support Systems",
        "ar": "أنظمة الدعم الفني"
    },
    "Elektronik Belge Yönetim Sistemi": {
        "en": "Electronic Document System (EBYS)",
        "ar": "نظام إدارة الوثائق الإلكتروني"
    },
    "Bilgi İşlem Destek Sistemi": {
        "en": "IT Support System",
        "ar": "نظام الدعم التقني"
    },
    "Bilgi İşlem Yardım Kılavuzu": {
        "en": "IT Help Guide",
        "ar": "دليل المساعدة التقنية"
    },
    "Bilgi Yönetim Sistemi": {
        "en": "Information Management System (BYS)",
        "ar": "نظام إدارة المعلومات (BYS)"
    },
    "Tahakkuk Ek Ders": {
        "en": "Extra Course Payroll",
        "ar": "نظام مستحقات الدروس الإضافية"
    },
    "Memur Akademisi": {
        "en": "Staff Academy",
        "ar": "أكاديمية الموظفين"
    },
    "İş Sağlığı ve Güvenliği Temel Eğitimi": {
        "en": "Basic Occupational Health & Safety",
        "ar": "التدريب الأساسي للصحة والسلامة المهنية"
    },
    "Uzaktan Eğitim Sistemi": {
        "en": "Distance Education System",
        "ar": "نظام التعليم عن بُعد"
    },
    "Diş Hekimliği Fakültesi Hastanesi": {
        "en": "Faculty of Dentistry Hospital",
        "ar": "مستشفى كلية طب الأسنان"
    },
    "Farabi Hastanesi": {
        "en": "Farabi Hospital",
        "ar": "مستشفى الفارابي"
    },
    "Sosyal Tesisler": {
        "en": "Social Facilities",
        "ar": "المرافق الاجتماعية"
    },
    "Kültür ve Kongre Merkezleri": {
        "en": "Culture & Congress Centers",
        "ar": "مراكز الثقافة والمؤتمرات"
    },
    "Ziyaretçi Kayıt Formu": {
        "en": "Visitor Registration Form",
        "ar": "استمارة تسجيل الزوار"
    },
    "Toplumsal ve Kültürel Etkinlikler Salon Takvimi": {
        "en": "Cultural Events Hall Calendar",
        "ar": "تقويم قاعات الفعاليات الثقافية"
    },
    "1955KTÜ Online Satış Mağazası": {
        "en": "1955KTU Online Store",
        "ar": "متجر 1955KTU الإلكتروني"
    }
};

function tMega(label) {
    if (CURRENT_LANG === 'tr') return label;
    const entry = I18N_MEGA_LABELS[label];
    return (entry && entry[CURRENT_LANG]) ? entry[CURRENT_LANG] : label;
}


const I18N_POPULAR_SEARCHES = {
    tr: ['BYS', 'YBS', 'Mühendislik', 'Farabi Hastanesi', 'Merkez Kütüphane', 'Akademik Takvim', 'Erasmus+', 'UYGAR', 'Harita', 'EBYS'],
    en: ['BYS', 'MIS', 'Engineering', 'Farabi Hospital', 'Central Library', 'Academic Calendar', 'Erasmus+', 'UYGAR', 'Campus Map', 'EBYS'],
    ar: ['BYS', 'الهندسة', 'مستشفى الفارابي', 'المكتبة المركزية', 'التقويم الأكاديمي', 'إيراسموس+', 'خريطة الحرم', 'الطب', 'EBYS', 'UZEM']
};

const I18N_STATIC_PAGES = {
    tr: [
        { title: 'Ana Sayfa', sub: 'Karadeniz Teknik Üniversitesi Ana Sayfa', url: 'index.html', kw: 'anasayfa giris hero video home' },
        { title: 'Tarihçe & Kurumsal', sub: '1955’ten günümüze KTÜ kronolojisi, vizyon ve amblem hikâyesi', url: 'tarihce.html', kw: 'kurulus 1955 1963 amblem misyon vizyon tarih history' },
        { title: 'Programını Bul', sub: 'Lisans, yüksek lisans ve önlisans programlarında canlı arama & filtreleme', url: 'programlar.html', kw: 'bolumler lisans onlisans fakulte filtre puan programs' },
        { title: 'İletişim & Sıkça Sorulan Sorular', sub: 'Rektörlük telefonu, e-posta, mesaj formu, SSS ve Kanuni Yerleşkesi haritası', url: 'iletisim.html', kw: 'telefon adres mail e-posta form harita ulasim sss contact faq' },
        { title: 'Kanuni Yerleşkesi Haritası', sub: 'Üniversite Mah. 61080 Ortahisar / Trabzon — Google Maps konumu', url: 'iletisim.html#yerleske-harita', kw: 'harita konum yol tarifi nerede trabzon ortahisar map' },
        { title: 'Sayılarla KTÜ', sub: 'Öğrenci, akademisyen, kütüphane kaynağı ve araştırma verileri', url: 'index.html#sayilarla-ktu', kw: 'istatistik sayi ogrenci mezun akademisyen kutuphane numbers' },
        { title: 'Araştırma Odak Alanları', sub: 'Mühendislik & Teknoloji, Deniz & Doğa Bilimleri, Sağlık & İlaç', url: 'index.html#odak-alanlari', kw: 'arastirma ar-ge odak muhendislik deniz saglik ilac research' },
        { title: 'Kanuni Yerleşkesi Galerisi', sub: 'Kampüs, Merkez Kütüphane, Kongre Merkezi, Atatürk Anıtı, Sahil Tesisleri', url: 'index.html#kampus-galeri', kw: 'galeri fotograf kampus ataturk aniti sahil kutuphane gallery' }
    ],
    en: [
        { title: 'Home', sub: 'Karadeniz Technical University Homepage', url: 'index.html', kw: 'home main hero video anasayfa' },
        { title: 'History & Institutional', sub: 'KTU chronology from 1955 to today, vision, and emblem story', url: 'tarihce.html', kw: 'history 1955 1963 emblem mission vision tarihce' },
        { title: 'Find Your Program', sub: 'Live search and filtering across undergraduate, graduate, and associate programs', url: 'programlar.html', kw: 'programs bachelor master faculty filter departments' },
        { title: 'Contact & FAQ', sub: 'Rectorate phone, email, message form, FAQ, and Kanuni Campus map', url: 'iletisim.html', kw: 'contact phone address email form map faq iletisim' },
        { title: 'Kanuni Campus Map', sub: 'Üniversite Mah. 61080 Ortahisar / Trabzon — Google Maps location', url: 'iletisim.html#yerleske-harita', kw: 'map location directions trabzon kanuni harita' },
        { title: 'KTU in Numbers', sub: 'Students, faculty, library resources, and research statistics', url: 'index.html#sayilarla-ktu', kw: 'statistics numbers students alumni library sayilarla' },
        { title: 'Research Focus Areas', sub: 'Engineering & Technology, Marine & Natural Sciences, Health & Life Sciences', url: 'index.html#odak-alanlari', kw: 'research focus engineering marine health odak' },
        { title: 'Kanuni Campus Gallery', sub: 'Campus, Central Library, Congress Center, Atatürk Monument, Coastal Facilities', url: 'index.html#kampus-galeri', kw: 'gallery photos campus library monument coastal galeri' }
    ],
    ar: [
        { title: 'الرئيسية', sub: 'الصفحة الرئيسية لجامعة البحر الأسود التقنية', url: 'index.html', kw: 'الرئيسية الجامعة anasayfa home' },
        { title: 'التاريخ والمؤسسية', sub: 'تاريخ الجامعة منذ 1955 حتى اليوم والرؤية وقصة الشعار', url: 'tarihce.html', kw: 'التاريخ 1955 الشعار الرؤية الرسالة tarihce' },
        { title: 'ابحث عن برنامجك', sub: 'بحث وتصفية فورية لبرامج البكالوريوس والدراسات العليا والدبلوم', url: 'programlar.html', kw: 'البرامج الكليات التخصصات programlar' },
        { title: 'التواصل والأسئلة الشائعة', sub: 'هاتف الرئاسة والبريد ونموذج الرسائل والأسئلة الشائعة وخريطة الحرم', url: 'iletisim.html', kw: 'التواصل الهاتف العنوان البريد الخريطة iletisim' },
        { title: 'خريطة حرم القانوني', sub: 'أورتاهيسار / طرابزون — الموقع على خرائط Google', url: 'iletisim.html#yerleske-harita', kw: 'خريطة الحرم الموقع طرابزون harita map' },
        { title: 'الجامعة بالأرقام', sub: 'إحصاءات الطلاب والخريجين وأعضاء هيئة التدريس والمكتبة', url: 'index.html#sayilarla-ktu', kw: 'الأرقام الإحصاءات الطلاب المكتبة sayilarla' },
        { title: 'مجالات التركيز والبحث', sub: 'الهندسة والتكنولوجيا، علوم البحار، علوم الصحة والحياة', url: 'index.html#odak-alanlari', kw: 'البحث الهندسة البحار الصحة odak' },
        { title: 'معرض حرم القانوني', sub: 'الحرم الجامعي والمكتبة المركزية ومركز المؤتمرات والمرافق الساحلية', url: 'index.html#kampus-galeri', kw: 'المعرض الصور الحرم المكتبة galeri' }
    ]
};

function getPopularSearches() {
    return I18N_POPULAR_SEARCHES[CURRENT_LANG] || I18N_POPULAR_SEARCHES.tr;
}

function getStaticPagesForSearch() {
    return I18N_STATIC_PAGES[CURRENT_LANG] || I18N_STATIC_PAGES.tr;
}

let CURRENT_LANG = 'tr';
let I18N_TR_SNAPSHOT = null;
const I18N_NODE_ORIGINALS = new WeakMap();
const I18N_PLACEHOLDER_ORIGINALS = new WeakMap();
let I18N_ORIG_TITLE = '';

function getSavedLang() {
    try {
        const saved = localStorage.getItem('ktu_lang');
        if (saved === 'tr' || saved === 'en' || saved === 'ar') return saved;
    } catch (_) {}
    return 'tr';
}

function t(key, vars) {
    const dict = I18N_UI[CURRENT_LANG] || I18N_UI.tr;
    let str = (dict && dict[key] !== undefined) ? dict[key] : (I18N_UI.tr[key] || key);
    if (vars) {
        Object.keys(vars).forEach(k => {
            str = str.replace(new RegExp('\\{' + k + '\\}', 'g'), vars[k]);
        });
    }
    return str;
}

function cloneDataObj(obj) {
    return JSON.parse(JSON.stringify(obj));
}

function snapshotTurkishData() {
    if (I18N_TR_SNAPSHOT) return;
    I18N_TR_SNAPSHOT = {
        NEWS_DATA: typeof NEWS_DATA !== 'undefined' ? cloneDataObj(NEWS_DATA) : null,
        FOCUS_DATA: typeof FOCUS_DATA !== 'undefined' ? cloneDataObj(FOCUS_DATA) : null,
        FACULTIES_DATA: typeof FACULTIES_DATA !== 'undefined' ? cloneDataObj(FACULTIES_DATA) : null,
        INSTITUTIONAL_VALUES: typeof INSTITUTIONAL_VALUES !== 'undefined' ? cloneDataObj(INSTITUTIONAL_VALUES) : null,
        CAMPUS_HIGHLIGHTS: typeof CAMPUS_HIGHLIGHTS !== 'undefined' ? cloneDataObj(CAMPUS_HIGHLIGHTS) : null,
        GALLERY_DATA: typeof GALLERY_DATA !== 'undefined' ? cloneDataObj(GALLERY_DATA) : null,
        PROGRAMS_DATA: typeof PROGRAMS_DATA !== 'undefined' ? cloneDataObj(PROGRAMS_DATA) : null,
        FAQ_DATA: typeof FAQ_DATA !== 'undefined' ? cloneDataObj(FAQ_DATA) : null,
        QUICK_LINKS: typeof QUICK_LINKS !== 'undefined' ? cloneDataObj(QUICK_LINKS) : null
    };
}

function applyArrayOverlay(targetArr, baseArr, overlayArr) {
    if (!targetArr || !baseArr) return;
    for (let i = 0; i < targetArr.length; i++) {
        Object.assign(targetArr[i], cloneDataObj(baseArr[i]));
        if (overlayArr && overlayArr[i]) {
            Object.assign(targetArr[i], cloneDataObj(overlayArr[i]));
        }
    }
}

function applyDynamicDataLanguage(lang) {
    snapshotTurkishData();
    const base = I18N_TR_SNAPSHOT;
    const ov = (lang === 'tr') ? null : I18N_DATA[lang];

    if (typeof NEWS_DATA !== 'undefined' && base.NEWS_DATA) {
        ['haberler', 'duyurular', 'etkinlikler'].forEach(k => {
            applyArrayOverlay(NEWS_DATA[k], base.NEWS_DATA[k], ov && ov.NEWS_DATA ? ov.NEWS_DATA[k] : null);
        });
    }
    if (typeof FOCUS_DATA !== 'undefined') applyArrayOverlay(FOCUS_DATA, base.FOCUS_DATA, ov ? ov.FOCUS_DATA : null);
    if (typeof FACULTIES_DATA !== 'undefined') applyArrayOverlay(FACULTIES_DATA, base.FACULTIES_DATA, ov ? ov.FACULTIES_DATA : null);
    if (typeof INSTITUTIONAL_VALUES !== 'undefined') applyArrayOverlay(INSTITUTIONAL_VALUES, base.INSTITUTIONAL_VALUES, ov ? ov.INSTITUTIONAL_VALUES : null);
    if (typeof CAMPUS_HIGHLIGHTS !== 'undefined') applyArrayOverlay(CAMPUS_HIGHLIGHTS, base.CAMPUS_HIGHLIGHTS, ov ? ov.CAMPUS_HIGHLIGHTS : null);
    if (typeof GALLERY_DATA !== 'undefined') applyArrayOverlay(GALLERY_DATA, base.GALLERY_DATA, ov ? ov.GALLERY_DATA : null);
    if (typeof PROGRAMS_DATA !== 'undefined') applyArrayOverlay(PROGRAMS_DATA, base.PROGRAMS_DATA, ov ? ov.PROGRAMS_DATA : null);
    if (typeof FAQ_DATA !== 'undefined') applyArrayOverlay(FAQ_DATA, base.FAQ_DATA, ov ? ov.FAQ_DATA : null);
    if (typeof QUICK_LINKS !== 'undefined') applyArrayOverlay(QUICK_LINKS, base.QUICK_LINKS, ov ? ov.QUICK_LINKS : null);
}

function applyStaticDomLanguage(lang) {
    if (!I18N_ORIG_TITLE) I18N_ORIG_TITLE = document.title;
    if (lang === 'tr') {
        document.title = I18N_ORIG_TITLE;
    } else if (I18N_STATIC[I18N_ORIG_TITLE] && I18N_STATIC[I18N_ORIG_TITLE][lang]) {
        document.title = I18N_STATIC[I18N_ORIG_TITLE][lang];
    }

    const skipIds = new Set(['drawerMegaCats', 'megaFlyoutSubs', 'megaFlyoutLinks', 'megaFlyoutTitle', 'langMenu']);

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
            if (!node.parentElement) return NodeFilter.FILTER_REJECT;
            const tag = node.parentElement.tagName;
            if (tag === 'SCRIPT' || tag === 'STYLE') return NodeFilter.FILTER_REJECT;
            let p = node.parentElement;
            while (p && p !== document.body) {
                if (p.id && skipIds.has(p.id)) return NodeFilter.FILTER_REJECT;
                p = p.parentElement;
            }
            return NodeFilter.FILTER_ACCEPT;
        }
    });

    let node;
    while ((node = walker.nextNode())) {
        let orig = I18N_NODE_ORIGINALS.get(node);
        if (orig === undefined) {
            const raw = node.nodeValue;
            const trimmed = raw.replace(/\s+/g, ' ').trim();
            if (!trimmed || !I18N_STATIC[trimmed]) continue;
            const lead = raw.match(/^\s*/)[0];
            const trail = raw.match(/\s*$/)[0];
            orig = { trimmed, lead, trail };
            I18N_NODE_ORIGINALS.set(node, orig);
        }
        if (lang === 'tr') {
            node.nodeValue = orig.lead + orig.trimmed + orig.trail;
        } else {
            const trEntry = I18N_STATIC[orig.trimmed];
            if (trEntry && trEntry[lang]) {
                node.nodeValue = orig.lead + trEntry[lang] + orig.trail;
            }
        }
    }

    document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        let origPh = I18N_PLACEHOLDER_ORIGINALS.get(el);
        if (origPh === undefined) {
            origPh = el.getAttribute('placeholder') || '';
            I18N_PLACEHOLDER_ORIGINALS.set(el, origPh);
        }
        if (lang === 'tr') {
            el.setAttribute('placeholder', origPh);
        } else if (I18N_STATIC[origPh] && I18N_STATIC[origPh][lang]) {
            el.setAttribute('placeholder', I18N_STATIC[origPh][lang]);
        }
    });
}

function syncLangControls(lang) {
    const btnLabel = document.getElementById('langBtnLabel');
    if (btnLabel) {
        btnLabel.textContent = lang === 'tr' ? 'DİLLER' : (lang === 'en' ? 'EN' : 'AR');
    }
    document.querySelectorAll('#langMenu [data-lang-opt]').forEach(btn => {
        const active = btn.getAttribute('data-lang-opt') === lang;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-checked', String(active));
    });
}

function rerenderAllSections() {
    if (typeof SEARCH_INDEX !== 'undefined') SEARCH_INDEX = null;
    const sm = document.getElementById('searchModal');
    if (sm && !sm.classList.contains('hidden') && typeof runGlobalSearch === 'function') runGlobalSearch();
    if (typeof renderQuickLinks === 'function') renderQuickLinks();
    if (typeof renderDrawerMegaCats === 'function') renderDrawerMegaCats();
    if (typeof activeMegaCatIdx !== 'undefined' && activeMegaCatIdx >= 0 && typeof KTU_MEGA_MENU !== 'undefined' && KTU_MEGA_MENU[activeMegaCatIdx]) {
        const titleEl = document.getElementById('megaFlyoutTitle');
        if (titleEl) titleEl.textContent = tMega(KTU_MEGA_MENU[activeMegaCatIdx].title);
        if (typeof renderMegaFlyoutContent === 'function') renderMegaFlyoutContent();
    }
    if (typeof renderNews === 'function') renderNews();
    if (typeof renderAnnouncements === 'function') renderAnnouncements();
    if (typeof renderEvents === 'function') renderEvents();
    if (typeof renderFocus === 'function') renderFocus();
    if (typeof renderFaculties === 'function') renderFaculties();
    if (typeof renderGallery === 'function') renderGallery();
    if (typeof syncHeroButton === 'function') syncHeroButton();
    if (typeof renderInstitutionalValues === 'function') renderInstitutionalValues();
    if (typeof renderCampusHighlights === 'function') renderCampusHighlights();
    if (typeof renderProgramFilters === 'function') renderProgramFilters();
    if (typeof renderPrograms === 'function') renderPrograms();
    if (typeof renderFaq === 'function') renderFaq();
}

function setLanguage(lang, showNotification = true) {
    if (lang !== 'tr' && lang !== 'en' && lang !== 'ar') lang = 'tr';
    CURRENT_LANG = lang;
    try { localStorage.setItem('ktu_lang', lang); } catch (_) {}

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';

    applyDynamicDataLanguage(lang);
    applyStaticDomLanguage(lang);
    rerenderAllSections();
    syncLangControls(lang);

    if (typeof closeLangMenu === 'function') closeLangMenu();
    if (showNotification && typeof showToast === 'function') {
        showToast(t('langChangedToast'));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const saved = getSavedLang();
    CURRENT_LANG = saved;
    snapshotTurkishData();
    if (saved !== 'tr') {
        document.documentElement.lang = saved;
        document.documentElement.dir = (saved === 'ar') ? 'rtl' : 'ltr';
        applyDynamicDataLanguage(saved);
        applyStaticDomLanguage(saved);
    }
    syncLangControls(saved);
});
