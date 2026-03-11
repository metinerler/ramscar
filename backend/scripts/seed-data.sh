#!/bin/bash
# Seed script — imports all static data into the database via API
set -e

API="http://localhost:4000/api"

# Get token
TOKEN=$(curl -s -X POST "$API/auth/login" \
  -H 'Content-Type: application/json' \
  -d '{"email":"admin@ramscar.com","password":"admin123"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['access_token'])")

echo "✅ Token alındı"

AUTH="Authorization: Bearer $TOKEN"
CT="Content-Type: application/json"

# ═══════════════════════════════
# 1. SERVICES
# ═══════════════════════════════
echo ""
echo "📦 Hizmetler yükleniyor..."

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "Hava Filtresi Üretimi",
  "shortTitle": "Hava Filtresi",
  "slug": "hava-filtresi",
  "subtitle": "Yüksek performanslı motor hava filtresi",
  "description": "Motor ömrünü uzatan, yüksek toz tutma kapasiteli hava filtresi üretimi yapıyoruz. Euro normlarına uygun, geniş araç uyum listesiyle tüm segment araçlar için çözüm sunuyoruz.",
  "icon": "bi-wind",
  "image": "/hero1.png",
  "link": "/urunler?category=Hava%20Filtresi",
  "features": ["Euro normlarına uygun tasarım","Geniş araç uyum listesi","Özel filtre malzemesi seçeneği","Beyaz etiket / OEM üretim","Toptan fiyat avantajı","Hızlı numune süreçleri"],
  "order": 1,
  "active": true,
  "featured": true
}' > /dev/null
echo "  ✓ Hava Filtresi"

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "Yağ Filtresi Üretimi",
  "shortTitle": "Yağ Filtresi",
  "slug": "yag-filtresi",
  "subtitle": "Motor koruma filtre çözümleri",
  "description": "Motor yağını temiz tutarak motor ömrünü uzatan yağ filtresi üretimi. Yüksek basınç dayanımı ve anti-dren valf sistemi ile tam motor koruması sağlıyoruz.",
  "icon": "bi-droplet-fill",
  "image": "/hero1.png",
  "link": "/urunler?category=Ya%C4%9F%20Filtresi",
  "features": ["Yüksek basınç dayanımı","Anti-dren valf sistemi","Petrol ve sentetik uyumlu","Binek, ticari ve ağır vasıta","CE ve ISO sertifikası","Özel ambalaj seçeneği"],
  "order": 2,
  "active": true,
  "featured": true
}' > /dev/null
echo "  ✓ Yağ Filtresi"

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "Yakıt Filtresi Üretimi",
  "shortTitle": "Yakıt Filtresi",
  "slug": "yakit-filtresi",
  "subtitle": "Yakıt sistemi koruma filtreleri",
  "description": "Yakıt sistemini, enjektör ve pompayı koruyan hassas filtrasyon çözümleri. Benzin ve dizel araçlar için su separator seçeneğiyle kapsamlı ürün ailesi.",
  "icon": "bi-fuel-pump-fill",
  "image": "/hero1.png",
  "link": "/urunler?category=Yak%C4%B1t%20Filtresi",
  "features": ["Benzin ve dizel uyumlu","Su separator seçeneği","Yüksek akış kapasitesi","Araç tipine özel tasarım","Toptan ve perakende","OEM uyumlu standartlar"],
  "order": 3,
  "active": true,
  "featured": true
}' > /dev/null
echo "  ✓ Yakıt Filtresi"

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "Kabin Filtresi Üretimi",
  "shortTitle": "Kabin Filtresi",
  "slug": "kabin-filtresi",
  "subtitle": "İç mekan hava kalitesi filtreleri",
  "description": "Araç kabin hava kalitesini artıran, polenik, toz ve bakteri tutucu filtreler. Aktif kömür ve HEPA sınıfı seçenekleriyle üstün konfor sağlıyoruz.",
  "icon": "bi-fan",
  "image": "/hero1.png",
  "link": "/urunler?category=Kabin%20Filtresi",
  "features": ["Aktif kömür seçeneği","HEPA sınıfı filtre","Kolay montaj tasarımı","Geniş marka uyum listesi","Özel koku emici versiyon","Antibakteriyel kaplama"],
  "order": 4,
  "active": true,
  "featured": true
}' > /dev/null
echo "  ✓ Kabin Filtresi"

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "OEM / Özel Üretim",
  "shortTitle": "OEM Üretim",
  "slug": "oem-uretim",
  "subtitle": "Müşteriye özel marka ve üretim",
  "description": "Kendi markanızla veya OEM standartlarında özel filtre üretimi gerçekleştiriyoruz. Ürün geliştirmeden ambalaja kadar tam destek sunuyoruz.",
  "icon": "bi-patch-check-fill",
  "image": "/hero1.png",
  "link": "/iletisim",
  "features": ["Müşteri logosu ve ambalaj","Minimum sipariş esnekliği","Ürün geliştirme desteği","Kalite kontrol raporlaması","NDA ile gizlilik güvencesi","Seri üretim kapasitesi"],
  "order": 5,
  "active": true,
  "featured": true
}' > /dev/null
echo "  ✓ OEM Üretim"

