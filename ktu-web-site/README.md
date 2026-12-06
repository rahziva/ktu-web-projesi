# KTÜ Resmi Web Sitesi Tasarım Projesi — Grup 7

Karadeniz Teknik Üniversitesi (KTÜ) için **Web Tasarımı** dersi kapsamında hazırlanan modern, kurumsal kimlik uyumlu, çok dilli ve duyarlı (responsive) web sitesi projesidir.
Bu proje **eğitim amaçlı bir tasarımdır**; `ktu.edu.tr` veya başka bir sitenin kaynak kodundan kopyalanmamıştır.

- **Grup No:** Grup 7
- **Ders:** Web Tasarımı
- **Teslim ve Sunum Tarihi:** 07.12.2026

## Grup Üyeleri ve İş Bölümü

| Öğrenci No | Ad Soyad | Sorumlu Olduğu Bölümler ve Yaptığı İşler |
|---|---|---|
| 445212 | Yusuf Muhammed Şahin | Proje mimarisi, HTML5/CSS/JS geliştirme, yapay zekâ istem (prompt) yönetimi, KTÜ Kurumsal Kimlik Rehberi (S.03-2020) uyarlaması, 12 fakülteli Fakülteler Vitrini, 7 kategorili sağa açılan KTÜ Mega Menüsü (203 resmi KTÜ bağlantısı + yerel sayfa yönlendirmeleri), kısaltma/yazım hatası toleranslı akıllı site içi arama motoru, TR/EN/AR çoklu dil ve RTL desteği (`js/i18n.js`), Programını Bul filtreleme sistemi, Tarihçe & Kurumsal ve İletişim & SSS sayfaları, kod testleri ve hata ayıklama. |
| 445219 | Miraç Korkmaz | KTÜ Kanuni Yerleşkesi ana sayfa hero tanıtım videosunun (`video/ktu-tanitim.mp4`) çekimi ve hazırlanması, video boyut/format optimizasyonu, video kapak görseli (`img/hero-kapak.jpg`) ve gerçek kampüs fotoğraflarının temini. |

## Öne Çıkan Özellikler

- **Hero Video (+5 Bonus):** Kanuni Yerleşkesi'nde grup üyelerince çekilmiş, `autoplay muted loop playsinline` öznitelikli, okunaklılık karartmalı yerel H.264 video (`video/ktu-tanitim.mp4`, ~9,24 MB).
- **1 Ana Sayfa + 3 Farklı Türde Alt Sayfa:** Ana sayfa (`index.html`), kurumsal tanıtım (`tarihce.html`), canlı arama/filtreleme (`programlar.html`) ve iletişim formu + SSS akordeonu + harita (`iletisim.html`). Tüm sayfalarda ortak header ve footer bulunur.
- **Sağa Açılan 7 Kategorili KTÜ Mega Menüsü:** Soldaki tam menü içinde *KURUMSAL, ÖĞRENCİ, AKADEMİK, İDARİ, ARAŞTIRMA, INTERNATIONAL, HIZLI ERİŞİM* kategorileri, hover/tıklama ile sağa açılan buzlu cam alt panel, 203 resmi KTÜ bağlantısı (sitemizde karşılığı olan Tarihçe, Harita, Sayılarla KTÜ, Sosyal Yaşam vb. doğrudan yerel sayfalara yönlendirilir) ve 2 sütunlu kompakt mini ikonlu/açıklamalı KTÜ Dijital Servisler.
- **Akıllı Site İçi Arama Motoru:** Sol menüdeki *Site İçi Arama* sekmesi, üst arama butonu veya `Ctrl+K` kısayoluyla açılır; tüm üniversite menüsü, fakülteler, programlar, dijital servisler, haberler, duyurular, etkinlikler ve SSS dahil 300+ kaydı tarar. Kısaltma (`YBS`, `BYS`, `EBYS`, `MIS`), eş anlamlı kelime, 1 harflik yazım hatası toleransı, kategori filtre sekmeleri, klavye navigasyonu (`↑`/`↓`/`Enter`/`Esc`) ve son aramalar (`sessionStorage`) desteği sunar.
- **Çoklu Dil Desteği (Türkçe / English / العربية):** Üst menüdeki *DİLLER* sekmesinden anında dil değiştirilebilir; tercih `localStorage` ile sayfalar arasında korunur. Tüm statik metinler, dinamik kartlar, 220 mega menü bağlantısı ve arama arayüzü 3 dilde çalışır; Arapça seçiminde sayfa otomatik sağdan sola (`dir="rtl"`) düzene geçer.
- **Geniş Detay Modalları:** Haber, duyuru, etkinlik, fakülte, program ve SSS kartları geniş, okunaklı modal pencerelerde (`max-width: 54rem`) açılır.

