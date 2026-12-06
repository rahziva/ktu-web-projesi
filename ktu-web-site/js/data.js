/* =====================================================================
   data.js — Sitenin tüm içerik verileri (haber, duyuru, etkinlik, odak
   alanları, 12 resmi fakülte, 6 slaytlık Kanuni Yerleşkesi galerisi,
   kurumsal değerler, 28 program, SSS, gerçek KTÜ portal kısayolları).
   Tüm görseller yerel img/ klasöründen yüklenir (gerçek KTÜ yerleşke
   fotoğrafları + laboratuvar/atölye görselleri).
   ===================================================================== */

/* ---------- VERİ SETLERİ ---------- */
const NEWS_DATA = {
    haberler: [
        {
            tag: 'ARAŞTIRMA',
            tone: 'uygar',
            date: '01 Aralık 2026',
            title: 'KTÜ Yapay Zekâ ve Otonom Sistemler Laboratuvarı Yeni Projesini Başlattı',
            summary: 'TÜBİTAK 1001 destekli projede Karadeniz deniz taşımacılığı için akıllı sensör füzyonu geliştiriliyor.',
            body: 'Mühendislik Fakültesi ve BAUM araştırmacılarının ortak yürüttüğü proje kapsamında, yerli otonom deniz araçları için gerçek zamanlı rota optimizasyonu ve radar füzyon algoritmaları üretilecek.',
            img: 'img/haber-1.jpg'
        },
        {
            tag: 'BAŞARI',
            tone: 'faculty',
            date: '28 Kasım 2026',
            title: 'KTÜ Öğrenci Takımları TEKNOFEST Finallerinde Üç Ödül Birden Kazandı',
            summary: 'İnsansız Hava Aracı, Roket ve Elektrikli Araç takımlarımız Türkiye dereceleriyle Trabzon’a döndü.',
            body: 'Kanuni Yerleşkesi Proje Üretim Merkezi atölyelerinde hazırlanan 4 öğrenci takımı, tasarım ve performans kategorilerinde ödüle layık görüldü.',
            img: 'img/haber-2.jpg'
        },
        {
            tag: 'DENİZ BİLİMLERİ',
            tone: 'admin',
            date: '24 Kasım 2026',
            title: 'Sürmene Deniz Bilimleri Fakültesi Karadeniz Ekosistem Raporunu Yayımladı',
            summary: 'Araştırma gemimizle 12 ay boyunca toplanan veriler uluslararası bilim dergilerinde paylaşıldı.',
            body: 'Doğu Karadeniz kıyı şeridindeki biyoçeşitlilik ve iklim değişikliği etkilerini inceleyen kapsamlı rapor, Avrupa deniz araştırmaları konsorsiyumuna sunuldu.',
            img: 'img/haber-3.jpg'
        },
        {
            tag: 'SAĞLIK',
            tone: 'myo',
            date: '20 Kasım 2026',
            title: 'Farabi Hastanesi Yeni Nesil Robotik Cerrahi Ünitesi Hizmete Girdi',
            summary: 'Doğu Karadeniz’in referans sağlık merkezi olan hastanemizde yüksek hassasiyetli cerrahi operasyonlar başladı.',
            body: 'Tıp Fakültesi öğretim üyelerinin yürüttüğü robotik cerrahi eğitim ve uygulama ünitesi, bölge halkına ileri teknoloji sağlık hizmeti sunuyor.',
            img: 'img/haber-4.jpg'
        }
    ],
    duyurular: [
        {
            unitCode: 'ÖİDB',
            tag: 'AKADEMİK TAKVİM',
            tone: 'admin',
            date: '01 Aralık 2026',
            title: '2026-2027 Güz Yarıyılı Final Sınav Takvimi İlan Edildi',
            summary: 'Tüm fakülte ve meslek yüksekokullarının dönem sonu sınav programları BYS üzerinden erişime açıldı.',
            body: 'Öğrencilerimiz güncel sınav salonu ve saat bilgilerine Bilgi Yönetim Sistemi (BYS) üzerinden giriş yaparak ulaşabilirler.'
        },
        {
            unitCode: 'İİBF',
            tag: 'PROJE & STAJ',
            tone: 'faculty',
            date: '29 Kasım 2026',
            title: 'İİBF Güz Dönemi Bitirme Projesi ve Staj Sunum Takvimi',
            summary: 'Yönetim Bilişim Sistemleri ve İktisat bölümleri bitirme projesi jüri listeleri yayımlandı.',
            body: 'Son sınıf öğrencilerinin dönem sonu proje teslimleri 15 Aralık 2026 saat 17:00’ye kadar bölüm sekreterliklerine yapılacaktır.'
        },
        {
            unitCode: 'FBE',
            tag: 'LİSANSÜSTÜ',
            tone: 'inst',
            date: '27 Kasım 2026',
            title: '2026-2027 Bahar Yarıyılı Lisansüstü Başvuru Kılavuzu',
            summary: 'Fen Bilimleri Enstitüsü yüksek lisans ve doktora kontenjanları ile ALES/YDS şartları açıklandı.',
            body: 'Adaylar çevrimiçi başvuru sistemi üzerinden en fazla iki anabilim dalına tercih yapabilirler.'
        },
        {
            unitCode: 'Dİ',
            tag: 'ERASMUS+',
            tone: 'rector',
            date: '25 Kasım 2026',
            title: 'Erasmus+ Öğrenim ve Staj Hareketliliği Yabancı Dil Sınavı',
            summary: 'Bahar dönemi hareketlilik başvuruları için Yabancı Diller Yüksekokulu sınav tarihleri açıklandı.',
            body: 'Dış İlişkiler Koordinatörlüğü tarafından yürütülen Erasmus+ başvurularında dil puan barajı ve kontenjan dağılımları yayımlandı.'
        },
        {
            unitCode: 'SKSDB',
            tag: 'BURS & DESTEK',
            tone: 'board',
            date: '21 Kasım 2026',
            title: 'Kısmi Zamanlı Öğrenci Çalıştırma Sonuçları Açıklandı',
            summary: 'Sağlık Kültür ve Spor Daire Başkanlığı 2026-2027 dönemi kısmi zamanlı yerleştirme listelerini yayımladı.',
            body: 'Yerleşmeye hak kazanan öğrencilerin ilgili birim sekreterliklerine gerekli belgeleri 5 iş günü içinde teslim etmeleri gerekmektedir.'
        },
        {
            unitCode: 'BAUM',
            tag: 'DİJİTAL HİZMET',
            tone: 'uygar',
            date: '18 Kasım 2026',
            title: 'Kampüs İçi Eduroam Wi-Fi 6 Altyapı Güncellemesi Tamamlandı',
            summary: 'Bilgisayar Bilimleri Uygulama ve Araştırma Merkezi yeni yüksek hızlı kablosuz erişim noktalarını devreye aldı.',
            body: 'Kanuni Yerleşkesi fakülte derslikleri ve merkez kütüphanede yüksek bant genişlikli Eduroam bağlantısı kurumsal e-posta bilgileriyle kullanılabilir.'
        }
    ],
    etkinlikler: [
        {
            day: '09', month: 'ARA', time: '10:00',
            venue: 'Prof. Dr. Osman Turan Kongre Merkezi',
            unitCode: 'İİBF / MF', tone: 'inst',
            title: 'Karadeniz Yapay Zekâ ve Veri Bilimi Zirvesi',
            summary: 'Sektör liderleri, veri bilimciler ve akademisyenler yapay zekâ ve kurumsal dönüşüm oturumlarında buluşuyor.',
            body: 'Yönetim Bilişim Sistemleri ve Mühendislik Fakültesi iş birliğiyle düzenlenen zirvede makine öğrenmesi ve veri mühendisliği ele alınacak.'
        },
        {
            day: '14', month: 'ARA', time: '13:30',
            venue: 'Kongre Merkezi Fuaye Alanı',
            unitCode: 'KM', tone: 'faculty',
            title: 'KTÜ Kariyer Merkezi Teknoloji & Staj Günleri',
            summary: 'Ulusal savunma, yazılım ve enerji firmalarının insan kaynakları ekipleri öğrencilerle birebir mülakat yapacak.',
            body: 'CV hazırlama atölyeleri, teknik mülakat simülasyonları ve uzun dönem staj başvuruları fuaye alanında gerçekleşecek.'
        },
        {
            day: '18', month: 'ARA', time: '14:00',
            venue: 'Mimarlık Fakültesi Sergi Salonu',
            unitCode: 'MİMF', tone: 'myo',
            title: 'Mimarlık Fakültesi Güz Dönemi Tasarım Sergisi',
            summary: 'Kentsel dönüşüm, sürdürülebilir ahşap yapılar ve Karadeniz mimarisi öğrenci projeleri sergileniyor.',
            body: 'Mimarlık, İç Mimarlık ve Şehir ve Bölge Planlama öğrencilerinin dönem içi stüdyo maketleri tüm ziyaretçilere açık olacak.'
        },
        {
            day: '22', month: 'ARA', time: '16:00',
            venue: 'Kanuni Yerleşkesi Sahil Tesisleri',
            unitCode: 'SKSDB', tone: 'uygar',
            title: 'Kanuni Kampüsü Kış Koşusu ve Kulüp Şenliği',
            summary: '4 km kampüs parkuru koşusu ve öğrenci kulüplerinin tanıtım stantları Sahil Tesisleri güzergâhında.',
            body: 'Beden Eğitimi Bölümü ve SKSDB iş birliğiyle düzenlenen etkinlikte tüm öğrenci ve personelimiz bir araya geliyor.'
        }
    ]
};