curl -s -X POST "$API/services" -H "$CT" -H "$AUTH" -d '{
  "title": "Toptan Tedarik & Lojistik",
  "shortTitle": "Toptan Tedarik",
  "slug": "toptan-tedarik",
  "subtitle": "Güvenilir tedarik zinciri yönetimi",
  "description": "Distribütörler ve toptancılar için sürdürülebilir tedarik ve lojistik çözümleri. Esnek sipariş miktarları ve ihracat desteğiyle kesintisiz tedarik sağlıyoruz.",
  "icon": "bi-truck",
  "image": "/hero1.png",
  "link": "/iletisim",
  "features": ["Esnek sipariş miktarları","Türkiye geneli kargo ağı","İhracat desteği","Konsinye stok seçeneği","Düzenli stok raporlaması","Öncelikli müşteri servisi"],
  "order": 6,
  "active": true,
  "featured": false
}' > /dev/null
echo "  ✓ Toptan Tedarik"

# ═══════════════════════════════
# 2. HAKKIMIZDA PAGE
# ═══════════════════════════════
echo ""
echo "📄 Hakkımızda sayfası yükleniyor..."

curl -s -X POST "$API/pages" -H "$CT" -H "$AUTH" -d '{
  "slug": "hakkimizda",
  "title": "Hakkımızda",
  "description": "RAMS PART Filtre Otomotiv - Kurumsal Yapı",
  "heroTitle": "Güvenilir Üretim ve Kalıcı İş Ortaklığı",
  "heroSubtitle": "RAMS PART Filtre Otomotiv olarak hava, yağ, yakıt ve kabin filtresi üretiminde kalite odaklı çalışıyor; distribütörlere, toptancılara ve kurumsal müşterilere sürdürülebilir tedarik gücü sunuyoruz.",
  "heroImage": "/g1.jpg",
  "published": true,
  "content": {
    "storyPoints": [
      {"icon": "bi-search", "title": "İhtiyaca göre çözümleme", "description": "Araç uyumu, ürün tipi ve sipariş yapısına göre en uygun filtre çözümünü belirliyoruz."},
      {"icon": "bi-check2-circle", "title": "Kontrollü kalite süreci", "description": "Üretim, kalite kontrol ve ambalaj aşamalarını aynı operasyon çizgisinde takip ediyoruz."},
      {"icon": "bi-graph-up-arrow", "title": "Ölçeklenebilir iş modeli", "description": "Gelişen müşteri hacmine göre üretim ve sevkiyat planını esnek biçimde yönetebiliyoruz."}
    ],
    "highlights": [
      {"icon": "bi-buildings", "number": "12+", "label": "Yıl Deneyim"},
      {"icon": "bi-box-seam", "number": "500+", "label": "Ürün Çeşidi"},
      {"icon": "bi-truck", "number": "50+", "label": "İş Ortağı"},
      {"icon": "bi-emoji-smile", "number": "%98", "label": "Memnuniyet"}
    ],
    "values": [
      {"icon": "bi-shield-check", "title": "Kalite Güvencesi", "description": "Ürünlerimizi OEM beklentilerine ve tutarlı kalite kontrol süreçlerine göre yönetiyoruz."},
      {"icon": "bi-lightning-charge", "title": "Hızlı Karar ve Uygulama", "description": "Talep, teklif ve sipariş süreçlerinde gereksiz gecikme yaratmadan net ilerliyoruz."},
      {"icon": "bi-people-fill", "title": "İş Ortaklığı Yaklaşımı", "description": "Her müşteriyi ticari ilişki ötesinde, birlikte büyüdüğümüz bir paydaş olarak görüyoruz."},
      {"icon": "bi-bar-chart-line", "title": "Sürekli Gelişim", "description": "Ürün portföyünü, tedarik yapısını ve servis kalitesini düzenli olarak iyileştiriyoruz."},
      {"icon": "bi-award", "title": "Güvenilirlik", "description": "Söz verdiğimiz teslim tarihi, kalite seviyesi ve hizmet kapsamını korumaya odaklanıyoruz."},
      {"icon": "bi-globe-americas", "title": "Geniş Ticari Erişim", "description": "Yurt içi ve yurt dışındaki partnerler için sürdürülebilir tedarik desteği sağlıyoruz."}
    ],
    "milestones": [
      {"phase": "Analiz", "title": "İhtiyaç ve ürün eşleştirme", "description": "Müşterinin talep ettiği ürün ailesi, araç uyumu ve sipariş yapısı teknik olarak netleştirilir.", "note": "Doğru ürün planı oluşturulur"},
      {"phase": "Planlama", "title": "Üretim ve stok kurgusu", "description": "Talebe göre üretim, stok ve ambalaj planı oluşturularak operasyon kapsamı belirlenir.", "note": "Kapasite ve termin netleşir"},
      {"phase": "Kontrol", "title": "Kalite ve paketleme yönetimi", "description": "Ürünler kalite kontrol süreçlerinden geçirilir, sevkiyata uygun şekilde hazırlanır.", "note": "Standart korunur"},
      {"phase": "Teslimat", "title": "Lojistik ve sürdürülebilir tedarik", "description": "Siparişler planlı teslim edilir, devam eden iş birlikleri için düzenli tedarik modeli kurulur.", "note": "Uzun vadeli iş akışı sağlanır"}
    ],
    "certificates": [
      {"icon": "bi-file-earmark-check", "title": "ISO 9001 Kalite Belgesi"},
      {"icon": "bi-patch-check", "title": "OEM Üretim Yetki Belgesi"},
      {"icon": "bi-award", "title": "Ticaret Odası Üyeliği"},
      {"icon": "bi-shield-check", "title": "CE Uygunluk Belgesi"}
    ]
  },
  "seo": {
    "title": "Hakkımızda | RAMSCAR Filtre Otomotiv",
    "description": "RAMS PART Filtre Otomotiv - Otomotiv filtre üretiminde güvenilir iş ortağınız. Hava, yağ, yakıt ve kabin filtresi üretimi."
  }
}' > /dev/null
echo "  ✓ Hakkımızda"

