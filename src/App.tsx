import { useState } from 'react';
import logo from './assets/vinilplast_logo.svg';
import heroBg from './assets/hero-bg.jpg';
import { 
  Download, 
  FileText, 
  Search, 
  Layers, 
  Cpu, 
  ShieldCheck, 
  ArrowRight, 
  Mail, 
  MapPin, 
  Send,
  Factory,
  Ruler,
  Boxes,
  Award,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { productsData, type ProductCategorySlug } from './data/products';
import { ProductCard } from './components/ProductCard';
import { TechnicalAssistant } from './components/TechnicalAssistant';
import { WhatsAppButton } from './components/WhatsAppButton';

export default function App() {
  const [activeTab, setActiveTab] = useState<ProductCategorySlug>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(9);

  const handleTabChange = (tab: ProductCategorySlug) => {
    setActiveTab(tab);
    setVisibleCount(9);
  };

  const handleSearchChange = (query: string) => {
    setSearchQuery(query);
    setVisibleCount(9);
  };

  const filteredProducts = productsData.filter((product) => {
    const matchesTab = activeTab === 'all' || product.categorySlug === activeTab;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.baseCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.sectionDimensions.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const displayedProducts = filteredProducts.slice(0, visibleCount);
  const hasMore = filteredProducts.length > visibleCount;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#283538] font-sans antialiased selection:bg-[#F05A28] selection:text-white">
      {/* 1. ÜST HEADER / NAVBAR */}
      <header className="sticky top-0 z-50 bg-[#283538] text-white border-b border-slate-700/60 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
          <div className="flex items-center gap-5 lg:gap-7 min-w-0">
            <a href="#" className="flex items-center group py-1 shrink-0">
              <img 
                src={logo} 
                alt="Vinilplast" 
                className="h-8 sm:h-9 w-auto object-contain transition-transform group-hover:scale-105" 
              />
            </a>
            <nav className="hidden md:flex items-center gap-4 lg:gap-5 text-xs lg:text-sm font-medium text-slate-300 whitespace-nowrap">
              <a href="#hakkimizda" className="hover:text-white transition-colors">Hakkımızda</a>
              <a href="#katalog" onClick={() => handleTabChange('all')} className="hover:text-white transition-colors">Tüm Ürünler</a>
              <a href="#katalog" onClick={() => handleTabChange('aydinlatma')} className="hover:text-white transition-colors">Aydınlatma Profilleri</a>
              <a href="#katalog" onClick={() => handleTabChange('supurgelik')} className="hover:text-white transition-colors">Konteyner Süpürgelik</a>
              <a href="#katalog" onClick={() => handleTabChange('borular')} className="hover:text-white transition-colors">Plastik Borular</a>
              <a href="#kaynaklar" className="hover:text-white transition-colors">Teknik Kaynaklar</a>
            </nav>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a 
              href="#teklif" 
              className="bg-[#F05A28] hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold px-4 sm:px-5 py-2.5 rounded shadow-sm transition-all flex items-center gap-2 whitespace-nowrap"
            >
              <span>Teklif Al</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </header>

      {/* 2. HERO SECTION - FERAH, AYDINLIK & MİMARİ IŞIK ODAKLI */}
      <section className="relative text-white pt-20 pb-20 border-b border-slate-800 overflow-hidden min-h-[600px] lg:min-h-[670px] flex items-center">
        {/* Arka Plan Görseli */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: `url(${heroBg})` }}
        />
        
        {/* Ferahlık & Kontrast Dengesi:
            Ağır koyu karartma kaldırıldı; sol tarafta metin okunurluğu için yumuşak yarı saydam geçiş,
            sağ ve üst tarafta mekanın ferah beyaz duvarları ve tavan lineer aydınlatması net şekilde görünür. */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/45 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-slate-950/20" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-3xl space-y-6">
            {/* Çizgisel B2B Rozeti (Bulletsiz) */}
            <div className="inline-flex items-center px-3.5 py-1 rounded border border-[#F05A28]/80 text-xs font-mono text-[#F05A28] tracking-wide bg-slate-950/30 backdrop-blur-sm">
              B2B Endüstriyel Ekstrüzyon Çözümleri
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.12] drop-shadow-md">
              Hassas Polimer Ekstrüzyonu ve <br className="hidden sm:inline" />
              <span className="text-[#F05A28]">Yüksek Optik Performans</span>
            </h1>
            
            <p className="text-slate-100 text-base sm:text-lg max-w-2xl leading-relaxed font-normal drop-shadow">
              Aydınlatma armatür ve yapı sektörleri için yüksek optik geçirgenlikli polikarbon difüzörler, 
              hassas toleranslı konteyner süpürgelikleri ve endüstriyel PVC borular üretiyoruz.
            </p>

            <div className="flex flex-wrap gap-4 pt-2">
              <a 
                href="#katalog" 
                className="bg-[#F05A28] hover:bg-orange-600 text-white font-semibold px-7 py-3.5 rounded text-sm transition-all shadow-lg hover:shadow-orange-500/25"
              >
                Ürün Kataloğunu İncele
              </a>
              <a 
                href="#kaynaklar" 
                className="bg-white/10 hover:bg-white/20 text-white border border-white/25 hover:border-white/40 font-medium px-6 py-3.5 rounded text-sm transition-all duration-300 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.3),0_8px_20px_rgba(0,0,0,0.2)]"
              >
                Teknik Veri & CAD İndir
              </a>
            </div>
          </div>

          {/* Teknik Metrikler - Ferah Glassmorphism Paneli & İki Uca Hizalı */}
          <div className="mt-14 sm:mt-16 bg-slate-950/45 backdrop-blur-md border border-white/10 rounded-xl px-6 py-5 grid grid-cols-2 md:flex md:justify-between items-start md:items-center gap-6 shadow-xl">
            <div className="text-left">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white drop-shadow">±0.01mm</div>
              <div className="text-xs text-slate-300 font-medium mt-1">Kesit Toleransı</div>
            </div>
            <div className="text-left md:text-center">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-[#F05A28] drop-shadow">%85-92</div>
              <div className="text-xs text-slate-300 font-medium mt-1">Işık Difüzyonu</div>
            </div>
            <div className="text-left md:text-center">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white drop-shadow">UL94 V0/V2</div>
              <div className="text-xs text-slate-300 font-medium mt-1">Alev Geciktirici</div>
            </div>
            <div className="text-left md:text-right">
              <div className="text-2xl sm:text-3xl font-bold font-mono text-white drop-shadow">Hızlı RFQ</div>
              <div className="text-xs text-slate-300 font-medium mt-1">24 Saat Yanıt</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2.5 HAKKIMIZDA SECTION */}
      <section id="hakkimizda" className="py-20 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Sol Taraf: Başlık ve Kurumsal Metin */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">
                  Kurumsal Profil & Üretim Kabiliyetleri
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-[#283538] mt-2 tracking-tight">
                  Polimer Ekstrüzyonunda İleri Mühendislik ve İmalat Gücü
                </h2>
              </div>

              <div className="space-y-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                <p>
                  2023 yılında faaliyete geçen <strong className="text-[#283538] font-semibold">Vinilplast</strong>, mobilya bileşenleri ve aydınlatma armatür sanayisine yönelik yüksek hassasiyetli teknik profil çözümleri sunan bir polimer ekstrüzyon imalatçısıdır. Şirket, İstanbul Tuzla Deri Organize Sanayi Bölgesi’nde (Deri OSB) yer alan 1.000 m² kapalı alana sahip modern üretim tesisinde, yıllık 500.000 metre lineer profil işleme kapasitesiyle endüstriyel ölçekte üretim gerçekleştirmektedir.
                </p>
                <p>
                  Vinilplast ekstrüzyon hatlarında proses gereksinimlerine göre <span className="text-slate-800 font-medium">Polikarbonat (PC)</span>, <span className="text-slate-800 font-medium">Sert/Yumuşak PVC</span>, <span className="text-slate-800 font-medium">Yüksek Darbe Polistiren (HIPS)</span> ve <span className="text-slate-800 font-medium">Genel Amaçlı Polistiren (GPPS)</span> mühendislik polimerleri işlenmektedir. Tesis bünyesinde yürütülen kalıp tasarımı ve imalatı sayesinde dar tolerans aralıklarında (±) mikron hassasiyetli kesit geometrileri elde edilmektedir.
                </p>
                <p>
                  Standart ürün gamına ek olarak Vinilplast, projeye özel profil geliştirme ve <span className="text-[#F05A28] font-semibold">OEM imalat</span> kabiliyetine sahiptir. Müşteri şartnamelerine ve CAD/DWG teknik çizimlerine uygun özel kesit kalıpları tasarlayan şirket; prototip numune doğrulamasından seri üretime kadar tüm aşamalarda uluslararası kalite normlarına tam uyum sağlamaktadır.
                </p>
              </div>
            </div>

            {/* Sağ Taraf: Metrik ve Altyapı Vurgu Kartları */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-white rounded-xl border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#F05A28] flex items-center justify-center mb-3">
                  <Factory className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold font-mono text-[#283538]">1.000 m²</div>
                <div className="text-xs font-semibold text-slate-700 mt-1">Modern Üretim Tesisi</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Tuzla Deri OSB, İstanbul</div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#283538] flex items-center justify-center mb-3">
                  <Ruler className="w-5 h-5" />
                </div>
                <div className="text-2xl font-bold font-mono text-[#283538]">500.000 m</div>
                <div className="text-xs font-semibold text-slate-700 mt-1">Yıllık Hat Kapasitesi</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Lineer profil işleme</div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all">
                <div className="w-10 h-10 rounded-lg bg-slate-100 text-[#283538] flex items-center justify-center mb-3">
                  <Boxes className="w-5 h-5" />
                </div>
                <div className="text-xs font-bold font-mono text-[#283538] tracking-tight">PC · PVC · HIPS · GPPS</div>
                <div className="text-xs font-semibold text-slate-700 mt-1">Mühendislik Polimerleri</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Geniş hammadde işleme</div>
              </div>

              <div className="p-5 bg-white rounded-xl border border-slate-200/90 shadow-sm hover:border-slate-300 transition-all">
                <div className="w-10 h-10 rounded-lg bg-orange-50 text-[#F05A28] flex items-center justify-center mb-3">
                  <Award className="w-5 h-5" />
                </div>
                <div className="text-lg font-bold text-[#283538]">Özel Kalıp & OEM</div>
                <div className="text-xs font-semibold text-slate-700 mt-1">CAD/DWG Tasarım</div>
                <div className="text-[11px] text-slate-500 mt-0.5">Prototip ve seri üretim</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEĞER ÖNERİSİ & SEKTÖREL DİSİPLİN */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">Mühendislik Standartları</span>
            <h2 className="text-3xl font-extrabold text-[#283538] mt-2">Malzeme Bilgisi. Üretim Disiplini.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-slate-300 transition-all">
              <div className="w-12 h-12 rounded-lg bg-orange-100/80 text-[#F05A28] flex items-center justify-center mb-6">
                <Layers className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#283538] mb-2">Hammadde & Optik Hassasiyet</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                UV dayanımlı polikarbonat hammadde ile sararmayan, homojen ışık dağılımı sağlayan LED profilleri ve darbe mukavemetli PVC bileşenler.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-slate-300 transition-all">
              <div className="w-12 h-12 rounded-lg bg-slate-200/80 text-[#283538] flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#283538] mb-2">Ekstrüzyon Hatları & Kapasite</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Yüksek hızlı çift vidalı ekstrüzyon hatlarımızla aylık tonajlı siparişlerde dahi mikron seviyesinde et kalınlığı standardı.
              </p>
            </div>

            <div className="p-8 rounded-xl border border-slate-200 bg-slate-50/50 hover:border-slate-300 transition-all">
              <div className="w-12 h-12 rounded-lg bg-slate-200/80 text-[#283538] flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#283538] mb-2">Kalite & Akreditasyon</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ISO 9001 ve RoHS standartlarında üretim. Mobilya üreticileri ve aydınlatma armatür markaları için eksiksiz test raporları.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CANLI ÜRÜN KATALOĞU (GRID & FILTER TABS) */}
      <section id="katalog" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">Ürün Veritabanı</span>
            <h2 className="text-3xl font-extrabold text-[#283538] mt-1">Doğru Kesiti, Doğru Ölçüde Bulun.</h2>
          </div>

          <div className="relative w-full md:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input 
              type="text"
              placeholder="Ürün adı, kod veya ölçü ile ara..."
              value={searchQuery}
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:border-[#F05A28] focus:ring-1 focus:ring-[#F05A28] transition-all"
            />
          </div>
        </div>

        {/* Kategori Sekmeleri (Numbers Listesine Göre Düzenlendi) */}
        <div className="flex flex-wrap gap-2 mb-10 border-b border-slate-200 pb-4">
          <button
            onClick={() => handleTabChange('all')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all ${
              activeTab === 'all'
                ? 'bg-[#283538] text-white shadow'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Tüm Ürünler ({productsData.length})
          </button>
          <button
            onClick={() => handleTabChange('aydinlatma')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all ${
              activeTab === 'aydinlatma'
                ? 'bg-[#283538] text-white shadow'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Aydınlatma Profilleri (22)
          </button>
          <button
            onClick={() => handleTabChange('supurgelik')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all ${
              activeTab === 'supurgelik'
                ? 'bg-[#283538] text-white shadow'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Konteyner Süpürgelik (8)
          </button>
          <button
            onClick={() => handleTabChange('borular')}
            className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-md transition-all ${
              activeTab === 'borular'
                ? 'bg-[#283538] text-white shadow'
                : 'text-slate-600 hover:text-slate-900 bg-white border border-slate-200'
            }`}
          >
            Plastik Borular (12)
          </button>
        </div>

        {/* Ürün Kartları (İlk 9 Ürünle Sınırlandırılmış Grid) */}
        {filteredProducts.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>

            {/* Daha Fazla Göster / Genişletme Kontrolleri */}
            <div className="mt-12 flex flex-col items-center justify-center gap-4">
              {hasMore ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="text-xs text-slate-500 font-medium">
                    Toplam <span className="font-bold text-slate-800">{filteredProducts.length}</span> üründen{' '}
                    <span className="font-bold text-slate-800">{displayedProducts.length}</span> tanesi gösteriliyor
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <button
                      onClick={() => setVisibleCount((prev) => Math.min(prev + 9, filteredProducts.length))}
                      className="inline-flex items-center gap-2 bg-[#F05A28] hover:bg-orange-600 text-white font-semibold text-sm px-6 py-3 rounded-lg shadow-md hover:shadow-orange-500/20 transition-all group"
                    >
                      <span>Daha Fazla Göster</span>
                      <span className="text-xs bg-white/20 text-white font-bold px-2 py-0.5 rounded-full">
                        +{Math.min(9, filteredProducts.length - visibleCount)} Kalan
                      </span>
                      <ChevronDown className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" />
                    </button>

                    <button
                      onClick={() => setVisibleCount(filteredProducts.length)}
                      className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-700 hover:text-slate-900 border border-slate-300 font-medium text-sm px-5 py-3 rounded-lg shadow-sm transition-all"
                    >
                      <span>Tümünü Genişlet ({filteredProducts.length})</span>
                    </button>
                  </div>
                </div>
              ) : filteredProducts.length > 9 ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="text-xs text-slate-500 font-medium">
                    Katalogdaki tüm ürünler ({filteredProducts.length} adet) gösteriliyor
                  </div>
                  <button
                    onClick={() => {
                      setVisibleCount(9);
                      const catalogEl = document.getElementById('katalog');
                      if (catalogEl) {
                        catalogEl.scrollIntoView({ behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex items-center gap-1.5 bg-white hover:bg-slate-50 text-slate-600 hover:text-slate-900 border border-slate-200 text-xs font-semibold px-4 py-2.5 rounded-lg shadow-sm transition-all"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                    <span>Daha Az Göster (İlk 9 Ürüne Daralt)</span>
                  </button>
                </div>
              ) : null}
            </div>
          </>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl border border-dashed border-slate-300">
            <p className="text-slate-500 text-sm">Aramanıza veya seçtiğiniz kategoriye uygun ürün bulunamadı.</p>
          </div>
        )}
      </section>

      {/* 5. ÖZEL PROFİL BANNERI */}
      <section className="bg-[#283538] text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-gradient-to-r from-slate-900 to-[#283538] border border-slate-700 p-8 sm:p-12 rounded-2xl flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl text-center lg:text-left">
              <span className="text-xs font-bold uppercase tracking-wider text-[#F05A28]">Özel Ekstrüzyon Hatları</span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Standart Kesitler İhtiyacınızı Karşılamıyor mu?
              </h2>
              <p className="text-slate-300 text-sm leading-relaxed">
                Kendi teknik çizimleriniz doğrultusunda özel PVC ve Polikarbon profil kalıplarınızı bünyemizde tasarlıyor, numune onayının ardından seri üretime alıyoruz.
              </p>
            </div>
            <a 
              href="#teklif" 
              className="bg-[#F05A28] hover:bg-orange-600 text-white font-semibold text-sm px-6 py-3.5 rounded shadow-lg whitespace-nowrap transition-all"
            >
              Özel Kalıp & Proje Talebi İlet
            </a>
          </div>
        </div>
      </section>

      {/* 6. TEKNİK KAYNAKLAR */}
      <section id="kaynaklar" className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">Teknik Kütüphane</span>
            <h2 className="text-3xl font-extrabold text-[#283538] mt-1">Projeniz İçin Teknik Kaynaklar</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
              <div>
                <FileText className="w-8 h-8 text-[#F05A28] mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Vinilplast 2026 Genel Ürün Kataloğu</h3>
                <p className="text-xs text-slate-500 mb-4">Aydınlatma difüzörleri, konteyner süpürgelikleri ve PVC boru teknik verileri (PDF - 14 MB).</p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-[#F05A28] hover:text-orange-700">
                <Download className="w-4 h-4" /> Kataloğu İndir
              </button>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
              <div>
                <FileText className="w-8 h-8 text-[#283538] mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">Aydınlatma Profilleri CAD Paketi</h3>
                <p className="text-xs text-slate-500 mb-4">Lineer LED difüzör ve armatür profillerinin 2D/3D DWG ve STEP çizimleri.</p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-[#283538] hover:text-slate-900">
                <Download className="w-4 h-4" /> CAD Paketini İndir
              </button>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-slate-50 flex flex-col justify-between">
              <div>
                <FileText className="w-8 h-8 text-slate-600 mb-4" />
                <h3 className="font-bold text-slate-800 mb-1">ROHS & Yangın Dayanım Sertifikaları</h3>
                <p className="text-xs text-slate-500 mb-4">Polikarbon difüzörlerin UL94 ve optik geçirgenlik laboratuvar test sonuçları.</p>
              </div>
              <button className="flex items-center gap-2 text-xs font-bold text-slate-700 hover:text-black">
                <Download className="w-4 h-4" /> Test Raporlarını Al
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 7. HIZLI RFQ / TEKLİF FORMU */}
      <section id="teklif" className="py-24 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="text-xs font-bold uppercase tracking-widest text-[#F05A28]">Doğrudan İletişim</span>
              <h2 className="text-3xl font-extrabold text-[#283538]">Projenizi Birlikte Netleştirelim.</h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Toptan sipariş, numune talebi veya özel ekstrüzyon kalıp projeleriniz için teknik ekibimizle doğrudan iletişime geçebilirsiniz.
              </p>

              <div className="space-y-4 pt-4 text-sm text-slate-700">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#F05A28] shrink-0 mt-0.5" />
                  <span>Deri Osb Mah, Kumpas Cad. No: 16 Tuzla / İSTANBUL</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-[#F05A28] shrink-0" />
                  <span>info@vinilplast.com</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-slate-200 shadow-sm">
              <h3 className="text-lg font-bold text-[#283538] mb-1">Hızlı RFQ & Teklif Formu</h3>
              <p className="text-xs text-slate-500 mb-6">Bilgilerinizi bırakın, ilgili teknik satış uzmanımız gün içinde dönsün.</p>

              <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Ad Soyad</label>
                    <input type="text" placeholder="Adınız Soyadınız" className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28]" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Firma Adı</label>
                    <input type="text" placeholder="Şirket / Marka Ünvanı" className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28]" />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">E-Posta</label>
                    <input type="email" placeholder="ornek@firma.com" className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28]" />
                  </div>
                  <div>
                    <label className="text-xs font-medium text-slate-700 block mb-1">Telefon</label>
                    <input type="tel" placeholder="05XX XXX XX XX" className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28]" />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">İlgilenilen Ürün Grubu</label>
                  <select className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28] bg-white">
                    <option>Polikarbon Aydınlatma Profilleri</option>
                    <option>Konteyner Süpürgelik & Aksesuarları</option>
                    <option>PVC Plastik Borular</option>
                    <option>Özel Kalıp & OEM İmalatı</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs font-medium text-slate-700 block mb-1">Proje Notu / Tahmini Metraj</label>
                  <textarea rows={3} placeholder="Talep edilen profil boyu, renk ve tahmini metraj bilgisi..." className="w-full text-xs p-2.5 border border-slate-200 rounded focus:outline-none focus:border-[#F05A28]"></textarea>
                </div>

                <button type="submit" className="w-full bg-[#F05A28] hover:bg-orange-600 text-white font-semibold text-xs py-3 rounded transition-all shadow flex items-center justify-center gap-2">
                  <Send className="w-4 h-4" /> Teklif Talebini Gönder
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="bg-[#111315] text-slate-400 py-12 border-t border-slate-800 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <a href="#" className="flex items-center">
              <img 
                src={logo} 
                alt="Vinilplast" 
                className="h-7 w-auto object-contain opacity-90 hover:opacity-100 transition-opacity" 
              />
            </a>
            <span className="text-slate-600 hidden sm:inline border-l border-slate-800 pl-3">
              Endüstriyel Polimer Ekstrüzyon Çözümleri
            </span>
          </div>
          <div className="flex gap-6">
            <a href="#hakkimizda" className="hover:text-white transition-colors">Hakkımızda</a>
            <a href="#katalog" className="hover:text-white transition-colors">Ürünler</a>
            <a href="#kaynaklar" className="hover:text-white transition-colors">CAD Kütüphanesi</a>
            <a href="#teklif" className="hover:text-white transition-colors">İletişim & Teklif</a>
          </div>
          {/* Sosyal Medya İkonları */}
          <div className="flex items-center gap-2.5">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinilplast Facebook"
              title="Facebook"
              className="w-8 h-8 rounded-lg bg-[#283538] hover:bg-[#F05A28] text-slate-300 hover:text-white border border-slate-700/60 hover:border-[#F05A28] flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinilplast Instagram"
              title="Instagram"
              className="w-8 h-8 rounded-lg bg-[#283538] hover:bg-[#F05A28] text-slate-300 hover:text-white border border-slate-700/60 hover:border-[#F05A28] flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105"
            >
              <svg className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Vinilplast LinkedIn"
              title="LinkedIn"
              className="w-8 h-8 rounded-lg bg-[#283538] hover:bg-[#F05A28] text-slate-300 hover:text-white border border-slate-700/60 hover:border-[#F05A28] flex items-center justify-center transition-all duration-200 shadow-sm hover:scale-105"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
              </svg>
            </a>
          </div>
          <div>
            © 2026 Vinilplast A.Ş. Tüm hakları saklıdır.
          </div>
        </div>
      </footer>

      {/* 9. WHATSAPP YÜZEN BUTONU (ASİSTANIN HEMEN ÜZERİNDE) */}
      <WhatsAppButton />

      {/* 10. TEKNİK ASİSTAN (FLOATING LLM CHATBOT) */}
      <TechnicalAssistant />
    </div>
  );
}