const FOCUS_DATA = [
    {
        badge: 'MÜHENDİSLİK & TEKNOLOJİ',
        tone: 'faculty',
        title: 'Yapay Zekâ, Savunma Teknolojileri ve Sürdürülebilir Altyapı',
        desc: 'Bilgisayar, Yazılım, Elektrik-Elektronik, Makine ve İnşaat Mühendisliği bölümlerimiz; MERLAB ve Trabzon Teknokent ile sanayi odaklı ileri Ar-Ge projeleri yürütüyor.',
        metrics: ['45+ Ar-Ge Laboratuvarı', 'Trabzon Teknokent İş Birliği', 'MÜDEK Akreditasyonu'],
        img: 'img/odak-muhendislik.jpg'
    },
    {
        badge: 'DENİZ & DOĞA BİLİMLERİ',
        tone: 'admin',
        title: 'Karadeniz Deniz Ekosistemi, Ormancılık ve İklim Araştırmaları',
        desc: 'Sürmene Deniz Bilimleri ve Orman Fakültelerimiz, Karadeniz havzasının doğal kaynaklarını koruyan ve mavi ekonomiyi destekleyen uluslararası projelere liderlik ediyor.',
        metrics: ['Araştırma Gemisi Filosu', 'Karadeniz İklim İzleme', 'Biyoçeşitlilik Bankası'],
        img: 'img/odak-deniz.jpg'
    },
    {
        badge: 'SAĞLIK & YAŞAM BİLİMLERİ',
        tone: 'myo',
        title: 'İlaç Teknolojileri, Klinik Araştırmalar ve İleri Tıp',
        desc: 'Tıp, Diş Hekimliği, Eczacılık, Sağlık Bilimleri Fakülteleri ve İLAFAR merkezi ile bölgeye ve ülkeye yüksek nitelikli sağlık bilimi üretimi sağlanıyor.',
        metrics: ['Farabi Eğitim ve Araştırma', 'İLAFAR İlaç Merkezi', 'Klinik Araştırma Etik Ağı'],
        img: 'img/odak-saglik.jpg'
    }
];