# ═══════════════════════════════
# 3. BLOG POSTS
# ═══════════════════════════════
echo ""
echo "📝 Blog yazıları yükleniyor..."

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "Filtre Seçiminde Dikkat Edilmesi Gerekenler",
  "slug": "filtre-seciminde-dikkat-edilmesi-gerekenler",
  "excerpt": "Doğru filtre seçimi motor ömrünü uzatır ve yakıt verimliliğini artırır. Peki hangi filtre ne zaman değiştirilmeli?",
  "content": "Filtre seçimi, aracınızın performansı ve motor ömrü açısından kritik öneme sahiptir. Yanlış filtre kullanımı motor hasarına, yakıt tüketiminin artmasına ve emisyon değerlerinin yükselmesine neden olabilir.\n\n## Hava Filtresi Seçimi\n\nHava filtresi seçerken araç markası, model yılı ve motor tipine dikkat edilmelidir. Euro emisyon normlarına uygun filtreler tercih edilmelidir.\n\n## Yağ Filtresi Seçimi\n\nYağ filtresi seçiminde basınç dayanımı, valf yapısı ve motor uyumu temel kriterlerdir. Anti-dren valf sistemi olan filtreler soğuk çalıştırmalarda motor koruması sağlar.\n\n## Yakıt Filtresi Seçimi\n\nBenzinli ve dizel araçlar için farklı filtre tipleri mevcuttur. Dizel araçlarda su ayırıcılı filtreler enjektör ömrünü uzatır.\n\n## Kabin Filtresi Seçimi\n\nKarbonlu kabin filtreleri koku ve zararlı gazları da filtreler. Alerjik bünyeler için HEPA sınıfı filtreler önerilir.",
  "category": "Teknik",
  "author": "RAMSCAR Teknik Ekip",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ Filtre Seçimi"

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "OEM ve Aftermarket Filtre Farkı Nedir?",
  "slug": "oem-ve-aftermarket-filtre-farki",
  "excerpt": "OEM uyumlu ve aftermarket filtreler arasındaki farkları, kalite standartlarını ve doğru tercihi anlatıyoruz.",
  "content": "Otomotiv filtre pazarında OEM (Original Equipment Manufacturer) ve aftermarket kavramları sıklıkla karşılaşılan terimlerdir.\n\n## OEM Filtre Nedir?\n\nOEM filtre, araç üreticisinin belirlediği teknik özelliklere birebir uygun üretilen filtredir. Aynı malzeme, aynı ölçü ve aynı performans standardını taşır.\n\n## Aftermarket Filtre Nedir?\n\nAftermarket filtre, orijinal parça dışında üretilen ancak aynı araca uyum sağlayan filtrelerdir. Kalite seviyesi üreticiye göre değişir.\n\n## RAMSCAR Yaklaşımı\n\nRAMSCAR olarak tüm filtrelerimizi OEM standartlarında üretiyoruz. Bu sayede müşterilerimiz orijinal kalitede ürünü daha uygun maliyetle temin edebiliyor.",
  "category": "Bilgi",
  "author": "RAMSCAR Ürün Ekibi",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ OEM vs Aftermarket"

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "Toptan Yedek Parça Tedarikinde Süreç Nasıl İşler?",
  "slug": "toptan-yedek-parca-tedarikinde-surec",
  "excerpt": "Distribütörler ve toptancılar için toptan filtre tedarik sürecin adım adım anlatıyoruz.",
  "content": "Toptan yedek parça tedariki, doğru planlama ve güvenilir tedarikçi seçimiyle başarılı bir iş modeline dönüşür.\n\n## 1. Talep Analizi\n\nMüşterinin ihtiyaç duyduğu ürün grubu, adet ve teslim zamanı belirlenir.\n\n## 2. Teklif ve Fiyatlama\n\nÜrün listesine göre toptan fiyat teklifi hazırlanır. Minimum sipariş miktarları ve koli yapısı netleştirilir.\n\n## 3. Üretim ve Kalite Kontrol\n\nSipariş onayından sonra üretim planı oluşturulur. Her parti kalite kontrolden geçer.\n\n## 4. Ambalaj ve Sevkiyat\n\nÜrünler müşteri taleplerine göre ambalajlanır ve lojistik planına uygun sevk edilir.\n\n## 5. Sürdürülebilir Tedarik\n\nDüzenli siparişlerde stok planlaması yapılarak tedarik sürekliliği sağlanır.",
  "category": "Tedarik",
  "author": "RAMSCAR Operasyon Ekibi",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ Toptan Tedarik"

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "2026 Yılında Otomotiv Filtre Pazarı Trendleri",
  "slug": "2026-otomotiv-filtre-pazari-trendleri",
  "excerpt": "Elektrikli araç dönüşümü, sürdürülebilirlik ve yeni filtre teknolojileri ile 2026 filtre pazarının geleceği.",
  "content": "Otomotiv filtre pazarı 2026 yılında önemli dönüşümler yaşıyor.\n\n## Elektrikli Araç Etkisi\n\nElektrikli araçlarda motor filtresi ihtiyacı azalırken, kabin filtresi ve klima filtresi talebi artıyor.\n\n## Sürdürülebilir Üretim\n\nGeri dönüştürülebilir malzemeler ve çevreci üretim süreçleri sektörün yeni standardı haline geliyor.\n\n## Dijital Dönüşüm\n\nB2B platformları ve dijital sipariş sistemleri tedarik süreçlerini hızlandırıyor.\n\n## RAMSCAR olarak bu trendlere uyum sağlıyor, ürün gamımızı sürekli geliştiriyoruz.",
  "category": "Haber",
  "author": "RAMSCAR Editör",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ 2026 Trendler"

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "Hava Filtresi Ne Sıklıkla Değiştirilmeli?",
  "slug": "hava-filtresi-ne-siklikla-degistirilmeli",
  "excerpt": "Hava filtresi değişim aralıkları, kilometre bazlı öneriler ve erken değişim sinyalleri.",
  "content": "Hava filtresi, motorun en temel koruma elemanlarından biridir.\n\n## Genel Değişim Aralığı\n\nBinek araçlarda ortalama 15.000-20.000 km aralığında değiştirilmesi önerilir. Tozlu ortamlarda bu süre kısalabilir.\n\n## Değişim Sinyalleri\n\n- Motor performansında düşüş\n- Yakıt tüketiminde artış\n- Egzoz emisyonlarında yükselme\n- Hızlanma kaybı\n\n## Ticari Araçlarda\n\nAğır ticari araçlarda 30.000-40.000 km aralığında değişim yapılmalıdır. Saha koşullarına göre bu süre kısaltılabilir.\n\n## RAMSCAR hava filtreleri yüksek toz tutma kapasitesi ile uzun ömürlü motor koruması sağlar.",
  "category": "Teknik",
  "author": "RAMSCAR Teknik Ekip",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ Hava Filtresi Değişim"

