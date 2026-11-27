import React, { useState } from 'react';

// =========================================================================
// WHATSAPP ENTEGRASYON ALTYAPISI
// =========================================================================
// İşletmenize ait WhatsApp numaranızı aşağıdaki değişkene uluslararası 
// formatta (başında '+' olmadan, örn: "905321234567") yazmanız yeterlidir.
export const WHATSAPP_PHONE_NUMBER = "905XXXXXXXXX"; 

// Müşteri butona tıkladığında WhatsApp sohbetinde otomatik açılacak karşılama mesajı:
export const WHATSAPP_DEFAULT_MESSAGE = 
  "Merhaba Vinilplast, ürün kataloğunuz ve özel ekstrüzyon profil imalatı hakkında bilgi almak istiyorum.";

export const WhatsAppButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    // Numara henüz tanımlanmamışsa kullanıcıya yönlendirici bir bilgilendirme sun
    if (WHATSAPP_PHONE_NUMBER.includes('X')) {
      e.preventDefault();
      const confirmed = window.confirm(
        "WhatsApp İletişim Altyapısı Hazır!\n\n" +
        "WhatsApp numaranızı bağlamak için:\n" +
        "1. src/components/WhatsAppButton.tsx dosyasını açın.\n" +
        "2. 'WHATSAPP_PHONE_NUMBER' değişkenine şirket telefon numaranızı (örn: 905321234567) yazın.\n\n" +
        "Test amacıyla doğrudan WhatsApp Web'e devam etmek ister misiniz?"
      );
      if (confirmed) {
        window.open(`https://wa.me/?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`, '_blank', 'noopener,noreferrer');
      }
      return;
    }

    const url = `https://wa.me/${WHATSAPP_PHONE_NUMBER}?text=${encodeURIComponent(WHATSAPP_DEFAULT_MESSAGE)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="fixed bottom-24 right-6 z-40 flex items-center select-none font-sans">
      {/* Tooltip / Bilgi Baloncuğu */}
      <div 
        className={`hidden sm:flex items-center gap-1.5 mr-3 bg-white text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-lg border border-slate-200 transition-all duration-200 pointer-events-none ${
          showTooltip ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-[#25D366] animate-pulse" />
        <span>WhatsApp ile Hızlı İletişim</span>
      </div>

      {/* WhatsApp Yüzen Butonu */}
      <button
        onClick={handleClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        aria-label="WhatsApp İletişim Hattı"
        className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 group relative"
      >
        {/* Yumuşak Yeşil Dalga Animasyonu */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] opacity-30 animate-ping -z-10 group-hover:opacity-50" />

        {/* Orijinal WhatsApp İkonu */}
        <svg 
          className="w-7 h-7 fill-current drop-shadow-sm transition-transform group-hover:scale-110" 
          viewBox="0 0 24 24"
        >
          <path d="M12.031 2C6.496 2 2 6.496 2 12.031c0 1.97.57 3.805 1.554 5.352L2 22l4.77-1.523A9.972 9.972 0 0 0 12.03 22c5.535 0 10.031-4.496 10.031-10.031S17.566 2 12.031 2zm5.86 14.168c-.244.686-1.42 1.306-1.956 1.38-.518.072-1.18.102-3.8-0.98-3.344-1.38-5.502-4.78-5.67-5-.166-.22-1.36-1.81-1.36-3.45 0-1.64.86-2.45 1.168-2.78.307-.33.67-.412.894-.412.223 0 .447.002.643.01.208.01.488-.08.764.58.283.687.965 2.355 1.05 2.527.084.173.14.376.027.603-.112.227-.168.368-.335.565-.168.196-.353.438-.504.59-.168.167-.343.348-.148.683.196.335.87 1.433 1.867 2.32 1.282 1.14 2.36 1.493 2.696 1.66.335.168.531.14.728-.084.196-.224.84-0.978 1.063-1.314.224-.336.447-.28.755-.168.307.112 1.955.922 2.29 1.09.335.167.558.25.642.39.083.14.083.812-.16 1.498z"/>
        </svg>
      </button>
    </div>
  );
};