/* KTÜ Resmi 12 Fakülte Vitrini — URL ve bölüm listeleri ktu.edu.tr üzerinden doğrulanmıştır */
const FACULTIES_DATA = [
    {
        code: 'MF',
        name: 'Mühendislik Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/muhendislik',
        accreditation: 'MÜDEK & YÖKAK',
        duration: '4 Yıl (Lisans)',
        summary: 'Bilgisayar, Yazılım, Yapay Zekâ ve Veri, Elektrik-Elektronik, Makine, İnşaat ve Endüstri Mühendisliği.',
        desc: 'KTÜ’nün kurucu teknik mirasını taşıyan Mühendislik Fakültesi; güçlü laboratuvar altyapısı, Trabzon Teknokent ekosistemi ve uluslararası akreditasyonlu programlarıyla Türkiye’nin önde gelen mühendislik okulları arasında yer alır.',
        departments: ['Bilgisayar Mühendisliği', 'Elektrik-Elektronik Müh.', 'Endüstri Mühendisliği', 'Harita Mühendisliği', 'İnşaat Mühendisliği', 'Jeoloji Mühendisliği', 'Maden Mühendisliği', 'Makine Mühendisliği', 'Metalurji ve Malzeme Müh.', 'Yapay Zekâ ve Veri Müh. (İng.)', 'Yazılım Mühendisliği (İng.)'],
        highlights: [
            'MÜDEK akreditasyonlu lisans programları ve İngilizce eğitim seçenekleri',
            'MERLAB, Proje Üretim Merkezi ve Trabzon Teknokent ile ortak Ar-Ge projeleri',
            'TEKNOFEST ve uluslararası mühendislik yarışmalarında aktif öğrenci takımları'
        ]
    },
    {
        code: 'MİMF',
        name: 'Mimarlık Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/mimfakulte',
        accreditation: 'MİAK & YÖKAK',
        duration: '4 Yıl (Lisans)',
        summary: 'Mimarlık, İç Mimarlık ve Şehir ve Bölge Planlama alanlarında stüdyo odaklı tasarım eğitimi.',
        desc: '1963’ten bu yana tasarım, şehircilik ve koruma geleneğini sürdüren Mimarlık Fakültesi; uygulama atölyeleri, sergi salonları ve uluslararası tasarım çalıştaylarıyla yaratıcı mimarlar ve plancılar yetiştirir.',
        departments: ['Mimarlık', 'İç Mimarlık', 'Şehir ve Bölge Planlama'],
        highlights: [
            'Köklü tasarım stüdyosu kültürü ve maket/dijital üretim laboratuvarları',
            'Karadeniz yerel mimarisi, kentsel dönüşüm ve sürdürülebilir tasarım araştırmaları',
            'Ulusal ve uluslararası mimari proje yarışmalarında yüksek derece geleneği'
        ]
    },
    {
        code: 'İİBF',
        name: 'İktisadi ve İdari Bilimler Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/iibf',
        accreditation: 'YÖKAK 5 Yıl Tam',
        duration: '4 Yıl (Lisans)',
        summary: 'Yönetim Bilişim Sistemleri, İktisat, İşletme, Maliye, Ekonometri ve Uluslararası İlişkiler.',
        desc: 'Ekonomi, yönetim bilimleri ve dijital bilişim sistemlerini bir araya getiren İİBF; güncel müfredatı, güçlü mezun ağı ve sektör buluşmalarıyla özel sektör ile kamu kurumlarına donanımlı uzmanlar kazandırır.',
        departments: ['Yönetim Bilişim Sistemleri', 'İktisat', 'İşletme', 'Maliye', 'Kamu Yönetimi', 'Uluslararası İlişkiler', 'Ekonometri', 'Çalışma Ekonomisi ve End. İlş.'],
        highlights: [
            'Bilişim ile yönetimi birleştiren YBS ve İngilizce Uluslararası İlişkiler programı',
            'Erasmus+ değişim anlaşmaları ve çift anadal / yandal imkânları',
            'Kariyer günleri, finans/veri analitiği uygulamaları ve aktif öğrenci kulüpleri'
        ]
    },
    {
        code: 'TIPF',
        name: 'Tıp Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/med',
        accreditation: 'TEPDAD & YÖKAK',
        duration: '6 Yıl (Lisans)',
        summary: 'Farabi Hastanesi ile bütünleşik 6 yıllık tıp eğitimi, simülasyon merkezi ve ileri klinik araştırmalar.',
        desc: 'Doğu Karadeniz bölgesinin referans eğitim ve araştırma hastanesi olan Farabi Hastanesi bünyesinde faaliyet gösteren Tıp Fakültesi; İyi Hekimlik Simülasyon Merkezi ve multidisipliner klinikleriyle nitelikli hekimler yetiştirir.',
        departments: ['Temel Tıp Bilimleri', 'Dahili Tıp Bilimleri', 'Cerrahi Tıp Bilimleri'],
        highlights: [
            'Farabi Eğitim ve Araştırma Hastanesi’nde yoğun uygulamalı klinik eğitim',
            'İyi Hekimlik Simülasyon Merkezi ve Klinik Araştırma Uygulama Merkezi',
            'Mezuniyet öncesi ve sonrası uzmanlık eğitiminde güçlü akademik kadro'
        ]
    },
    {
        code: 'FENF',
        name: 'Fen Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/fen',
        accreditation: 'FEDEK & YÖKAK',
        duration: '4 Yıl (Lisans)',
        summary: 'Matematik, Bilgisayar Bilimleri, Yazılım Geliştirme, Fizik, Kimya, Biyoloji ve Moleküler Biyoloji.',
        desc: 'Üniversitenin temel bilim omurgasını oluşturan Fen Fakültesi; yüksek uluslararası yayın performansı, temel bilim laboratuvarları ve bilişim odaklı yeni nesil programlarıyla bilimsel üretime öncülük eder.',
        departments: ['Bilgisayar Bilimleri', 'Yazılım Geliştirme', 'Matematik', 'Fizik', 'Kimya', 'Biyoloji', 'Moleküler Biyoloji ve Genetik'],
        highlights: [
            'Temel bilimlerin yanında Bilgisayar Bilimleri ve Yazılım Geliştirme programları',
            'TÜBİTAK ve uluslararası araştırma projelerinde yüksek öğretim üyesi katılımı',
            'Disiplinlerarası laboratuvar altyapısı ve lisansüstü araştırma olanakları'
        ]
    },
    {
        code: 'EF',
        name: 'Edebiyat Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/edebiyat',
        accreditation: 'FEDEK & YÖKAK',
        duration: '4 Yıl (Lisans)',
        summary: 'Psikoloji, Tarih, Sosyoloji, Arkeoloji, Türk Dili ve Edebiyatı, İngiliz ve Rus Dili ve Edebiyatı.',
        desc: 'Sosyal ve beşerî bilimlerde eleştirel düşünceyi ve bilimsel araştırmayı merkeze alan Edebiyat Fakültesi; dil, tarih, kültür ve davranış bilimleri alanlarında geniş bir akademik yelpaze sunar.',
        departments: ['Psikoloji', 'Tarih', 'Sosyoloji', 'Türk Dili ve Edebiyatı', 'Arkeoloji', 'İngiliz Dili ve Edebiyatı (İng.)', 'Rus Dili ve Edebiyatı (Rus.)'],
        highlights: [
            'İngilizce ve Rusça dil/edebiyat programlarıyla güçlü yabancı dil eğitimi',
            'Karadeniz tarihi, arkeolojik kazı ve toplumsal araştırma projeleri',
            'Nitel veri analizi atölyeleri, sempozyumlar ve kültürel yayın faaliyetleri'
        ]
    },
    {
        code: 'DHF',
        name: 'Diş Hekimliği Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/dents',
        accreditation: 'DEPAD & YÖKAK',
        duration: '5 Yıl (Yüksek Lisans Düzeyi)',
        summary: 'Ağız ve diş sağlığı alanında modern klinikler ve preklinik laboratuvarlar eşliğinde 5 yıllık eğitim.',
        desc: 'Kendi bünyesindeki Diş Hekimliği Hastanesi ile hem bölge halkına nitelikli sağlık hizmeti sunan hem de öğrencilerine erken dönemden itibaren hasta başı klinik deneyimi kazandıran köklü bir sağlık birimidir.',
        departments: ['Temel Bilimler', 'Klinik Bilimler (8 Anabilim Dalı)'],
        highlights: [
            'Modern preklinik fantom laboratuvarları ve dijital görüntüleme sistemleri',
            'Diş Hekimliği Hastanesi bünyesinde yüksek hasta çeşitliliğiyle klinik staj',
            'Uzmanlık (DUS) ve doktora düzeyinde akademik gelişim imkânı'
        ]
    },
    {
        code: 'ECZF',
        name: 'Eczacılık Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/eczacilik',
        accreditation: 'ECZAKDER & YÖKAK',
        duration: '5 Yıl (Yüksek Lisans Düzeyi)',
        summary: 'İlaç tasarımı, farmakoloji ve İLAFAR iş birliğiyle ileri düzey farmasötik bilimler eğitimi.',
        desc: '5 yıllık entegre yüksek lisans düzeyindeki eğitimiyle klinik eczacılık, ilaç geliştirme, toksikoloji ve fitoterapi alanlarında araştırmacı ve donanımlı eczacılar yetiştirir.',
        departments: ['Temel Eczacılık Bilimleri', 'Mesleki Eczacılık Bilimleri', 'Eczacılık Teknolojisi'],
        highlights: [
            'İLAFAR (İlaç ve Farmasötik Teknoloji Merkezi) ile doğrudan Ar-Ge iş birliği',
            'Doğu Karadeniz endemik bitki florası üzerine fitofarmasi araştırmaları',
            'Hastane, serbest eczane ve ilaç sanayii stajlarıyla uygulama ağırlıklı eğitim'
        ]
    },
    {
        code: 'ORF',
        name: 'Orman Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/orman',
        accreditation: 'YÖKAK 5 Yıl Tam',
        duration: '4 Yıl (Lisans)',
        summary: 'Orman Mühendisliği, Orman Endüstrisi Mühendisliği, Peyzaj Mimarlığı ve Yaban Hayatı Ekolojisi.',
        desc: 'Doğu Karadeniz’in benzersiz orman ve doğal ekosisteminin kalbinde yer alan Orman Fakültesi; sürdürülebilir ormancılık, ahşap teknolojileri, peyzaj tasarımı ve biyoçeşitlilik koruma çalışmalarında öncüdür.',
        departments: ['Orman Mühendisliği', 'Orman Endüstrisi Mühendisliği', 'Peyzaj Mimarlığı', 'Yaban Hayatı Ekolojisi ve Yönetimi'],
        highlights: [
            'Herbaryum, seralar ve uygulamalı orman/ahşap teknolojisi laboratuvarları',
            'Saha ve arazi uygulamalarıyla doğrudan Doğu Karadeniz ekosisteminde eğitim',
            'İklim değişikliği, ekoturizm ve sürdürülebilir malzeme araştırmaları'
        ]
    },
    {
        code: 'SBF',
        name: 'Sağlık Bilimleri Fakültesi',
        campus: 'Kanuni Yerleşkesi',
        url: 'https://www.ktu.edu.tr/sbf',
        accreditation: 'HEPDAK & YÖKAK',
        duration: '4 Yıl (Lisans)',
        summary: 'Hemşirelik, Fizyoterapi ve Rehabilitasyon, Beslenme ve Diyetetik ile Sağlık Yönetimi.',
        desc: 'Modern sağlık sisteminin temel direklerini oluşturan sağlık profesyonellerini yetiştiren Sağlık Bilimleri Fakültesi; beceri laboratuvarları ve Farabi Hastanesi uygulama imkânlarıyla güçlü bir pratik eğitim sunar.',
        departments: ['Hemşirelik', 'Fizyoterapi ve Rehabilitasyon', 'Beslenme ve Diyetetik', 'Sağlık Yönetimi'],
        highlights: [
            'Akredite Hemşirelik programı ve uygulamalı mesleki beceri laboratuvarları',
            'Farabi Hastanesi ve toplum sağlığı merkezlerinde klinik staj olanakları',
            'Multidisipliner sağlık bilimleri araştırma ve toplum projeleri'
        ]
    },
    {
        code: 'OFTF',
        name: 'Of Teknoloji Fakültesi',
        campus: 'Of Yerleşkesi',
        url: 'https://www.ktu.edu.tr/ofteknoloji',
        accreditation: 'YÖKAK 5 Yıl Tam',
        duration: '4 Yıl (Lisans)',
        summary: 'Yazılım Mühendisliği, Elektronik ve Haberleşme, Enerji Sistemleri ve İnşaat Mühendisliği.',
        desc: 'İş yeri eğitimi (7+1 uygulama modeli) ve sanayi odaklı müfredatıyla öne çıkan Of Teknoloji Fakültesi; yazılım, yenilenebilir enerji ve haberleşme alanlarında doğrudan sektöre hazır mühendisler yetiştirir.',
        departments: ['Yazılım Mühendisliği', 'Elektronik ve Haberleşme Müh.', 'Enerji Sistemleri Mühendisliği', 'İnşaat Mühendisliği'],
        highlights: [
            '1 dönem tam zamanlı İş Yeri Eğitimi ile mezuniyet öncesi sektör deneyimi',
            'Uygulamalı yazılım, gömülü sistem ve yenilenebilir enerji laboratuvarları',
            'Sektör danışma kurullarıyla sürekli güncellenen mühendislik müfredatı'
        ]
    },
    {
        code: 'SDBF',
        name: 'Sürmene Deniz Bilimleri Fakültesi',
        campus: 'Sürmene Yerleşkesi (Çamburnu)',
        url: 'https://www.ktu.edu.tr/deniz',
        accreditation: 'YÖKAK & İMO Uyumu',
        duration: '4 Yıl (Lisans)',
        summary: 'Deniz Ulaştırma İşletme, Gemi İnşaatı, Gemi Makineleri, Balıkçılık Teknolojisi ve Denizcilik Yönetimi.',
        desc: 'Karadeniz kıyısındaki Çamburnu yerleşkesinde konumlanan fakülte; köprüüstü simülatörleri, araştırma gemisi ve tersane iş birlikleriyle uluslararası denizcilik sektörüne donanımlı mühendisler ve zabitler yetiştirir.',
        departments: ['Deniz Ulaştırma İşletme Müh.', 'Gemi İnşaatı ve Gemi Makineleri Müh.', 'Gemi Makineleri İşletme Müh.', 'Balıkçılık Teknolojisi Müh.', 'Denizcilik İşletmeleri Yönetimi'],
        highlights: [
            'Araştırma gemisi ve ileri düzey köprüüstü / makine dairesi simülatörleri',
            'Sürmene Çamburnu tersane bölgesi ve uluslararası denizcilik filolarıyla staj',
            'Karadeniz deniz ekolojisi ve mavi ekonomi araştırmalarında öncü rol'
        ]
    }
];

/* Tarihçe & Kurumsal Sayfası: Kurumsal Değerler ve Yerleşke Kareleri */
const INSTITUTIONAL_VALUES = [
    {
        tone: 'navy',
        badge: 'EĞİTİM & ÖĞRETİM',
        title: 'Evrensel Standartlarda Akademik Kalite',
        desc: '29 akredite birim ve 264 aktif programla öğrenci merkezli, uygulamalı ve sürekli iyileşen teknik ve akademik eğitim.'
    },
    {
        tone: 'uygar',
        badge: 'ARAŞTIRMA & GELİŞTİRME',
        title: 'Bilim ve Teknoloji Odaklı Üretim',
        desc: 'Uygulama ve araştırma merkezleri, MERLAB ve Trabzon Teknokent ekosistemiyle ulusal ve uluslararası Ar-Ge projeleri.'
    },
    {
        tone: 'admin',
        badge: 'TOPLUMSAL KATKI',
        title: 'Bölgesel ve Küresel Sorumluluk',
        desc: 'İnsan haklarına saygılı, hukukun üstünlüğünü gözeten yaklaşım; Farabi Hastanesi ve kamu-sanayi iş birlikleriyle topluma hizmet.'
    }
];