curl -s -X POST "$API/blog" -H "$CT" -H "$AUTH" -d '{
  "title": "Özel Marka (Private Label) Filtre Üretimi",
  "slug": "ozel-marka-private-label-filtre-uretimi",
  "excerpt": "Kendi markanızla filtre satmak istiyorsanız private label üretim süreci hakkında bilmeniz gerekenler.",
  "content": "Kendi markanızla filtre satışı yapmak, sektörde güçlü bir konum elde etmenizi sağlar.\n\n## Private Label Nedir?\n\nÜretici firmanın, müşteri firmanın markası altında ürün üretmesidir.\n\n## Süreç Nasıl İşler?\n\n1. Ürün gamı ve filtre tipleri belirlenir\n2. Ambalaj tasarımı yapılır\n3. Numune üretimi ve onay\n4. Seri üretime geçiş\n5. Düzenli sevkiyat\n\n## RAMSCAR Avantajı\n\n- Esnek minimum sipariş miktarları\n- Ürün geliştirme desteği\n- NDA ile gizlilik güvencesi\n- Kalite kontrol raporlaması\n- Müşteri logosu ve ambalaj tasarımı",
  "category": "Bilgi",
  "author": "RAMSCAR Kurumsal Ekip",
  "image": "/hero1.png",
  "published": true
}' > /dev/null
echo "  ✓ Private Label"