## Kullanılan Şablon

**Hazır bir şablon kullanılmamıştır.** Tüm sayfalar, bileşenler ve stiller sıfırdan; KTÜ Kurumsal Kimlik Rehberi (S.03-2020) renk, oran ve tipografi ilkelerine göre yapay zekâ araçları desteğiyle geliştirilmiştir.

## Kullanılan Yapay Zekâ Araçları

| Araç | Hangi Bölümde ve Ne Amaçla Kullanıldı |
|---|---|
| **Google Gemini** | İlk prototip mimarisinin kurulması (sayfa yapısı, bölüm kurgusu, KTÜ renk ve tipografi sistemi), KTÜ Kurumsal Kimlik Rehberi (S.03-2020) doğrulaması, 12 fakülteli genişletilebilir Fakülteler Vitrini ve resmi fakülte bağlantıları, 7 kategorili sağa açılan KTÜ Mega Menüsü ve 203 resmi bağlantının eşleştirilmesi, 300+ kayıtlı akıllı site içi arama motoru, TR/EN/AR çoklu dil ve Arapça RTL sistemi (`js/i18n.js`), genişletilmiş haber/içerik detay modalları, Tarihçe & Kurumsal sayfası, İletişim sayfası Google Maps harita entegrasyonu, 6 slaytlık Kanuni Yerleşkesi Galerisi, 4 örnek laboratuvar/atölye görselinin üretilmesi, fotoğraf netleştirme (upscale) ve `README.md` dokümantasyonu. |
| **Claude (Anthropic)** | Kart hover büyüme ve modal detay animasyonları, scroll oranına bağlı 3 katmanlı Karadeniz dalgası animasyonu, mobil uyumluluk iyileştirmeleri (sol üst açılır yan menü, hızlı erişim karoları), SSS akordeon animasyonu, tek dosyalı prototipin çok sayfalı HTML/CSS/JS yapısına ayrıştırılması, Tailwind CSS'in yerel derlenmesi ve hero video entegrasyonu. |

## İçerik ve Kurumsal Bilgi Kaynakları

