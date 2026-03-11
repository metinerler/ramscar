const API = 'http://localhost:4000/api'

async function main() {
  // Get token
  const loginRes = await fetch(`${API}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: 'admin@ramscar.com', password: 'admin123' }),
  })
  const { access_token } = await loginRes.json()
  const headers = {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${access_token}`,
  }

  // Check if page exists
  const checkRes = await fetch(`${API}/pages/slug/is-ortagi-ol`)
  if (checkRes.ok) {
    const text = await checkRes.text()
    if (text) {
      try {
        const existing = JSON.parse(text)
        if (existing && existing.id) {
          console.log('Page already exists, skipping.')
          return
        }
      } catch {}
    }
  }

  const pageData = {
    slug: 'is-ortagi-ol',
    title: 'İş Ortağı Ol',
    description: 'Distribütörlük, bayilik, toptan alım ve özel marka çözümleri için RAMSCAR iş ortaklığı sayfası.',
    heroTitle: 'RAMSCAR ile güçlü bir iş ortaklığı kurun',
    heroSubtitle: 'Distribütörlük, bayilik, düzenli toptan alım ve özel marka iş birlikleri için RAMSCAR üretim altyapısını ticari gücünüze bağlayın.',
    heroImage: '',
    content: {
      heroStats: [
        { value: '500+', label: 'Referans Ürün' },
        { value: 'OEM', label: 'Uyumlu Çalışma' },
        { value: 'B2B', label: 'Ticari Akış' },
      ],
      heroTags: ['Distribütörlük', 'Bayilik', 'Özel Marka', 'Toptan Alım'],
      partnerModels: [
        { icon: 'bi-shop', title: 'Bayilik Modeli', description: 'Yerel pazarda düzenli ürün akışı ve satış desteği ile büyümek isteyen işletmeler için.', note: 'Perakende + bölgesel satış odağı' },
        { icon: 'bi-globe2', title: 'Distribütörlük', description: 'Belirli bölge veya pazar için daha güçlü ürün yayılımı ve hacim bazlı ticari model arayan yapılar için.', note: 'Bölgesel yayılım ve hacim odağı' },
        { icon: 'bi-box-seam', title: 'Toptan Tedarik', description: 'Düzenli alım yapan yedek parça toptancıları ve kurumsal satın alma ekipleri için operasyonel model.', note: 'Stok devamlılığı ve planlı sevk' },
        { icon: 'bi-patch-check', title: 'Özel Marka', description: 'Kendi markasıyla pazara çıkmak isteyen iş ortakları için üretim, ambalaj ve teknik eşleştirme desteği.', note: 'Private label ve OEM yaklaşımı' },
      ],
      advantages: [
        { icon: 'bi-upc-scan', title: 'Teknik Eşleştirme', description: 'OEM, referans ve araç uyum kontrolleri ile ürün seçimindeki riski azaltıyoruz.' },
        { icon: 'bi-boxes', title: 'Planlı Tedarik', description: 'Hacme göre stok ve sevk planı oluşturarak kesintisiz ürün akışı kuruyoruz.' },
        { icon: 'bi-palette2', title: 'Marka Esnekliği', description: 'Ambalaj, ürün dili ve özel marka beklentilerine göre farklı ticari yapı kurabiliyoruz.' },
        { icon: 'bi-headset', title: 'Doğrudan Destek', description: 'Satış, teknik ekip ve operasyon aynı akışta ilerleyerek daha hızlı karar alıyor.' },
      ],
      steps: [
        { phase: '01', title: 'Ön değerlendirme', description: 'Firmanızın ürün grubu, satış modeli, hedef bölgesi ve alım hacmi ilk görüşmede netleştirilir.', note: 'Doğru model belirlenir' },
        { phase: '02', title: 'Ticari yapılandırma', description: 'Fiyat seviyesi, minimum sipariş, sevk modeli ve gerekiyorsa bölgesel çalışma çerçevesi oluşturulur.', note: 'Ticari şartlar çerçevelenir' },
        { phase: '03', title: 'Ürün ve kategori eşleştirme', description: 'Talep ettiğiniz ürün aileleri, OEM karşılıkları ve satış odaklı ürün listesi birlikte kurgulanır.', note: 'Portföy netleştirilir' },
        { phase: '04', title: 'Operasyon başlangıcı', description: 'Sipariş, paketleme, teslimat ve tekrar alım süreçleri sürdürülebilir bir düzene alınır.', note: 'İş ortaklığı devreye alınır' },
      ],
      fitFor: [
        { icon: 'bi-building', title: 'Yedek parça toptancıları', description: 'Kategori bazlı düzenli tedarik ve çoklu referans yönetimi ihtiyacı olan firmalar.' },
        { icon: 'bi-geo-alt', title: 'Bölgesel satış yapıları', description: 'Kendi pazarında RAMSCAR ürünlerini sürekli temsil etmek isteyen ticari ağlar.' },
        { icon: 'bi-badge-ad', title: 'Kendi markasını büyütmek isteyenler', description: 'Private label veya özel ambalaj kurgusuyla pazara çıkmak isteyen işletmeler.' },
      ],
      requirements: [
        'Firma unvanı, yetkili kişi ve temel iletişim bilgileri',
        'Çalışmak istediğiniz ürün grupları veya hedef kategori listesi',
        'Tahmini aylık ya da dönemsel alım hacmi',
        'Faaliyet bölgesi veya hedef pazar bilgisi',
        'Varsa özel marka, ambalaj veya distribütörlük beklentisi',
      ],
    },
    published: true,
  }

  const res = await fetch(`${API}/pages`, {
    method: 'POST',
    headers,
    body: JSON.stringify(pageData),
  })

  if (!res.ok) {
    console.error('Failed:', res.status, await res.text())
    return
  }

  const created = await res.json()
  console.log(`Created page: id=${created.id}, slug=${created.slug}`)
}

main().catch(console.error)