const CAMPUS_HIGHLIGHTS = [
    {
        tag: 'KANUNİ YERLEŞKESİ',
        tone: 'navy',
        title: 'Yeşil ile Mavinin Buluştuğu Merkez Kampüs',
        desc: 'Trabzon Ortahisar’da Karadeniz kıyısına bakan yerleşke; fakülteler, yeşil yürüyüş aksı ve sosyal yaşam alanlarını tek merkezde buluşturur.',
        img: 'img/galeri-1.jpg'
    },
    {
        tag: 'MERKEZ KÜTÜPHANE',
        tone: 'admin',
        title: '1.578.775 Kaynaklık Bilgi Merkezi',
        desc: 'Faik Ahmet Barutçu Merkez Kütüphanesi, geniş basılı ve elektronik koleksiyonuyla öğrencilere ve araştırmacılara modern çalışma ortamı sunar.',
        img: 'img/galeri-2.jpg'
    },
    {
        tag: 'KÜLTÜR & BİLİM',
        tone: 'inst',
        title: 'Prof. Dr. Osman Turan Kongre Merkezi',
        desc: 'Ulusal ve uluslararası kongreler, öğrenci zirveleri, konserler ve bilimsel toplantılara ev sahipliği yapan kültürel buluşma noktası.',
        img: 'img/galeri-3.jpg'
    }
];

/* Kanuni Yerleşkesi Galerisi — 6 Slayt (Gerçek KTÜ Yerleşke Fotoğrafları) */
const GALLERY_DATA = [
    {
        location: 'KANUNİ YERLEŞKESİ • ORTAHİSAR',
        title: 'KTÜ Kanuni Yerleşkesi ve Kampüsü',
        desc: 'Trabzon’da yeşil ile Karadeniz’in buluştuğu ana yerleşke; fakülte binaları, koru yürüyüş yolları ve dinamik kampüs yaşamı.',
        type: 'image',
        src: 'img/galeri-1.jpg'
    },
    {
        location: 'MERKEZ KÜTÜPHANE',
        title: 'Faik Ahmet Barutçu Merkez Kütüphanesi',
        desc: '1.578.775 basılı ve elektronik kaynak, referans salonları ve modern çalışma ortamlarıyla araştırmanın kalbi.',
        type: 'image',
        src: 'img/galeri-2.jpg'
    },
    {
        location: 'KÜLTÜR & KONGRE MERKEZİ',
        title: 'Prof. Dr. Osman Turan Kültür ve Kongre Merkezi',
        desc: 'Uluslararası sempozyumlar, kariyer zirveleri, konserler ve öğrenci kulübü etkinliklerinin buluşma noktası.',
        type: 'image',
        src: 'img/galeri-3.jpg'
    },
    {
        location: 'KAMPÜS MEYDANI',
        title: 'Atatürk ve Nutuk Anıtı',
        desc: '“Hayatta en hakiki mürşit ilimdir” sözüyle Kanuni Yerleşkesi’nin simge meydanı; akademik törenler ve öğrenci buluşmalarına ev sahipliği yapar.',
        type: 'image',
        src: 'img/galeri-4.jpg'
    },
    {
        location: 'ANA GİRİŞ • KANUNİ YERLEŞKESİ',
        title: 'KTÜ Merkez Kapısı',
        desc: 'Trabzon sahil aksından Kanuni Yerleşkesi’ne açılan simge ana giriş kapısı ve kampüs karşılama noktası.',
        type: 'image',
        src: 'img/galeri-5.jpg'
    },
    {
        location: 'SAHİL TESİSLERİ • KARADENİZ',
        title: 'KTÜ Sahil Tesisleri',
        desc: 'Karadeniz kıyısındaki sosyal tesisler, kafeterya, yürüyüş parkurları ve spor alanlarıyla ders dışı yaşamın keyifli durağı.',
        type: 'image',
        src: 'img/galeri-6.jpg'
    }
];