- **Resmi KTÜ verileri:** Kuruluş tarihçesi (20 Mayıs 1955 / 6594 sayılı kanun, 2 Aralık 1963 ilk açılış töreni, 1968 amblem rozeti ve Prof. Dr. Halis Duman'ın 1975 tarihli amblem açıklaması), resmi kurumsal renk kodları ve rektörlük iletişim bilgileri **KTÜ Kurumsal Kimlik Rehberi (S.03-2020, Senato Kararı 14.05.2020 / 308)** üzerinden; 12 fakültenin resmi web adresleri ve lisans programları **`ktu.edu.tr/oidb/programlarimiz`** ile ilgili fakülte sayfalarından; 203 mega menü bağlantısı ve **Sayılarla KTÜ** istatistikleri ise **`ktu.edu.tr`** resmi verilerinden alınmıştır.
- **Örnek ders içerikleri:** Ana sayfadaki güncel haber, duyuru ve etkinlik kartları ders projesi kapsamında kurgulanmış örnek kampüs içerikleridir. İletişim formu statik yayın ortamında istemci tarafında (front-end) doğrulama ve e-posta yönlendirme desteği sunar.

## Kullanılan Kütüphaneler ve Araçlar

- **Tailwind CSS v4** (MIT Lisansı) – Yardımcı CSS sınıfları CDN yerine yerel olarak derlenip harici `css/tailwind.css` dosyasına eklenmiştir.
- **Google Fonts** (SIL Open Font License) – Plus Jakarta Sans, Outfit ve Inter yazı tipleri.
- **Google Maps Embed** – İletişim sayfasında Kanuni Yerleşkesi konum haritası (`<iframe>`).
- Ek JavaScript framework veya kütüphanesi kullanılmamıştır (saf JavaScript).

## Video ve Görsel Kaynakları

| Dosya | Kaynak ve Lisans / Çekim Bilgisi |
|---|---|
| `video/ktu-tanitim.mp4` | **Kendi çekimimiz (Bonus):** KTÜ Kanuni Yerleşkesi'nde grup üyeleri tarafından çekilip web için optimize edilmiş hero videosu (`autoplay muted loop playsinline`, H.264, ~9,24 MB). |
| `img/hero-kapak.jpg` | Hero videosunun (`ktu-tanitim.mp4`) kapak (poster) karesi. |
| `img/galeri-1.jpg` | KTÜ Kanuni Yerleşkesi ve Kampüsü (havadan görünüm) — KTÜ tanıtım/kampüs arşivi (`ktu.edu.tr`), web için netleştirildi. |
| `img/galeri-2.jpg` | Faik Ahmet Barutçu Merkez Kütüphanesi (Referans Salonu) — KTÜ Merkez Kütüphane (`ktu.edu.tr/library`), web için netleştirildi. |
| `img/galeri-3.jpg` | Prof. Dr. Osman Turan Kültür ve Kongre Merkezi — KTÜ Kongre Merkezleri (`ktu.edu.tr/kongremerkezleri`), web için netleştirildi. |
| `img/galeri-4.jpg` | Atatürk ve Nutuk Anıtı (*"Hayatta En Hakiki Mürşit İlimdir"*) — KTÜ Kanuni Yerleşkesi fotoğrafı, web için netleştirildi. |
| `img/galeri-5.jpg` | KTÜ Kanuni Yerleşkesi Merkez Kapısı — kampüs fotoğrafı, web için netleştirildi. |
| `img/galeri-6.jpg` | KTÜ Sahil Tesisleri — KTÜ Sahil Tesisleri (`ktu.edu.tr/sahil`), web için netleştirildi. |
| `img/haber-3.jpg` | Sürmene Deniz Bilimleri Araştırma Gemisi (**R/V KTÜ DENAR-1**) — KTÜ Deniz Bilimleri Fakültesi (`ktu.edu.tr/deniz`), web için netleştirildi. |
| `img/haber-4.jpg` | KTÜ Farabi Hastanesi — KTÜ Farabi Hastanesi (`ktu.edu.tr/farabi`), web için netleştirildi. |
| `img/odak-deniz.jpg` | Sürmene Deniz Bilimleri Fakültesi yerleşkesi — KTÜ Deniz Bilimleri Fakültesi (`ktu.edu.tr/deniz`), web için netleştirildi. |
| `img/haber-1.jpg`, `img/haber-2.jpg`, `img/odak-muhendislik.jpg`, `img/odak-saglik.jpg` | Google Gemini (Yapay zekâ ile üretilmiş laboratuvar ve öğrenci atölyesi örnek görselleri). |
| `img/favicon.svg` & KTÜ Amblemi (SVG) | KTÜ Kurumsal Kimlik Rehberi (S.03-2020) geometrik oranlarına göre çizilmiş vektörel SVG simge. |

## Klasör Yapısı

```
index.html              Ana sayfa (hero video, vizyon & KTÜ servisleri, haberler, duyurular, etkinlikler, odak alanları, 12 fakülteli vitrin, sayılarla KTÜ, 6 slaytlık galeri)
tarihce.html            Tarihçe & Kurumsal sayfası (kronoloji, kurumsal vizyon & değerler, amblem hikâyesi, kampüs kareleri)
programlar.html         Programını Bul sayfası (canlı arama, birim & fakülte filtresi, sıfırlama ve boş durum ekranı)
iletisim.html           İletişim & SSS sayfası (rektörlük bilgileri, mesaj formu, 6 soruluk SSS akordeonu ve Kanuni Yerleşkesi Google Maps haritası)
css/
  tailwind.css          Derlenmiş harici Tailwind CSS dosyası
  style.css             Projeye özel harici stiller (mega menü, akıllı arama, geniş modallar, RTL dil desteği)
js/
  data.js               Tüm içerik verileri, 12 resmi fakülte, 31 program ve 7 kategorili KTÜ Mega Menü bağlantıları
  i18n.js               Türkçe / English / العربية çoklu dil sözlüğü, dinamik veri çevirisi ve RTL yönetimi
  common.js             Ortak işlevler (sol üst açılır menü, mega menü, geniş detay modalları, akıllı arama motoru, dil menüsü)
  home.js               Ana sayfa işlevleri (hero video, scroll dalgaları, kartlar, fakülteler, galeri, sayaçlar)
  programs.js           Program arama (çoklu kelime & kısaltma destekli) ve fakülte/birim filtreleme
  history.js            Tarihçe sayfası kurumsal değerler ve kampüs kareleri
  contact.js            SSS akordeonu ve iletişim formu
img/                    Sitede kullanılan tüm görseller, hero kapak görseli ve favicon
video/                  Yerel hero videosu (ktu-tanitim.mp4)
```

## Yerelde Çalıştırma

```
python3 -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açabilirsiniz.
