import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  Send, 
  Sparkles, 
  ChevronRight, 
  ArrowRight,
  ExternalLink,
  Minimize2,
  Layers,
  Wrench,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { productsData, type Product } from '../data/products';
import botAvatar from '../favicon/android-chrome-192x192.png';

interface Message {
  id: string;
  sender: 'user' | 'bot';
  text: string;
  matchedProducts?: Product[];
  actionLink?: {
    url: string;
    label: string;
  };
  timestamp: string;
}

const QUICK_PROMPT_CHIPS = [
  {
    icon: Layers,
    text: '47mm polikarbon difüzör özellikleri'
  },
  {
    icon: Wrench,
    text: 'Konteyner süpürgelik ve köşe profilleri'
  },
  {
    icon: Sparkles,
    text: '10mm - 110mm PVC plastik borular'
  },
  {
    icon: ShieldCheck,
    text: 'Özel ekstrüzyon kalıp & tolerans standartları'
  }
];

const GREETING_RESPONSES = [
  "Merhaba! Vinilplast teknik asistanına hoş geldiniz. Aydınlatma difüzörleri, mobilya profilleri veya özel kesit kalıp ihtiyaçlarınız için nasıl yardımcı olabilirim?",
  "Selamlar! Bugün hangi profil kesiti veya teknik detay hakkında bilgi almak istersiniz?",
  "Merhaba! İster katalogdan kesit arayın, ister teknik çiziminizi iletmek için RFQ oluşturun; size yardımcı olmaktan memnuniyet duyarım."
];

const GRATITUDE_RESPONSES = [
  "Rica ederim, projenize katkı sağlayabildiysem ne mutlu! Başka bir kesit veya teknik tolerans sorunuz olursa buradayım.",
  "Ben teşekkür ederim. Sorularınız olursa dilediğiniz zaman yazabilirsiniz, iyi çalışmalar dilerim!",
  "Rica ederim! Dilerseniz sayfanın altındaki formdan hızlı numune veya resmi teklif de talep edebilirsiniz."
];