/* 12 Fakülte + Enstitüler + MYO'ları Eksiksiz Kapsayan 28 Gerçek KTÜ Programı (ktu.edu.tr/oidb/programlarimiz) */
const PROGRAMS_DATA = [
    { name: 'Bilgisayar Mühendisliği', faculty: 'Mühendislik Fakültesi', group: 'Fakülteler', code: 'MF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe / %30 İng.' },
    { name: 'Yapay Zekâ ve Veri Mühendisliği', faculty: 'Mühendislik Fakültesi', group: 'Fakülteler', code: 'MF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'İngilizce' },
    { name: 'Elektrik-Elektronik Mühendisliği', faculty: 'Mühendislik Fakültesi', group: 'Fakülteler', code: 'MF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe / İng.' },
    { name: 'Makine Mühendisliği', faculty: 'Mühendislik Fakültesi', group: 'Fakülteler', code: 'MF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'İnşaat Mühendisliği', faculty: 'Mühendislik Fakültesi', group: 'Fakülteler', code: 'MF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe / İng.' },
    { name: 'Yazılım Mühendisliği', faculty: 'Of Teknoloji Fakültesi', group: 'Fakülteler', code: 'OFTF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Enerji Sistemleri Mühendisliği', faculty: 'Of Teknoloji Fakültesi', group: 'Fakülteler', code: 'OFTF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Mimarlık', faculty: 'Mimarlık Fakültesi', group: 'Fakülteler', code: 'MİMF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'İç Mimarlık', faculty: 'Mimarlık Fakültesi', group: 'Fakülteler', code: 'MİMF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Yönetim Bilişim Sistemleri', faculty: 'İktisadi ve İdari Bilimler Fak.', group: 'Fakülteler', code: 'İİBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'EA', lang: 'Türkçe' },
    { name: 'İktisat', faculty: 'İktisadi ve İdari Bilimler Fak.', group: 'Fakülteler', code: 'İİBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'EA', lang: 'Türkçe' },
    { name: 'Uluslararası İlişkiler', faculty: 'İktisadi ve İdari Bilimler Fak.', group: 'Fakülteler', code: 'İİBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'EA', lang: 'Türkçe / İng.' },
    { name: 'Tıp', faculty: 'Tıp Fakültesi', group: 'Fakülteler', code: 'TIPF', tone: 'faculty', degree: 'Lisans (6 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Diş Hekimliği', faculty: 'Diş Hekimliği Fakültesi', group: 'Fakülteler', code: 'DHF', tone: 'faculty', degree: 'Lisans (5 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Eczacılık', faculty: 'Eczacılık Fakültesi', group: 'Fakülteler', code: 'ECZF', tone: 'faculty', degree: 'Lisans (5 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Bilgisayar Bilimleri', faculty: 'Fen Fakültesi', group: 'Fakülteler', code: 'FENF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Matematik', faculty: 'Fen Fakültesi', group: 'Fakülteler', code: 'FENF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Moleküler Biyoloji ve Genetik', faculty: 'Fen Fakültesi', group: 'Fakülteler', code: 'FENF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Psikoloji', faculty: 'Edebiyat Fakültesi', group: 'Fakülteler', code: 'EF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'EA', lang: 'Türkçe' },
    { name: 'Tarih', faculty: 'Edebiyat Fakültesi', group: 'Fakülteler', code: 'EF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SÖZ', lang: 'Türkçe' },
    { name: 'İngiliz Dili ve Edebiyatı', faculty: 'Edebiyat Fakültesi', group: 'Fakülteler', code: 'EF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'DİL', lang: 'İngilizce' },
    { name: 'Hemşirelik', faculty: 'Sağlık Bilimleri Fakültesi', group: 'Fakülteler', code: 'SBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Fizyoterapi ve Rehabilitasyon', faculty: 'Sağlık Bilimleri Fakültesi', group: 'Fakülteler', code: 'SBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Beslenme ve Diyetetik', faculty: 'Sağlık Bilimleri Fakültesi', group: 'Fakülteler', code: 'SBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Deniz Ulaştırma İşletme Müh.', faculty: 'Sürmene Deniz Bilimleri Fak.', group: 'Fakülteler', code: 'SDBF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Orman Mühendisliği', faculty: 'Orman Fakültesi', group: 'Fakülteler', code: 'ORF', tone: 'faculty', degree: 'Lisans (4 Yıl)', score: 'SAY', lang: 'Türkçe' },
    { name: 'Yapay Zekâ ve Veri Mühendisliği (YL)', faculty: 'Fen Bilimleri Enstitüsü', group: 'Enstitüler', code: 'FBE', tone: 'inst', degree: 'Yüksek Lisans', score: 'ALES', lang: 'Türkçe / İng.' },
    { name: 'İşletme Yönetimi (MBA)', faculty: 'Sosyal Bilimler Enstitüsü', group: 'Enstitüler', code: 'SBE', tone: 'inst', degree: 'Yüksek Lisans', score: 'ALES', lang: 'Türkçe' },
    { name: 'Bilgisayar Programcılığı', faculty: 'Trabzon Meslek Yüksekokulu', group: 'MYO', code: 'TMYO', tone: 'myo', degree: 'Önlisans (2 Yıl)', score: 'TYT', lang: 'Türkçe' },
    { name: 'Gemi İnşaatı', faculty: 'Sürmene Abdullah Kanca MYO', group: 'MYO', code: 'SAKMYO', tone: 'myo', degree: 'Önlisans (2 Yıl)', score: 'TYT', lang: 'Türkçe' },
    { name: 'Tıbbi Görüntüleme Teknikleri', faculty: 'Sağlık Hizmetleri MYO', group: 'MYO', code: 'SHMYO', tone: 'myo', degree: 'Önlisans (2 Yıl)', score: 'TYT', lang: 'Türkçe' }
];

const FAQ_DATA = [
    { q: 'KTÜ Kanuni Yerleşkesi’ne şehir merkezinden ulaşım nasıl sağlanır?', a: 'Trabzon Meydan ve havalimanı güzergâhından kalkan belediye otobüsleri ve dolmuşlar ile yerleşke ana kapılarına 10-15 dakikada ulaşabilirsiniz.' },
    { q: 'Bilgi Yönetim Sistemi (BYS) şifremi nasıl alabilirim?', a: 'Yeni kayıt yaptıran öğrenciler, öğrenci numaraları ve T.C. kimlik bilgileriyle BYS giriş ekranındaki "İlk Şifre Oluştur" adımından şifrelerini belirleyebilir.' },
    { q: 'Çift Anadal (ÇAP) ve Yandal başvuruları ne zaman yapılır?', a: 'Başvurular her akademik yılın Güz yarıyılı başında akademik takvimde ilan edilen tarihlerde ilgili fakülte dekanlıklarına yapılır.' },
    { q: 'Erasmus+ değişim programına kimler başvurabilir?', a: 'Genel not ortalaması lisans için en az 2.20, lisansüstü için en az 2.50 olan tüm KTÜ öğrencileri Dış İlişkiler Koordinatörlüğü ilanlarına başvurabilir.' },
    { q: 'Merkez Kütüphane çalışma saatleri nedir?', a: 'Faik Ahmet Barutçu Merkez Kütüphanesi sınav dönemlerinde 7/24, normal dönemlerde ise haftanın her günü gece geç saatlere kadar hizmet vermektedir.' },
    { q: 'Kampüs içinde yurt ve yemekhane imkânları var mı?', a: 'Kanuni Yerleşkesi içerisinde KYK yurtları ve SKSDB tarafından işletilen öğrenci yemekhaneleri ile sosyal tesisler bulunmaktadır.' }
];

/* KTÜ resmi dijital servis kısayolları — doğrudan gerçek KTÜ portallarına açılır */
const QUICK_LINKS = [
    { title: 'BYS', sub: 'Bilgi Yönetim Sistemi', url: 'https://bys.ktu.edu.tr',
      icon: '<rect x="8" y="3" width="12" height="13" rx="2"/><path d="M4 8v11a2 2 0 002 2h11"/>' },
    { title: 'EBYS', sub: 'Elektronik Belge Yönetimi', url: 'https://ebys.ktu.edu.tr',
      icon: '<path d="M14 3H7a2 2 0 00-2 2v14a2 2 0 002 2h10a2 2 0 002-2V8l-5-5z"/><path d="M14 3v5h5"/><path d="M9 16l5-5 2 2-5 5H9v-2z"/>' },
    { title: 'Webmail', sub: 'KTÜ E-Posta Hizmeti', url: 'https://webmail.ktu.edu.tr',
      icon: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>' },
    { title: 'AVESİS', sub: 'Akademik Veri & Araştırma', url: 'https://avesis.ktu.edu.tr',
      icon: '<path d="M6 21h12"/><path d="M12 18a6 6 0 006-6"/><path d="M12 18v3"/><rect x="8.5" y="3" width="4" height="9" rx="1" transform="rotate(25 10.5 7.5)"/><path d="M6 14h4"/>' },
    { title: 'Kalite & Strateji', sub: 'Plan, Performans, Süreç', url: 'https://www.ktu.edu.tr/kalite',
      icon: '<rect x="4" y="4" width="16" height="16" rx="2"/><path d="M8.5 12.5l2.5 2.5 4.5-5"/>' },
    { title: 'KİK', sub: 'Kurumsal İletişim Koordinatörlüğü', url: 'https://www.ktu.edu.tr/kik',
      icon: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>' },
    { title: 'Kütüphane', sub: 'Merkez Kütüphane', url: 'https://www.ktu.edu.tr/library',
      icon: '<path d="M5 4a2 2 0 012-2h12v16H7a2 2 0 00-2 2V4z"/><path d="M5 20a2 2 0 002 2h12"/>' },
    { title: 'UZEM', sub: 'KTÜ Uzaktan Eğitim', url: 'https://uek.ktu.edu.tr/',
      icon: '<circle cx="12" cy="11" r="2"/><path d="M8.5 7.5a5 5 0 000 7M15.5 7.5a5 5 0 010 7M5.5 4.5a9 9 0 000 13M18.5 4.5a9 9 0 010 13M12 13v8"/>' }
];

/* Birim renkleri: Tailwind sınıfları tam yazıldığı için derlenmiş CSS'e girer (satır içi stil yok) */
const UNIT_CLASS = {
    navy:    { bg: 'bg-ktu-navy',    borderL: 'border-l-ktu-navy',    borderT: 'border-t-ktu-navy' },
    faculty: { bg: 'bg-ktu-faculty', borderL: 'border-l-ktu-faculty', borderT: 'border-t-ktu-faculty' },
    admin:   { bg: 'bg-ktu-admin',   borderL: 'border-l-ktu-admin',   borderT: 'border-t-ktu-admin' },
    inst:    { bg: 'bg-ktu-inst',    borderL: 'border-l-ktu-inst',    borderT: 'border-t-ktu-inst' },
    myo:     { bg: 'bg-ktu-myo',     borderL: 'border-l-ktu-myo',     borderT: 'border-t-ktu-myo' },
    uygar:   { bg: 'bg-ktu-uygar',   borderL: 'border-l-ktu-uygar',   borderT: 'border-t-ktu-uygar' },
    rector:  { bg: 'bg-ktu-rector',  borderL: 'border-l-ktu-rector',  borderT: 'border-t-ktu-rector' },
    board:   { bg: 'bg-ktu-board',   borderL: 'border-l-ktu-board',   borderT: 'border-t-ktu-board' }
};

/* ---------- KTÜ RESMİ MEGA MENÜ YAPISI (Soldaki Büyük Menü -> Sağa Açılır) ---------- */
const KTU_MEGA_MENU = [
    {
        id: 'kurumsal',
        title: 'KURUMSAL',
        groups: [
            {
                name: 'Genel',
                links: [
                    { label: 'Tarihçe', url: 'tarihce.html' },
                    { label: 'Rektör Mesajı', url: 'https://www.ktu.edu.tr/tr/rektor-mesaji' },
                    { label: 'Misyon ve Vizyon', url: 'tarihce.html' },
                    { label: 'Genel Tanıtım', url: 'tarihce.html' },
                    { label: 'Tanıtım Sunumu', url: 'https://www.ktu.edu.tr/tr/tanitim-sunumu' },
                    { label: 'Sosyal Yaşam', url: 'index.html#kampus-galeri' },
                    { label: 'Harita', url: 'iletisim.html#yerleske-harita' },
                    { label: 'Sanal Gezinti', url: 'http://tanitim.ktu.edu.tr/' },
                    { label: 'Fahri Doktora', url: 'https://www.ktu.edu.tr/tr/fahridoktoraunvaniverilenler' },
                    { label: 'Kalite Güvence Sistemi', url: 'https://www.ktu.edu.tr/kalite' },
                    { label: 'Stratejik Plan 2024-2028', url: 'https://www.ktu.edu.tr/dosyalar/tr_JQFYj.pdf' },
                    { label: 'Uluslararası Üyeliklerimiz', url: 'https://www.ktu.edu.tr/yonetim/uluslararasiuyeliklerimiz' },
                    { label: 'Akredite Birimler', url: 'https://www.ktu.edu.tr/kalite/akreditasyon-belgelendirme-ve-kalite-tarihcemiz' },
                    { label: 'Kurumsal Kimlik', url: 'https://www.ktu.edu.tr/kik/kurumsalkimlikrehberi' },
                    { label: 'Sayılarla KTÜ', url: 'index.html#sayilarla-ktu' },
                    { label: 'Mevzuat', url: 'https://kms.kaysis.gov.tr/Home/Kurum/24129208' },
                    { label: 'KVKK Aydınlatma Metni', url: 'https://www.ktu.edu.tr/kvkb/aydinlatmametni' },
                    { label: 'Basında KTÜ', url: 'index.html#haberlerSection' }
                ]
            },
            {
                name: 'Yönetim',
                links: [
                    { label: 'Rektör', url: 'https://www.ktu.edu.tr/tr/rektor' },
                    { label: 'Rektör Yardımcıları', url: 'https://www.ktu.edu.tr/tr/rektor-yardimcilari' },
                    { label: 'Üniversite Senatosu', url: 'https://www.ktu.edu.tr/tr/universitesenatosu' },
                    { label: 'Üniversite Yönetim Kurulu', url: 'https://www.ktu.edu.tr/tr/universiteyonetimkurulu' },
                    { label: 'Rektör Danışmanları', url: 'https://www.ktu.edu.tr/tr/rektordanismanlari' },
                    { label: 'Genel Sekreter', url: 'https://www.ktu.edu.tr/genelsekreterlik/genel-sekreter' },
                    { label: 'Genel Sekreter Yardımcıları', url: 'https://www.ktu.edu.tr/genelsekreterlik/genelsekreteryardimcilari' },
                    { label: 'Daire Başkanları', url: 'https://www.ktu.edu.tr/tr/dairebaskanlari' },
                    { label: 'İç Denetim Birimi Başkanlığı', url: 'https://www.ktu.edu.tr/icdenetim' },
                    { label: 'Organizasyon Şeması', url: 'https://www.ktu.edu.tr/tr/organizasyonsemasi' },
                    { label: 'Akademik Yapı', url: 'https://www.ktu.edu.tr/tr/akademikyapi' },
                    { label: 'Önceki Rektörlerimiz', url: 'https://www.ktu.edu.tr/tr/oncekirektorlerimiz' }
                ]
            },
            {
                name: 'Bağlı Birimler',
                links: [
                    { label: 'Kurumsal İletişim Koordinatörlüğü', url: 'https://www.ktu.edu.tr/kik' },
                    { label: 'Kurumsal Gelişim ve Planlama Koordinatörlüğü', url: 'https://www.ktu.edu.tr/yonetim' },
                    { label: 'Dış İlişkiler Genel Koordinatörlüğü', url: 'https://www.ktu.edu.tr/digk' },
                    { label: 'Dijital Dönüşüm Ofisi', url: 'https://www.ktu.edu.tr/ddo' },
                    { label: 'Proje Üretim Merkezi', url: 'https://www.ktu.edu.tr/pum' },
                    { label: 'Öğretim Üyesi Yetiştirme Programı Koordinatörlüğü', url: 'https://www.ktu.edu.tr/oyp' },
                    { label: 'MYO Koordinatörlüğü', url: 'https://www.ktu.edu.tr/meyok' },
                    { label: 'Kültür Hizmetleri Koordinatörlüğü', url: 'https://www.ktu.edu.tr/kongremerkezleri' },
                    { label: 'Mezunlarla İlişkiler Koordinatörlüğü', url: 'https://www.ktu.edu.tr/mezun' },
                    { label: 'YLSY Burs Koordinatörlüğü', url: 'https://www.ktu.edu.tr/ylsy' },
                    { label: 'Üniversite Seçmeli Dersler Koordinatörlüğü', url: 'https://www.ktu.edu.tr/usec' },
                    { label: 'Kişisel Verilerin Korunması Birimi', url: 'https://www.ktu.edu.tr/kvkb' },
                    { label: 'Öğretme ve Öğrenme Merkezi', url: 'https://www.ktu.edu.tr/omer' },
                    { label: 'Teknoloji Yarışmaları Koordinatörlüğü', url: 'https://www.ktu.edu.tr/tyk' },
                    { label: 'Araştırma Koordinatörlüğü', url: 'https://www.ktu.edu.tr/ark' }
                ]
            },
            {
                name: 'Kurullar ve Komisyonlar',
                links: [
                    { label: 'İç Kontrol', url: 'https://www.ktu.edu.tr/sgdb/ickontrol' },
                    { label: 'Kalite Komisyonu', url: 'https://www.ktu.edu.tr/kalite/kalite-komisyonu' },
                    { label: 'Strateji Geliştirme Kurulu', url: 'https://www.ktu.edu.tr/yonetim/stratejigelistirmekurulu' },
                    { label: 'Araştırma Üst Kurulu', url: 'https://www.ktu.edu.tr/arastirmauniversitesi' },
                    { label: 'Eğitim Komisyonu', url: 'https://www.ktu.edu.tr/yonetim/egitimkomisyonu' },
                    { label: 'KTÜ Şehir İş Birliği Komisyonu', url: 'https://www.ktu.edu.tr/sehirisbirligi' },
                    { label: 'KTÜ Danışma Kurulu', url: 'https://www.ktu.edu.tr/yonetim/danismakurulu' },
                    { label: 'Uluslararasılaşma Çalışma Grubu', url: 'https://www.ktu.edu.tr/yonetim/uluslararasilasmacalismagrubu' },
                    { label: 'Akreditasyon Çalışma Grubu', url: 'https://www.ktu.edu.tr/yonetim/akreditasyoncalismagrubu' },
                    { label: 'Sanayi İş Birliği Çalışma Grubu', url: 'https://www.ktu.edu.tr/yonetim/sanayiisbirligicalismagrubu' },
                    { label: 'Enstitü Çalışma Grubu', url: 'https://www.ktu.edu.tr/yonetim/enstitucalismagrubu' },
                    { label: 'UYGAR Çalışma Grubu', url: 'https://www.ktu.edu.tr/yonetim/uygulamavearastirmamerkezlericalismagrubu' },
                    { label: 'Bilimsel Araştırma Projeleri Komisyonu', url: 'https://www.ktu.edu.tr/bapb/bap-komisyonu' },
                    { label: 'Etik Kurullar', url: 'https://www.ktu.edu.tr/tr/etikkurullar' },
                    { label: 'Uluslararası Danışma Kurulu', url: 'https://www.ktu.edu.tr/udk' },
                    { label: 'Yayın Komisyonu', url: 'https://www.ktu.edu.tr/tr/ktuyayinlari/tab1' },
                    { label: 'Toplumsal Katkı Komisyonu', url: 'https://www.ktu.edu.tr/toplumsalkatki/toplumsal-katki-komisyonu' },
                    { label: 'Uluslararası Akademisyen Bilgilendirmesi', url: 'https://www.ktu.edu.tr/personel/information-for-international-academic-staff' }
                ]
            }
        ]
    },
    {
        id: 'ogrenci',
        title: 'ÖĞRENCİ',
        groups: [
            {
                name: 'Birimler',
                links: [
                    { label: 'Öğrenci İşleri Daire Başkanlığı', url: 'https://www.ktu.edu.tr/oidb' },
                    { label: 'Uluslararası Öğrenci Birimi', url: 'https://www.ktu.edu.tr/uoik' },
                    { label: 'Türkçe Öğretimi Uyg. ve Araş. Mrk.', url: 'https://www.ktu.edu.tr/tomer' },
                    { label: 'Değişim Programları (Erasmus+)', url: 'https://www.ktu.edu.tr/ofinaf' },
                    { label: 'Kariyer Geliştirme Uyg. ve Araş. Mrk.', url: 'https://www.ktu.edu.tr/kariyer' },
                    { label: 'Dezavantajlı Gruplar Birimi', url: 'https://www.ktu.edu.tr/engelli' },
                    { label: 'Öğrenci Kulüpleri', url: 'https://www.ktu.edu.tr/sks/ogrencikulupleri' }
                ]
            },
            {
                name: 'E-Öğrenci',
                links: [
                    { label: 'Öğrenci Girişi', url: 'https://bys.ktu.edu.tr/BYS/bys.aspx?giris=3' },
                    { label: 'Mezun Bilgi Sistemi', url: 'https://mezun.ktu.edu.tr/' },
                    { label: 'Staj İşlemleri', url: 'https://www.ktu.edu.tr/sks/staj' },
                    { label: 'Memnuniyet Anketi', url: 'https://www.ktu.edu.tr/yonetim/memnuniyetanketleri' },
                    { label: 'Bize Yazın', url: 'iletisim.html' }
                ]
            },
            {
                name: 'Eğitim',
                links: [
                    { label: 'Akademik Takvim', url: 'https://www.ktu.edu.tr/oidb/akademiktakvim' },
                    { label: 'AKTS Ders Bilgi Paketi', url: 'https://www.ktu.edu.tr/tr/katalog' },
                    { label: 'Dönem Dersleri', url: 'https://dy2.ktu.edu.tr/donemDersleri/' },
                    { label: 'Ders Programı', url: 'http://dersprogrami.ktu.edu.tr' },
                    { label: 'Uzaktan Eğitim Merkezi', url: 'https://www.ktu.edu.tr/uzem' },
                    { label: 'Sürekli Eğitim Merkezi', url: 'https://www.ktu.edu.tr/sem' }
                ]
            },
            {
                name: 'Aday Öğrenci',
                links: [
                    { label: 'Aday Öğrencilerimiz', url: 'http://aday.ktu.edu.tr/' },
                    { label: 'Programını Bul', url: 'programlar.html' },
                    { label: 'Fakülteler', url: 'index.html#fakultelerSection' },
                    { label: 'YKS & Kayıt Rehberi', url: 'https://www.ktu.edu.tr/oidb' },
                    { label: 'Lisansüstü Başvuru', url: 'https://www.ktu.edu.tr/fbe' },
                    { label: 'Uluslararası Öğrenci (KTÜ-YÖS)', url: 'https://www.ktu.edu.tr/uoik' },
                    { label: 'Sıkça Sorulan Sorular', url: 'iletisim.html' }
                ]
            },
            {
                name: 'Kampüs Yaşamı',
                links: [
                    { label: 'Merkez Kütüphane', url: 'https://www.ktu.edu.tr/library' },
                    { label: 'Yemek Menüsü & Yemekhaneler', url: 'https://www.ktu.edu.tr/sks' },
                    { label: 'Sahil Tesisleri & Spor', url: 'index.html#kampus-galeri' },
                    { label: 'Barınma & Yurtlar', url: 'https://www.ktu.edu.tr/sks' },
                    { label: 'Sağlık ve Rehberlik (SKSDB)', url: 'https://www.ktu.edu.tr/sks' }
                ]
            }
        ]
    },
    {
        id: 'akademik',
        title: 'AKADEMİK',
        groups: [
            {
                name: 'Fakülteler',
                links: [
                    { label: 'Diş Hekimliği Fakültesi', url: 'https://www.ktu.edu.tr/dents' },
                    { label: 'Eczacılık Fakültesi', url: 'https://www.ktu.edu.tr/eczacilik' },
                    { label: 'Edebiyat Fakültesi', url: 'https://www.ktu.edu.tr/edebiyat' },
                    { label: 'Fen Fakültesi', url: 'https://www.ktu.edu.tr/fen' },
                    { label: 'İktisadi ve İdari Bilimler Fakültesi', url: 'https://www.ktu.edu.tr/iibf' },
                    { label: 'Mimarlık Fakültesi', url: 'https://www.ktu.edu.tr/mimfakulte' },
                    { label: 'Mühendislik Fakültesi', url: 'https://www.ktu.edu.tr/muhendislik' },
                    { label: 'Of Teknoloji Fakültesi', url: 'https://www.ktu.edu.tr/ofteknoloji' },
                    { label: 'Orman Fakültesi', url: 'https://www.ktu.edu.tr/orman' },
                    { label: 'Sağlık Bilimleri Fakültesi', url: 'https://www.ktu.edu.tr/sbf' },
                    { label: 'Sürmene Deniz Bilimleri Fakültesi', url: 'https://www.ktu.edu.tr/deniz' },
                    { label: 'Tıp Fakültesi', url: 'https://www.ktu.edu.tr/med' }
                ]
            },
            {
                name: 'Enstitüler',
                links: [
                    { label: 'Adli Bilimler Enstitüsü', url: 'https://www.ktu.edu.tr/adlibilim' },
                    { label: 'Afet Araştırma Enstitüsü', url: 'https://www.ktu.edu.tr/afet' },
                    { label: 'Deniz Bilimleri ve Teknolojisi Enstitüsü', url: 'https://www.ktu.edu.tr/dbte' },
                    { label: 'Fen Bilimleri Enstitüsü', url: 'https://www.ktu.edu.tr/fbe' },
                    { label: 'Karadeniz Araştırmaları Enstitüsü', url: 'https://www.ktu.edu.tr/kae' },
                    { label: 'Sağlık Bilimleri Enstitüsü', url: 'https://www.ktu.edu.tr/sabe' },
                    { label: 'Sosyal Bilimler Enstitüsü', url: 'https://www.ktu.edu.tr/sbe' }
                ]
            },
            {
                name: 'Yüksekokullar',
                links: [
                    { label: 'Yabancı Diller Yüksekokulu', url: 'https://www.ktu.edu.tr/ydyo' }
                ]
            },
            {
                name: 'Meslek Yüksekokulları',
                links: [
                    { label: 'Araklı Ali Cevat Özyurt Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/aacomyo' },
                    { label: 'Arsin Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/arsinmyo' },
                    { label: 'Çaykara Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/caykaramyo' },
                    { label: 'Maçka Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/mackamyo' },
                    { label: 'Of Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/ofmyo' },
                    { label: 'Sağlık Hizmetleri Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/shmyo' },
                    { label: 'Sürmene Abdullah Kanca Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/akmyo' },
                    { label: 'Trabzon Meslek Yüksekokulu', url: 'https://www.ktu.edu.tr/trabzonmyo' }
                ]
            },
            {
                name: 'Rektörlüğe Bağlı Bölümler',
                links: [
                    { label: 'Atatürk İlkeleri ve İnkılap Tarihi Bölümü', url: 'https://www.ktu.edu.tr/inktar' },
                    { label: 'Beden Eğitimi Bölümü', url: 'https://www.ktu.edu.tr/bedenegitimi' },
                    { label: 'Güzel Sanatlar Bölümü', url: 'https://www.ktu.edu.tr/guzelsanatlar' },
                    { label: 'Türk Dili Bölümü', url: 'https://www.ktu.edu.tr/turkdili' },
                    { label: 'Yabancı Diller Bölümü', url: 'https://www.ktu.edu.tr/ydyo' }
                ]
            },
            {
                name: 'Akademik Kaynaklar',
                links: [
                    { label: 'Tüm Programlar', url: 'programlar.html' },
                    { label: 'AVESİS Akademik Veri', url: 'https://avesis.ktu.edu.tr/' },
                    { label: 'Ders Bilgi Paketi (ECTS)', url: 'https://www.ktu.edu.tr/tr/katalog' },
                    { label: 'Akademik Kadro İlanları', url: 'https://www.ktu.edu.tr/personel' }
                ]
            }
        ]
    },
    {
        id: 'idari',
        title: 'İDARİ',
        groups: [
            {
                name: 'Genel Sekreterlik',
                links: [
                    { label: 'Genel Sekreterlik', url: 'https://www.ktu.edu.tr/genelsekreterlik' },
                    { label: 'Üniversite Yönetim Kurulu Kararları', url: 'https://www.ktu.edu.tr/genelsekreterlik/universiteyonetimkurulukararlari' },
                    { label: 'Senato Kararları', url: 'https://www.ktu.edu.tr/genelsekreterlik/senatokararlari' },
                    { label: 'Süreçler, Prosedürler, İş Akışları', url: 'https://www.ktu.edu.tr/genelsekreterlik/prosedurler' },
                    { label: 'Formlar', url: 'https://www.ktu.edu.tr/tr/formlar' },
                    { label: 'KTÜ İdari Takvim', url: 'https://www.ktu.edu.tr/genelsekreterlik/ktuidaritakvim' }
                ]
            },
            {
                name: 'Daire Başkanlıkları',
                links: [
                    { label: 'Bilgi İşlem Daire Başkanlığı', url: 'https://www.ktu.edu.tr/bilgiislem' },
                    { label: 'İdari ve Mali İşler Daire Başkanlığı', url: 'https://www.ktu.edu.tr/idarimali' },
                    { label: 'Kütüphane ve Dokümantasyon Daire Başkanlığı', url: 'https://www.ktu.edu.tr/library' },
                    { label: 'Öğrenci İşleri Daire Başkanlığı', url: 'https://www.ktu.edu.tr/oidb' },
                    { label: 'Personel Daire Başkanlığı', url: 'https://www.ktu.edu.tr/personel' },
                    { label: 'Sağlık Kültür ve Spor Daire Başkanlığı', url: 'https://www.ktu.edu.tr/sks' },
                    { label: 'Strateji Geliştirme Daire Başkanlığı', url: 'https://www.ktu.edu.tr/sgdb' },
                    { label: 'Yapı İşleri ve Teknik Daire Başkanlığı', url: 'https://www.ktu.edu.tr/yapiisleri' }
                ]
            },
            {
                name: 'Diğer Birimler',
                links: [
                    { label: 'Döner Sermaye İşletme Müdürlüğü', url: 'https://www.ktu.edu.tr/donersermaye' },
                    { label: 'Hukuk Müşavirliği', url: 'https://www.ktu.edu.tr/hukukmusavirligi' },
                    { label: 'Sivil Savunma Uzmanlığı', url: 'https://www.ktu.edu.tr/sivilsavunma' },
                    { label: 'İşyeri Sağlık ve Güvenlik Birimi', url: 'https://www.ktu.edu.tr/isgb' },
                    { label: 'Bilgi Edinme Birimi', url: 'https://www.ktu.edu.tr/bilgiedinme' },
                    { label: 'Sıfır Atık Koordinatörlüğü', url: 'https://www.ktu.edu.tr/sifiratik' }
                ]
            },
            {
                name: 'İdari Sistemler',
                links: [
                    { label: 'EBYS Belge Yönetimi', url: 'https://ebys.ktu.edu.tr/' },
                    { label: 'KTÜ Webmail', url: 'https://www.ktu.edu.tr/bilgiislem/eposta' },
                    { label: 'Personel Portalı', url: 'https://bys.ktu.edu.tr/' },
                    { label: 'İhale ve Satın Alma', url: 'https://www.ktu.edu.tr/tr/satinalmailanlari' }
                ]
            }
        ]
    },
    {
        id: 'arastirma',
        title: 'ARAŞTIRMA',
        groups: [
            {
                name: 'Uygulama ve Araştırma Merkezleri',
                links: [
                    { label: 'Arı ve Arı Ürünleri UYGAR', url: 'https://www.ktu.edu.tr/apimer' },
                    { label: 'Çevre ve İklim Değişikliği UYGAR', url: 'https://www.ktu.edu.tr/cevreuam' },
                    { label: 'Deney Hayvanları UYGAR', url: 'https://www.ktu.edu.tr/deham' },
                    { label: 'Deprem ve Yapı Sağlığı UYGAR', url: 'https://www.ktu.edu.tr/de-yas' },
                    { label: 'Fındık Çay UYGAR', url: 'https://www.ktu.edu.tr/findikcayuam' },
                    { label: 'Heyelan UYGAR', url: 'https://www.ktu.edu.tr/huam' },
                    { label: 'İlaç ve Farmasötik Teknoloji UYGAR', url: 'https://www.ktu.edu.tr/ilafar' },
                    { label: 'Kadın ve Aile Çalışmaları UYGAR', url: 'https://www.ktu.edu.tr/kadinarastirmalari' },
                    { label: 'Kariyer Geliştirme UYGAR', url: 'https://www.ktu.edu.tr/kariyer' },
                    { label: 'Manyetik Malzemeler Tasarım ve Üretim UYGAR', url: 'https://www.ktu.edu.tr/manyetam' },
                    { label: 'Medikal Cihaz Tasarım ve Üretimi UYGAR', url: 'https://www.ktu.edu.tr/metam' },
                    { label: 'Merkezi Araştırma Laboratuvarı UYGAR', url: 'https://www.ktu.edu.tr/merlab' },
                    { label: 'Sensör ve Dedektör Teknolojileri UYGAR', url: 'https://www.ktu.edu.tr/setam' },
                    { label: 'Stratejik Araştırma Merkezi', url: 'https://www.ktu.edu.tr/sam' },
                    { label: 'Sürekli Eğitim UYGAR', url: 'https://www.ktu.edu.tr/sem' },
                    { label: 'Teknoloji Transferi UYGAR', url: 'https://www.ktu.edu.tr/tto' },
                    { label: 'Türkçe Öğretimi UYGAR', url: 'https://www.ktu.edu.tr/tomer' },
                    { label: 'Uzaktan Eğitim UYGAR', url: 'https://www.ktu.edu.tr/uzem' },
                    { label: 'Yapay Zeka ve Veri Bilimi UYGAR', url: 'https://www.ktu.edu.tr/yapayzekaveribilimi' }
                ]
            },
            {
                name: 'Laboratuvarlar',
                links: [
                    { label: 'KTÜLabs', url: 'https://ktulabs.ktu.edu.tr/' },
                    { label: 'Merkezi Araştırma Laboratuvarı', url: 'https://www.ktu.edu.tr/merlab' }
                ]
            },
            {
                name: 'Etik Kurullar',
                links: [
                    { label: 'Diş Hekimliği Fakültesi Bilimsel Araştırmalar Etik Kurulu', url: 'https://www.ktu.edu.tr/dentsbaek' },
                    { label: 'Fen ve Mühendislik Etik Kurulu', url: 'https://www.ktu.edu.tr/fmek' },
                    { label: 'Hayvan Deneyleri Yerel Etik Kurulu', url: 'https://www.ktu.edu.tr/hhdyek' },
                    { label: 'Klinik Araştırmalar Etik Kurulu', url: 'https://www.ktu.edu.tr/kaek' },
                    { label: 'Sağlık Bilimleri Bilimsel Araştırmalar Etik Kurulu', url: 'https://www.ktu.edu.tr/sbbaek' },
                    { label: 'Sağlık Bilimleri Etik Kurulu', url: 'https://www.ktu.edu.tr/sbek' },
                    { label: 'Sosyal ve Beşeri Bilimler Etik Kurulu', url: 'https://www.ktu.edu.tr/sbbek' },
                    { label: 'Sucul Omurgalı Canlı Deneyleri Yerel Etik Kurulu', url: 'https://www.ktu.edu.tr/socyek' },
                    { label: 'Tıp Fakültesi Bilimsel Araştırmalar Etik Kurulu', url: 'https://www.ktu.edu.tr/tfbaek' }
                ]
            },
            {
                name: 'Proje',
                links: [
                    { label: 'BAP Koordinasyon Birimi', url: 'https://www.ktu.edu.tr/bapb' },
                    { label: 'Proje Etkinlikleri', url: 'https://www.ktu.edu.tr/projeetkinlikleri' },
                    { label: 'Düşünden Gerçeğine Proje Pazarı', url: 'https://www.ktu.edu.tr/projepazari' }
                ]
            },
            {
                name: 'Diğer',
                links: [
                    { label: 'Dergilerimiz', url: 'https://www.ktu.edu.tr/tr/dergilerimiz' },
                    { label: 'KTÜ Yayınları', url: 'https://www.ktu.edu.tr/tr/ktuyayinlari' },
                    { label: 'Trabzon Teknokent', url: 'https://www.trabzonteknokent.com.tr/' },
                    { label: 'Araştırma Grupları', url: 'https://avesis.ktu.edu.tr/arastirma-gruplari' },
                    { label: 'Akademik Yazma Merkezi', url: 'https://www.ktu.edu.tr/awc' },
                    { label: 'AVESİS Araştırma Portalı', url: 'https://avesis.ktu.edu.tr/' },
                    { label: 'Araştırma Üniversitesi Vizyonu', url: 'index.html#odak-alanlari' }
                ]
            }
        ]
    },
    {
        id: 'international',
        title: 'INTERNATIONAL',
        directUrl: 'https://ktu.edu.tr/oir'
    },
    {
        id: 'hizli-erisim',
        title: 'HIZLI ERİŞİM',
        groups: [
            {
                name: 'E-Hizmetler',
                links: [
                    { label: 'KTÜ E-Posta', url: 'https://www.ktu.edu.tr/bilgiislem/eposta' },
                    { label: 'KTÜ AVES', url: 'https://avesis.ktu.edu.tr/' },
                    { label: 'KTÜ BAPSİS', url: 'https://bapsis.ktu.edu.tr/' },
                    { label: 'KTÜ DAPSİS', url: 'https://dapsis.ktu.edu.tr/' },
                    { label: 'KTÜ APSİS', url: 'https://apsis.ktu.edu.tr/' },
                    { label: 'Web Yönetim Sistemi', url: 'https://www.ktu.edu.tr/wys' },
                    { label: 'Online KTÜ', url: 'https://online.ktu.edu.tr/' },
                    { label: 'Kampüs Kart', url: 'https://kampuskart.ktu.edu.tr/User/Login' },
                    { label: 'Salon Kullanım Talebi', url: 'https://www.ktu.edu.tr/tr/salonkullanimtalebi' },
                    { label: 'Satın Alma İlanları', url: 'https://www.ktu.edu.tr/tr/satinalmailanlari' },
                    { label: 'Kulüp Yönetim Sistemi', url: 'https://kulup.ktu.edu.tr/' },
                    { label: 'Destek Sistemleri', url: 'https://www.ktu.edu.tr/web/destek-sistemleri' }
                ]
            },
            {
                name: 'Bilgi İşlem',
                links: [
                    { label: 'Elektronik Belge Yönetim Sistemi', url: 'https://ebys.ktu.edu.tr/' },
                    { label: 'Bilgi İşlem Destek Sistemi', url: 'https://roundcube.ktu.edu.tr/hesk/' },
                    { label: 'Bilgi İşlem Yardım Kılavuzu', url: 'https://www.ktu.edu.tr/bilgiislem/yardimkilavuzu' },
                    { label: 'Bilgi Yönetim Sistemi', url: 'https://bys.ktu.edu.tr/' },
                    { label: 'Tahakkuk Ek Ders', url: 'https://dy2.ktu.edu.tr/tahakkuk/' }
                ]
            },
            {
                name: 'Eğitim',
                links: [
                    { label: 'Memur Akademisi', url: 'https://www.ktu.edu.tr/akademi' },
                    { label: 'İş Sağlığı ve Güvenliği Temel Eğitimi', url: 'https://isg.ktu.edu.tr:8075/' },
                    { label: 'Uzaktan Eğitim Sistemi', url: 'https://acikders.ktu.edu.tr/login/index.php' },
                    { label: 'Ders Programı', url: 'http://dersprogrami.ktu.edu.tr/' }
                ]
            },
            {
                name: 'Toplumsal Hizmetler',
                links: [
                    { label: 'Diş Hekimliği Fakültesi Hastanesi', url: 'https://www.ktu.edu.tr/dents' },
                    { label: 'Farabi Hastanesi', url: 'https://www.ktu.edu.tr/farabi' },
                    { label: 'Sosyal Tesisler', url: 'index.html#kampus-galeri' },
                    { label: 'Kültür ve Kongre Merkezleri', url: 'index.html#kampus-galeri' },
                    { label: 'Ziyaretçi Kayıt Formu', url: 'https://www.ktu.edu.tr/kik/ziyaretkayitformu' },
                    { label: 'Toplumsal ve Kültürel Etkinlikler Salon Takvimi', url: 'https://www.ktu.edu.tr/tr/salontakvimi' },
                    { label: '1955KTÜ Online Satış Mağazası', url: 'https://1955ktu.com/' },
                    { label: 'Toplumsal Katkı Komisyonu', url: 'https://www.ktu.edu.tr/toplumsalkatki' }
                ]
            }
        ]
    }
];