# ═══════════════════════════════
# 4. FAQ
# ═══════════════════════════════
echo ""
echo "❓ Sık sorulan sorular yükleniyor..."

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "RAMSCAR hangi filtre tiplerini üretiyor?",
  "answer": "Hava filtresi, yağ filtresi, yakıt filtresi ve kabin filtresi olmak üzere 4 ana kategoride üretim yapıyoruz. Her kategori için binek, ticari ve ağır vasıta uyumlu modeller mevcuttur.",
  "order": 1,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 1"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "Minimum sipariş miktarı nedir?",
  "answer": "Minimum sipariş miktarları ürün tipine göre değişmektedir. Koli bazlı alım yapılmaktadır. Detaylı bilgi için satış ekibimizle iletişime geçebilirsiniz.",
  "order": 2,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 2"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "OEM uyumlu filtre ne demektir?",
  "answer": "OEM uyumlu filtre, orijinal ekipman üreticisinin belirlediği teknik özelliklere birebir uygun üretilen filtredir. Aynı ölçü, malzeme ve performans standardını taşır.",
  "order": 3,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 3"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "Özel marka (private label) üretim yapıyor musunuz?",
  "answer": "Evet, müşterilerimizin kendi markaları altında filtre üretimi yapıyoruz. Logo, ambalaj tasarımı ve ürün geliştirme desteği sunuyoruz.",
  "order": 4,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 4"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "İhracat yapıyor musunuz?",
  "answer": "Evet, yurt dışı müşterilerimize düzenli ihracat yapıyoruz. İhracat lojistik desteği ve EXW, FOB, CIF gibi teslim şekilleriyle çalışabiliyoruz.",
  "order": 5,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 5"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "Numune talep edebilir miyim?",
  "answer": "Evet, ticari süreç öncesi numune gönderimi yapıyoruz. Numune taleplerinizi iletişim formumuz veya doğrudan satış ekibimiz aracılığıyla iletebilirsiniz.",
  "order": 6,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 6"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "Hangi araçlara filtre üretiyorsunuz?",
  "answer": "Binek araçlar, hafif ticari araçlar, ağır ticari araçlar ve iş makineleri dahil geniş bir araç yelpazesine filtre üretiyoruz.",
  "order": 7,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 7"