export const TechnicalAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [isThinking, setIsThinking] = useState(false);
  const [isStreaming, setIsStreaming] = useState(false);
  const [unreadCount, setUnreadCount] = useState(1);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-msg',
      sender: 'bot',
      text: 'Merhaba! Ben Vinilplast Teknik Asistanı.\n\nİstanbul Tuzla Deri OSB tesisimizde ürettiğimiz polikarbon aydınlatma profilleri, konteyner süpürgelikleri, PVC plastik borular ve özel kalıp/OEM imalat süreçlerimizle ilgili teknik sorularınızı yanıtlayabilirim.\n\nAşağıdaki hazır konulardan birini seçebilir veya aradığınız kesit ve hammaddeyi yazabilirsiniz.',
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    }
  ]);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const streamingIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Otomatik aşağı kaydırma
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isThinking, isStreaming]);

  // Pencere açıldığında inputa odaklan
  useEffect(() => {
    if (isOpen) {
      setUnreadCount(0);
      setTimeout(() => inputRef.current?.focus(), 250);
    }
  }, [isOpen]);

  // Temizleme
  useEffect(() => {
    return () => {
      if (streamingIntervalRef.current) {
        clearInterval(streamingIntervalRef.current);
      }
    };
  }, []);

  // Sayfa içi bölümlere kaydırma yardımcısı
  const handleNavigate = (url: string) => {
    const el = document.querySelector(url);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Zeki Yerel Yanıt & Eşleştirme Motoru
  const generateBotResponse = (userQuery: string): {
    text: string;
    matchedProducts?: Product[];
    actionLink?: { url: string; label: string };
  } => {
    const q = userQuery.toLocaleLowerCase('tr-TR').trim();

    // 1. NEZAKET / TEŞEKKÜR HAVUZU (Teşekkürler, sağ ol, eline sağlık vb.)
    const gratitudeKeywords = [
      'teşekkür', 'tesekkur', 'sağ ol', 'sag ol', 'sağol', 'sagol', 
      'eline sağlık', 'eline saglik', 'eyvallah', 'harika', 'süper', 
      'super', 'çok iyi', 'cok iyi', 'tamamdır', 'tamamdir', 'saol'
    ];
    if (gratitudeKeywords.some((kw) => q.includes(kw))) {
      return {
        text: GRATITUDE_RESPONSES[Math.floor(Math.random() * GRATITUDE_RESPONSES.length)]
      };
    }

    // 2. İLETİŞİM / LOKASYON HAVUZU (Neredesiniz, adres, telefon, iletişim vb.)
    const locationKeywords = [
      'neredesiniz', 'nerdesiniz', 'nerede', 'nerde', 'adres', 'adresiniz', 
      'lokasyon', 'yeriniz', 'konum', 'harita', 'telefon', 'numara', 
      'iletişim', 'iletisim', 'mail', 'e-posta', 'eposta', 'ulaşım', 'ulasim',
      'nasıl gelebilirim', 'nasil gelebilirim'
    ];
    if (locationKeywords.some((kw) => q.includes(kw))) {
      return {
        text: `**Vinilplast Üretim Tesisi ve İletişim Bilgileri:**\n\n` +
              `📍 **Fabrika & Genel Merkez:**\n` +
              `Deri Osb Mah, Kumpas Cad. No: 16 Tuzla / İSTANBUL\n\n` +
              `✉️ **Kurumsal E-Posta:**\n` +
              `info@vinilplast.com\n\n` +
              `Toptan sipariş, numune veya özel ekstrüzyon kalıp projeleriniz için sayfamızdaki hızlı RFQ formundan bize ulaşabilirsiniz.`,
        actionLink: { url: '#teklif', label: 'İletişim & Teklif Formuna Git' }
      };
    }

    // 3. TEKNİK / SPESİFİK SORULAR

    // 3.1. 47mm Polikarbon Difüzör / LED Aydınlatma
    if (q.includes('47mm') || q.includes('47 mm') || (q.includes('difüzör') && q.includes('polikarbon')) || q.includes('opal kapak')) {
      const match = productsData.filter((p) => p.baseCode === '03.047.1000.370');
      return {
        text: `**47 mm Lineer LED Üst Kapağı (Kod: 03.047.1000.370)** profilimiz, aydınlatma armatür üreticileri için yüksek optik verimlilik ve homojen ışık dağılımı sağlayacak şekilde tasarlanmıştır.\n\n` +
              `• **Kesit Boyutları:** W: 47mm x H: 12mm\n` +
              `• **Hammadde:** UV stabilizeli mühendislik sınıfı Polikarbonat (PC)\n` +
              `• **Işık Difüzyonu:** %85 - %92 geçirgenlik, kumlu beyaz (sand effect) homojen optik difüzyon.\n` +
              `• **Yüzey / Renk:** Kumlu Beyaz (Sand Effect), Opal Difüzör\n` +
              `• **Paketleme:** 240 Metre / Koli (Koli ağırlığı 22 kg)\n` +
              `• **Boy Seçenekleri:** 1000 mm, 3000 mm, 6000 mm veya talep edilen özel proje boyu`,
        matchedProducts: match,
        actionLink: { url: '#katalog', label: 'Ürünü Katalogda İncele' }
      };
    }

    // 3.2. Konteyner Süpürgelik & Aksesuarları
    if (q.includes('süpürgelik') || q.includes('supurgelik') || q.includes('konteyner') || q.includes('fuga') || q.includes('fugalı') || q.includes('fugali') || q.includes('l köşe') || q.includes('l kose') || q.includes('köşe profili')) {
      const matches = productsData.filter((p) => p.categorySlug === 'supurgelik');
      return {
        text: `Vinilplast **Konteyner Süpürgelik ve Köşe Profili Sistemleri**:\n\n` +
              `1. **Fugalı PVC Süpürgelik (Kod: 02.250.4000.370):**\n` +
              `   • Standart 4 metre boy (Koli ebat: 4.05 x 0.21 x 0.07 m)\n` +
              `   • Darbeye dayanıklı sert PVC hammadde, Ham Beyaz yüzey\n\n` +
              `2. **30 mm Ergonomik PVC Süpürgelik (Kod: 02.300.XXXX.370):**\n` +
              `   • 30 mm ergonomik taban kesiti, 4 m boy\n\n` +
              `3. **Köşe ve Bitiş Aksesuarları:**\n` +
              `   • 90° Fugalı İç Köşe (02.790), Dış Köşe (02.780), Köşe Bitişi (02.700) ve L Köşe Koruma Profili (02.360.4000.370)`,
        matchedProducts: matches,
        actionLink: { url: '#katalog', label: 'Konteyner Süpürgelik Kataloğunu Gör' }
      };
    }

    // 3.3. PVC Plastik Borular (10mm - 110mm)
    if (q.includes('boru') || q.includes('borular') || q.includes('pvc boru') || q.includes('çap') || q.includes('cap') || q.includes('ø') || q.includes('110mm') || q.includes('63mm') || q.includes('50mm')) {
      const matches = productsData.filter((p) => p.categorySlug === 'borular');
      return {
        text: `Vinilplast **PVC Plastik Borular** grubunda Ø 10 mm'den Ø 110 mm'ye kadar geniş çap aralığında üretim yapmaktayız:\n\n` +
              `• **Mevcut Çaplar:** Ø 10, 16, 20, 25, 32, 40, 50, 55, 63, 75, 90 ve 110 mm\n` +
              `• **Standart Boy:** 3000 mm (3 Metre) veya talep üzerine (Upon Request) projeye özel kesim\n` +
              `• **Hammadde & Renk:** Yüksek rijitliğe sahip sert PVC (Endüstriyel Gri ve Beyaz)\n` +
              `• **Kullanım Alanları:** Elektrik kablo geçişleri, tesisat muhafazaları ve endüstriyel akış hatları`,
        matchedProducts: matches.slice(0, 4),
        actionLink: { url: '#katalog', label: 'Plastik Boru Kataloğunu İncele' }
      };
    }

    // 3.4. Etanj Armatür Gövdeleri
    if (q.includes('etanj') || q.includes('48mm') || q.includes('48 mm') || q.includes('49x69') || q.includes('çift tırnak') || q.includes('cift tirnak')) {
      const match = productsData.filter((p) => p.baseCode.startsWith('03.480') || p.baseCode.startsWith('03.695'));
      return {
        text: `**Polikarbon LED Armatür Etanj Gövdelerimiz:**\n\n` +
              `1. **48 mm LED Armatür Etanj (03.480.1200.370):** 1.2 m standart boy, 12 adet/koli, 3.75 kg koli ağırlığı.\n` +
              `2. **48 mm LED Çift Tırnak Etanj (03.480V.1200.370):** Çift tırnaklı kanal, 1.2 m, 3.5 kg.\n` +
              `3. **49x69 mm LED Armatür Etanj (03.695.1200.370):** Geniş kesit, 1.2 m, 10 adet/koli, 4.25 kg.`,
        matchedProducts: match,
        actionLink: { url: '#katalog', label: 'Etanj Gövdeleri İncele' }
      };
    }

    // 3.5. Özel Kalıp, Fason, OEM veya Özel Kesit
    if (q.includes('özel kalıp') || q.includes('ozel kalip') || q.includes('fason') || q.includes('özel kesit') || q.includes('oem') || q.includes('kalıphane') || q.includes('kalıp')) {
      return {
        text: `Vinilplast, standart profillere ek olarak müşteriye özel **CAD/DWG tabanlı ekstrüzyon kalıp tasarımı ve OEM seri üretim** gerçekleştirmektedir.\n\n` +
              `**Tuzla Deri OSB Kalıphane Kabiliyetlerimiz:**\n` +
              `1. **Tasarım & Analiz:** 2D/3D (DWG, STEP) teknik çizimleriniz tolerans ve akış simülasyonuna alınır.\n` +
              `2. **Kalıp İmalatı:** Özel takım çelikleri tel erozyon ve CNC tezgahlarımızda mikron seviyesinde işlenir.\n` +
              `3. **Prototip Numune Doğrulama (FAI):** Deneme ekstrüzyonu yapılarak ±0.01 mm hassasiyet kontrolü ve numune onayı sağlanır.\n` +
              `4. **Seri Üretim:** Onaylanan kalıpla çift vidalı hatlarımızda tonajlı seri imalat başlatılır.\n\n` +
              `Özel kalıp projeniz için teknik çizim ve şartnamenizi doğrudan RFQ formumuzdan iletebilirsiniz.`,
        actionLink: { url: '#teklif', label: 'Özel Kalıp & RFQ Talebi Gönder' }
      };
    }

    // 3.6. Tolerans, Alev Geciktiricilik (UL94), Yangın, Standartlar
    if (q.includes('tolerans') || q.includes('alev') || q.includes('ul94') || q.includes('standart') || q.includes('rohs') || q.includes('yanmazlık') || q.includes('yangın') || q.includes('optik')) {
      return {
        text: `Vinilplast üretim prosesleri uluslararası kalite normları ve yangın güvenliği standartlarına tam uyumludur:\n\n` +
              `• **Kritik Kesit Toleransı:** Hassas kalibratör ve vakumlu soğutma banyolarımız ile **±0.01 mm** kesit toleransı garanti edilir.\n` +
              `• **Yangın Dayanımı (UL94):** Polikarbon aydınlatma profillerimiz **UL94 V0 ve V2** alev geciktiricilik (kendiliğinden sönen) standartlarına uygundur.\n` +
              `• **Optik Standart:** Homojen difüzyon sağlayan kumlu opal difüzörlerde **%85 - %92** ışık geçirgenliği ve UV sararma direnci mevcuttur.\n` +
              `• **Çevre & Sağlık:** Tüm polimer girdileri **RoHS** ve **REACH** direktiflerine tam uyumludur.`,
        actionLink: { url: '#kaynaklar', label: 'Teknik Sertifikaları & Raporları Al' }
      };
    }

    // 3.7. CAD / DWG / Şartname / Çizim
    if (q.includes('cad') || q.includes('dwg') || q.includes('step') || q.includes('şartname') || q.includes('sartname') || q.includes('çizim') || q.includes('cizim') || q.includes('pdf')) {
      return {
        text: `Vinilplast teknik kütüphanesinde tüm profillerimizin 2D DWG, 3D STEP kesit modellemeleri ve laboratuvar test şartnameleri hazır bulunmaktadır.\n\n` +
              `İlgili dosyaları doğrudan 'Teknik Kaynaklar' bölümümüzden indirebilirsiniz.`,
        actionLink: { url: '#kaynaklar', label: 'Teknik Kütüphane & CAD İndir' }
      };
    }

    // 4. DİNAMİK ÜRÜN / ÖLÇÜ / HAMMADDE TARAMASI
    // Sadece kullanıcı gerçekten bir ürün adı, ölçü (mm), hammadde (PC, PVC, HIPS, GPPS) veya teknik terim sorduğunda tara
    const isTechnicalQuery = 
      q.includes('mm') || 
      /\b\d+\b/.test(q) || 
      q.includes('pc') || 
      q.includes('pvc') || 
      q.includes('hips') || 
      q.includes('gpps') || 
      q.includes('polikarbon') || 
      q.includes('profil') || 
      q.includes('kesit') || 
      q.includes('katalog') || 
      q.includes('ürün') ||
      q.includes('urun');

    if (isTechnicalQuery) {
      const dynamicMatches = productsData.filter((p) => {
        const pName = p.name.toLocaleLowerCase('tr-TR');
        const pCode = p.baseCode.toLocaleLowerCase('tr-TR');
        const pCat = p.category.toLocaleLowerCase('tr-TR');
        const pDim = p.sectionDimensions.toLocaleLowerCase('tr-TR');
        return (
          pName.includes(q) ||
          pCode.includes(q) ||
          pCat.includes(q) ||
          pDim.toLocaleLowerCase('tr-TR').includes(q)
        );
      });

      if (dynamicMatches.length > 0) {
        return {
          text: `Aramanızla eşleşen ${dynamicMatches.length} adet profil bulundu:`,
          matchedProducts: dynamicMatches,
          actionLink: { url: '#katalog', label: 'Katalogda Tümünü İncele' }
        };
      }
    }

    // 5. SELAMLAŞMA HAVUZU (Merhaba, selam, iyi günler vb.)
    const greetingKeywords = [
      'merhaba', 'selam', 'selamlar', 'iyi günler', 'iyi gunler', 
      'günaydın', 'gunaydin', 'iyi akşamlar', 'iyi aksamlar', 
      'merhabalar', 'hey', 'hi', 'hello', 'slm', 'mrb', 'kolay gelsin'
    ];
    if (greetingKeywords.some((kw) => q.includes(kw))) {
      return {
        text: GREETING_RESPONSES[Math.floor(Math.random() * GREETING_RESPONSES.length)]
      };
    }

    // 6. GENEL FALLBACK (Hiçbir kategoriye uymayan genel metin)
    return {
      text: "Bu ifadeyle doğrudan eşleşen bir ürün kesiti bulamadım. Aramak istediğiniz profil ölçüsünü (örn: '47mm') yazabilir veya doğrudan teknik satış ekibimizle iletişime geçebilirsiniz.",
      actionLink: { url: '#teklif', label: 'Teknik Satış Ekibine Yazın' }
    };
  };

  // Mesaj Gönderme ve Streaming / Daktilo Akışı
  const handleSendMessage = (messageText: string) => {
    const textToSend = messageText.trim();
    if (!textToSend || isThinking || isStreaming) return;

    // Kullanıcı mesajını ekle
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');

    // 400ms pulsing animasyonu ("Vinilplast Mühendislik Botu yanıt hazırlıyor...")
    setIsThinking(true);

    setTimeout(() => {
      setIsThinking(false);

      const botResult = generateBotResponse(textToSend);
      const botMsgId = `bot-${Date.now()}`;
      const fullText = botResult.text;

      // Boş metinli bot mesajı oluştur
      const initialBotMsg: Message = {
        id: botMsgId,
        sender: 'bot',
        text: '',
        timestamp: new Date().toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, initialBotMsg]);
      setIsStreaming(true);

      // Daktilo / Typewriter akışı (her adımda birkaç karakter eklenir)
      let currentIndex = 0;
      const chunkSize = 3;
      const intervalSpeed = 12; // ms

      streamingIntervalRef.current = setInterval(() => {
        currentIndex += chunkSize;

        if (currentIndex >= fullText.length) {
          if (streamingIntervalRef.current) {
            clearInterval(streamingIntervalRef.current);
            streamingIntervalRef.current = null;
          }

          // Akış tamamlandı: Tam metni ve varsa kartları / butonları bağla
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === botMsgId
                ? {
                    ...msg,
                    text: fullText,
                    matchedProducts: botResult.matchedProducts,
                    actionLink: botResult.actionLink
                  }
                : msg
            )
          );
          setIsStreaming(false);
        } else {
          const currentSub = fullText.slice(0, currentIndex);
          setMessages((prev) =>
            prev.map((msg) => (msg.id === botMsgId ? { ...msg, text: currentSub } : msg))
          );
        }
      }, intervalSpeed);
    }, 400);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSendMessage(input);
  };

  // Basit metin biçimlendirici (kalın yazı ** ** ve liste işaretleri)
  const renderFormattedText = (text: string) => {
    return text.split('\n').map((line, lineIndex) => {
      // Kalın harfleri ayrıştır
      const parts = line.split(/(\*\*.*?\*\*)/g);
      return (
        <p key={lineIndex} className="min-h-[1.1rem]">
          {parts.map((part, partIndex) => {
            if (part.startsWith('**') && part.endsWith('**')) {
              return (
                <strong key={partIndex} className="font-semibold text-[#283538]">
                  {part.slice(2, -2)}
                </strong>
              );
            }
            return part;
          })}
        </p>
      );
    });
  };

  return (
    <aside aria-label="Vinilplast Teknik Asistan" className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 font-sans">
      {/* 1. SOHBET PENCERESİ */}
      {isOpen && (
        <div className="w-[calc(100vw-2rem)] sm:w-[420px] max-w-[420px] h-[580px] max-h-[85vh] bg-white border border-slate-200/90 rounded-2xl shadow-2xl flex flex-col overflow-hidden mb-3 animate-in fade-in slide-in-from-bottom-5 duration-200">
          {/* Header */}
          <div className="bg-[#283538] text-white p-3.5 sm:p-4 flex items-center justify-between border-b border-slate-700/80 shrink-0">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img 
                  src={botAvatar} 
                  alt="Vinilplast Bot" 
                  className="w-9 h-9 rounded-lg bg-white/10 p-0.5 border border-white/20 object-contain shadow-xs" 
                />
                <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#283538] animate-pulse"></span>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold tracking-tight text-white">Vinilplast Teknik Asistan</h3>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#F05A28]/25 text-[#F05A28] border border-[#F05A28]/40">
                    B2B AI
                  </span>
                </div>
                <p className="text-[11px] text-slate-300">Mühendislik & Ürün Danışmanı</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Küçült"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                title="Kapat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Mesaj Akışı Alanı */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50/50">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`flex gap-2.5 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {/* Bot Avatarı */}
                {msg.sender === 'bot' && (
                  <img 
                    src={botAvatar} 
                    alt="Bot" 
                    className="w-7 h-7 rounded-md bg-white p-0.5 border border-slate-200 object-contain shrink-0 mt-0.5" 
                  />
                )}

                <div className={`max-w-[85%] space-y-2`}>
                  {/* Mesaj Balonu */}
                  <div 
                    className={`p-3 text-xs sm:text-[13px] leading-relaxed rounded-2xl ${
                      msg.sender === 'user' 
                        ? 'bg-[#F05A28] text-white rounded-tr-xs shadow-xs' 
                        : 'bg-white border border-slate-200 text-slate-700 rounded-tl-xs shadow-xs'
                    }`}
                  >
                    {renderFormattedText(msg.text)}

                    {/* Daktilo Aktif İmleci */}
                    {isStreaming && msg.sender === 'bot' && msg.id === messages[messages.length - 1]?.id && (
                      <span className="inline-block w-1.5 h-3.5 bg-[#F05A28] ml-1 animate-pulse align-middle" />
                    )}
                  </div>

                  {/* Eşleşen Mini Ürün Kartları */}
                  {msg.matchedProducts && msg.matchedProducts.length > 0 && (
                    <div className="space-y-2 pt-1 animate-in fade-in duration-300">
                      {msg.matchedProducts.map((p) => (
                        <div 
                          key={p.id}
                          className="bg-white border border-slate-200/90 rounded-xl p-3 shadow-xs hover:border-[#F05A28]/50 transition-colors text-left"
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#F05A28] bg-orange-50 px-2 py-0.5 rounded">
                              {p.category}
                            </span>
                            <span className="text-[10px] font-mono text-slate-400">
                              {p.baseCode}
                            </span>
                          </div>
                          <div className="text-xs font-bold text-[#283538] mb-1">{p.name}</div>
                          {p.drawingImage && (
                            <div className="my-1.5 p-1 bg-slate-50 rounded border border-slate-100 flex items-center justify-center h-14">
                              <img src={p.drawingImage} alt={p.name} className="max-h-full max-w-full object-contain mix-blend-multiply" />
                            </div>
                          )}
                          <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono mb-2">
                            <span>Kesit: <strong className="text-slate-700">{p.sectionDimensions}</strong></span>
                            <span>Paket: {typeof p.boxInfo.pieces === 'number' ? `${p.boxInfo.pieces} Ad.` : p.boxInfo.pieces}</span>
                          </div>
                          <a
                            href="#katalog"
                            onClick={() => handleNavigate('#katalog')}
                            className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#F05A28] hover:text-orange-700"
                          >
                            <span>Katalogda Teknik Detayı Gör</span>
                            <ChevronRight className="w-3 h-3" />
                          </a>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Eylem Yönlendirme Butonu */}
                  {msg.actionLink && (
                    <div className="pt-1 animate-in fade-in duration-300">
                      <a
                        href={msg.actionLink.url}
                        onClick={() => handleNavigate(msg.actionLink!.url)}
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#283538] hover:bg-slate-800 text-white text-xs font-semibold shadow-xs transition-colors"
                      >
                        <FileText className="w-3.5 h-3.5 text-[#F05A28]" />
                        <span>{msg.actionLink.label}</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  )}

                  {/* Zaman Damgası */}
                  <div className={`text-[10px] text-slate-400 px-1 ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                    {msg.timestamp}
                  </div>
                </div>
              </div>
            ))}

            {/* Yanıt Hazırlanıyor Animasyonu (400ms pulsing dots) */}
            {isThinking && (
              <div className="flex items-center gap-2.5 text-xs text-slate-500 py-1 animate-in fade-in duration-150">
                <img 
                  src={botAvatar} 
                  alt="Bot" 
                  className="w-7 h-7 rounded-md bg-white p-0.5 border border-slate-200 object-contain shrink-0" 
                />
                <div className="bg-white border border-slate-200 rounded-2xl rounded-tl-xs px-3.5 py-2.5 shadow-xs flex items-center gap-2">
                  <div className="flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F05A28] animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F05A28] animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F05A28] animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                  <span className="text-[11px] text-slate-500 font-medium">Vinilplast Mühendislik Botu yanıt hazırlıyor...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Hazır Öneri Soruları (Quick Prompt Chips) */}
          <div className="p-2.5 bg-white border-t border-slate-100 flex items-center gap-1.5 overflow-x-auto no-scrollbar shrink-0">
            {QUICK_PROMPT_CHIPS.map((chip, idx) => {
              const IconComp = chip.icon;
              return (
                <button
                  key={idx}
                  onClick={() => handleSendMessage(chip.text)}
                  disabled={isThinking || isStreaming}
                  className="inline-flex items-center gap-1.5 text-[11px] text-slate-600 bg-slate-100/80 hover:bg-orange-50 hover:text-[#F05A28] hover:border-[#F05A28]/40 border border-slate-200/80 px-2.5 py-1.5 rounded-full whitespace-nowrap transition-colors cursor-pointer shrink-0 disabled:opacity-50"
                >
                  <IconComp className="w-3 h-3 text-[#F05A28] shrink-0" />
                  <span>{chip.text}</span>
                </button>
              );
            })}
          </div>

          {/* Mesaj Giriş Formu */}
          <form onSubmit={handleSubmit} className="p-3 bg-white border-t border-slate-200 flex items-center gap-2 shrink-0">
            <input 
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Bir profil ölçüsü, hammadde veya soru yazın..."
              disabled={isThinking || isStreaming}
              className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 focus:outline-none focus:border-[#F05A28] focus:bg-white transition-all disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking || isStreaming}
              className="bg-[#F05A28] hover:bg-orange-600 disabled:bg-slate-300 text-white p-2.5 rounded-xl shadow-xs transition-colors flex items-center justify-center shrink-0 cursor-pointer disabled:cursor-not-allowed"
              title="Gönder"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>

          {/* Alt Bilgi */}
          <div className="px-3 py-1.5 bg-slate-50 border-t border-slate-100 text-[10px] text-slate-400 text-center flex items-center justify-center gap-1.5">
            <span>Vinilplast yerel teknik veritabanı ile çalışır</span>
            <span>•</span>
            <a href="#teklif" onClick={() => handleNavigate('#teklif')} className="hover:text-[#F05A28] inline-flex items-center gap-0.5">
              <span>RFQ Formu</span>
              <ExternalLink className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      )}

      {/* 2. ASİSTAN TETİKLEME BUTONU (Floating Toggle) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="group relative flex items-center gap-3 bg-[#283538] hover:bg-slate-800 text-white pl-3.5 pr-4 py-2.5 rounded-full shadow-xl border border-slate-700/80 hover:border-[#F05A28] transition-all duration-300 hover:scale-105 cursor-pointer"
        >
          {/* Favicon Logo İkonu */}
          <div className="relative">
            <img 
              src={botAvatar} 
              alt="Vinilplast Asistan" 
              className="w-8 h-8 rounded-full bg-white p-0.5 border border-white/30 object-contain shadow-xs" 
            />
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-[#283538] animate-pulse"></span>
          </div>

          <div className="text-left hidden sm:block">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-white tracking-tight">Teknik Asistan</span>
              <span className="text-[9px] font-mono px-1 py-0.2 rounded bg-[#F05A28] text-white font-semibold">
                AI
              </span>
            </div>
            <div className="text-[10px] text-slate-300 font-medium">Mühendislik & Fiyat</div>
          </div>

          {/* Bildirim Balonu */}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#F05A28] text-white text-[10px] font-bold rounded-full flex items-center justify-center shadow-md animate-bounce">
              {unreadCount}
            </span>
          )}
        </button>
      )}
    </aside>
  );
};