curl -s -X POST "$API/faq" -H "$CT" -H "$AUTH" -d '{
  "question": "Teslimat süresi ne kadardır?",
  "answer": "Stoklu ürünlerde teslimat 1-3 iş günü içinde yapılmaktadır. Özel üretim sipariş ve yüksek hacimli toplu alımlarda termin planı ayrıca belirlenir.",
  "order": 8,
  "published": true
}' > /dev/null
echo "  ✓ FAQ 8"

# ═══════════════════════════════
# 5. SETTINGS (update)
# ═══════════════════════════════
echo ""
echo "⚙️ Site ayarları güncelleniyor..."

curl -s -X PUT "$API/settings" -H "$CT" -H "$AUTH" -d '{
  "siteName": "RAMSCAR",
  "siteTagline": "Filtre Üretimi & OEM Tedarik",
  "heroTitleLight": "Filtre Üretiminde",
  "heroTitleBold": "Güvenilir Tedarik",
  "heroSubtitle": "Otomotiv filtre üretimi, toptan tedarik ve OEM çözümlerinde güvenilir iş ortağınız.",
  "heroImage": "/hero1.png",
  "heroFeatures": [
    {"icon": "bi-wind", "title": "Hava Filtresi", "subtitle": "Motor koruma & performans"},
    {"icon": "bi-droplet-fill", "title": "Yağ Filtresi", "subtitle": "Uzun ömürlü motor bakımı"},
    {"icon": "bi-fuel-pump-fill", "title": "Yakıt Filtresi", "subtitle": "Yakıt sistemi güvenliği"},
    {"icon": "bi-fan", "title": "Kabin Filtresi", "subtitle": "İç mekan hava kalitesi"}
  ],
  "expertiseLabel": "Neden RAMSCAR?",
  "expertiseTitleLight": "Uzman kadro",
  "expertiseTitleDark": "ile kalite odaklı üretim",
  "expertiseDescription": "OEM standartlarında üretim, geniş ürün yelpazesi ve güçlü tedarik ağı ile filtre sektöründe güvenilir iş ortağınız.",
  "expertiseImage": "/hero1.png",
  "expertiseFeatures": [
    {"icon": "bi-award-fill", "title": "OEM Kalite", "subtitle": "Orijinal standartlarda üretim"},
    {"icon": "bi-box-seam-fill", "title": "500+ Referans", "subtitle": "Geniş ürün portföyü"},
    {"icon": "bi-truck", "title": "Hızlı Teslimat", "subtitle": "Stoklu ürünlerde 1-3 gün"},
    {"icon": "bi-globe2", "title": "İhracat", "subtitle": "Uluslararası tedarik gücü"}
  ],
  "servicesLabel": "Hizmetlerimiz",
  "servicesTitle": "Üretim ve Tedarik Çözümlerimiz",
  "servicesDescription": "Hava, yağ, yakıt ve kabin filtresi üretiminden OEM çözümlerine kadar eksiksiz hizmet.",
  "servicesImage": "/hero1.png",
  "phone1": "0216 578 35 00",
  "phone2": "",
  "email1": "info@ramscar.com.tr",
  "email2": "satis@ramscar.com.tr",
  "address": "İstanbul, Türkiye",
  "footerDescription": "Filtre üretiminde toptan tedarik, OEM uyumlu çözümler ve özel marka süreçleri için güvenilir iş ortağınız.",
  "footerText": "© 2026 RAMSCAR. Tüm hakları saklıdır."
}' > /dev/null
echo "  ✓ Settings güncellendi"

# ═══════════════════════════════
# DONE
# ═══════════════════════════════
echo ""
echo "🎉 Tüm veriler başarıyla yüklendi!"
echo ""
echo "Kontrol:"
curl -s "$API/services" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'  Hizmetler: {len(d)}')"
curl -s "$API/blog" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'  Blog: {len(d)}')"
curl -s "$API/faq" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'  SSS: {len(d)}')"
curl -s "$API/pages" | python3 -c "import sys,json; d=json.load(sys.stdin); print(f'  Sayfalar: {len(d)}')"
echo ""
