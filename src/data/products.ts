// 1. Polikarbon Aydınlatma Profilleri Kesit Görselleri
import img03_043 from '../assets/03.043 - 18 mm LED Üst Kapağı.png';
import img03_047 from '../assets/03.047 - 47 mm Lineer LED Üst Kapağı.png';
import img03_103 from '../assets/03.103 - 10 mm 0103 LED Üst Kapağı.png';
import img03_114 from '../assets/03.114 - 49x69 mm LED Armatür Etanj Gövde.png';
import img03_115 from '../assets/03.115 - 12 mm 0115 LED Üst Kapak.png';
import img03_122 from '../assets/03.122 - 12 mm 0122 LED Üst Kapak.png';
import img03_124 from '../assets/03.124 - 12 mm 0124 LED Üst Kapak.png';
import img03_155 from '../assets/03.155 - 15 mm 0155 LED Üst Kapak.png';
import img03_172 from '../assets/03.172 - 18 mm 0180 LED Üst Kapak.png';
import img03_230 from '../assets/03.230 - 23 mm 0230 LED Üst Kapak.png';
import img03_250 from '../assets/03.250 - 25 mm 0250 LED Üst Kapak.png';
import img03_265 from '../assets/03.265 - 26x16 mm 0265 LED Üst Kapak.png';
import img03_330 from '../assets/03.330 - 33 mm 0330 LED Üst Kapak.png';
import img03_480 from '../assets/03.480 - 48 mm LED Armatür Etanj Gövde.png';
import img03_480V from '../assets/03.480V - 48 mm LED Çift Tırnak Armatür Etanj.png';
import img03_610 from '../assets/03.610 - 60 mm 0610 LED Üst Kapak.png';

// 2. Konteyner Süpürgelik Kesit & Ürün Görselleri
import img02_250_cad from '../assets/02.250 - Fugalı PVC Süpürgelik-1.png';
import img02_250_corner from '../assets/02.250 - Fugalı PVC Süpürgelik.png';
import img02_300 from '../assets/02.300 - 30 mm Ergonomik PVC Süpürgelik.png';

// 3. Plastik Borular Kesit Görselleri (12 Çap)
import imgPipe10 from '../assets/10 mm PVC Boru.png';
import imgPipe16 from '../assets/16 mm PVC Boru.png';
import imgPipe20 from '../assets/20 mm PVC Boru.png';
import imgPipe25 from '../assets/25 mm PVC Boru.png';
import imgPipe32 from '../assets/32 mm PVC Boru.png';
import imgPipe40 from '../assets/40 mm PVC Boru.png';
import imgPipe50 from '../assets/50 mm PVC Boru.png';
import imgPipe55 from '../assets/55 mm PVC Boru.png';
import imgPipe63 from '../assets/63 mm PVC Boru.png';
import imgPipe75 from '../assets/75 mm PVC Boru.png';
import imgPipe90 from '../assets/90 mm PVC Boru.png';
import imgPipe110 from '../assets/110 mm PVC Boru.png';

export type ProductCategorySlug = 'all' | 'aydinlatma' | 'supurgelik' | 'borular';

export type Product = {
  id: string;
  category: string;
  categorySlug: ProductCategorySlug;
  name: string;
  baseCode: string;
  sectionDimensions: string;
  lengths: string[];
  finishes: string[];
  drawingImage?: string;
  boxInfo: {
    pieces: number | string;
    standardLength: string;
    weight: string;
    boxDimensions?: string;
  };
};

export const productsData: Product[] = [
  // ==========================================
  // 1. POLİKARBON AYDINLATMA PROFİLLERİ (22 ÜRÜN)
  // ==========================================
  {
    id: "03-480-1200-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "48 mm LED Armatür Etanj Gövde",
    baseCode: "03.480.1200.370",
    sectionDimensions: "W: 48mm x H: 45mm",
    drawingImage: img03_480,
    lengths: ["1200 mm (1.2m)", "1500 mm", "Özel Boy"],
    finishes: ["Beyaz (White)", "UV Dayanımlı"],
    boxInfo: {
      pieces: 12,
      standardLength: "1.2 m",
      weight: "3.75 kg",
    }
  },
  {
    id: "03-480v-1200-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "48 mm LED Çift Tırnak Armatür Etanj",
    baseCode: "03.480V.1200.370",
    sectionDimensions: "W: 48mm Çift Tırnak",
    drawingImage: img03_480V,
    lengths: ["1200 mm (1.2m)", "Özel Boy"],
    finishes: ["Beyaz (White)", "UV Dayanımlı"],
    boxInfo: {
      pieces: 12,
      standardLength: "1.2 m",
      weight: "3.5 kg",
    }
  },
  {
    id: "03-695-1200-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "49x69 mm LED Armatür Etanj Gövde",
    baseCode: "03.695.1200.370",
    sectionDimensions: "W: 49mm x H: 69mm",
    drawingImage: img03_114,
    lengths: ["1200 mm (1.2m)", "Özel Kesim"],
    finishes: ["Beyaz (White)", "Yüksek Mukavemet"],
    boxInfo: {
      pieces: 10,
      standardLength: "1.2 m",
      weight: "4.25 kg",
    }
  },
  {
    id: "03-047-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "47 mm Lineer LED Üst Kapağı",
    baseCode: "03.047.1000.370",
    sectionDimensions: "W: 47mm x H: 12mm",
    drawingImage: img03_047,
    lengths: ["1000 mm", "3000 mm", "6000 mm", "Proje Kesimi"],
    finishes: ["Kumlu Beyaz (Sand Effect)", "Opal Difüzör"],
    boxInfo: {
      pieces: "240 Metre",
      standardLength: "Rulo / 3-6 m",
      weight: "22 kg",
    }
  },
  {
    id: "03-043-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "18 mm LED Üst Kapağı",
    baseCode: "03.043.1000.370",
    sectionDimensions: "W: 18mm",
    drawingImage: img03_043,
    lengths: ["1000 mm", "3000 mm", "Özel Boy"],
    finishes: ["Beyaz (White)", "Şeffaf (Transparent)"],
    boxInfo: {
      pieces: "300 Metre",
      standardLength: "3 m",
      weight: "18 kg",
    }
  },
  {
    id: "03-124-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "12 mm 0124 LED Üst Kapak",
    baseCode: "03.124.1000.370",
    sectionDimensions: "W: 12mm (0124 Serisi)",
    drawingImage: img03_124,
    lengths: ["3000 mm (3m)", "Özel Boy"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-115-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "12 mm 0115 LED Üst Kapak",
    baseCode: "03.115.1000.370",
    sectionDimensions: "W: 12mm (0115 Serisi)",
    drawingImage: img03_115,
    lengths: ["3000 mm (3m)", "Özel Boy"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-103-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "10 mm 0103 LED Üst Kapak",
    baseCode: "03.103.1000.370",
    sectionDimensions: "W: 10mm (Ultra İnce)",
    drawingImage: img03_103,
    lengths: ["1000 mm", "3000 mm"],
    finishes: ["Opal Difüzör", "Kumlu Beyaz"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-122-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "12 mm 0122 LED Üst Kapak",
    baseCode: "03.122.1000.370",
    sectionDimensions: "W: 12mm (0122 Serisi)",
    drawingImage: img03_122,
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-172-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "18 mm 0180 LED Üst Kapak",
    baseCode: "03.172.1000.370",
    sectionDimensions: "W: 18mm (0180 Serisi)",
    drawingImage: img03_172,
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Kumlu Beyaz"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-230-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "23 mm 0230 LED Üst Kapak",
    baseCode: "03.230.1000.370",
    sectionDimensions: "W: 23mm (0230 Serisi)",
    drawingImage: img03_230,
    lengths: ["3000 mm", "Özel Boy"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-330-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "33 mm 0330 LED Üst Kapak",
    baseCode: "03.330.1000.370",
    sectionDimensions: "W: 33mm (Geniş Kesit)",
    drawingImage: img03_330,
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Kumlu Beyaz"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "16.5 kg",
    }
  },
  {
    id: "03-610-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "60 mm 0610 LED Üst Kapak",
    baseCode: "03.610.1000.370",
    sectionDimensions: "W: 60mm (Geniş Lineer)",
    drawingImage: img03_610,
    lengths: ["3000 mm", "6000 mm"],
    finishes: ["Opal Difüzör", "Homojen Işık"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "72 kg",
    }
  },
  {
    id: "03-250-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "25 mm 0250 LED Üst Kapak",
    baseCode: "03.250.1000.370",
    sectionDimensions: "W: 25mm (0250 Serisi)",
    drawingImage: img03_250,
    lengths: ["3000 mm", "Özel Boy"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-265-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "26x16 mm 0265 LED Üst Kapak",
    baseCode: "03.265.1000.370",
    sectionDimensions: "W: 26mm x H: 16mm",
    drawingImage: img03_265,
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Kumlu"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-155-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "15 mm 0155 LED Üst Kapak",
    baseCode: "03.155.1000.370",
    sectionDimensions: "W: 15mm (0155 Serisi)",
    drawingImage: img03_155,
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-165-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "16 mm 0165 LED Üst Kapak",
    baseCode: "03.165.1000.370",
    sectionDimensions: "W: 16mm (0165 Serisi)",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-165-2-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "16 mm 0165-2 LED Üst Kapak",
    baseCode: "03.165-2.1000.370",
    sectionDimensions: "W: 16mm (Tip 2)",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-160-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "16 mm 0160 LED Üst Kapak",
    baseCode: "03.160.1000.370",
    sectionDimensions: "W: 16mm (0160 Serisi)",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-137-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "13 mm 0137 LED Üst Kapak",
    baseCode: "03.137.1000.370",
    sectionDimensions: "W: 13mm (0137 Serisi)",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Şeffaf"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-267-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "26 mm LED Üst Kapağı",
    baseCode: "03.267.1000.370",
    sectionDimensions: "W: 26mm",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Kumlu Beyaz"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "03-286-1000-370",
    category: "Polikarbon Aydınlatma Profilleri",
    categorySlug: "aydinlatma",
    name: "28 mm LED Üst Kapağı",
    baseCode: "03.286.1000.370",
    sectionDimensions: "W: 28mm",
    lengths: ["3000 mm", "Özel Kesim"],
    finishes: ["Opal Difüzör", "Kumlu Beyaz"],
    boxInfo: {
      pieces: "Paket Bazlı",
      standardLength: "3 m",
      weight: "Standart Koli",
    }
  },

  // ==========================================
  // 2. KONTEYNER SÜPÜRGELİK VE AKSESUARLARI (8 ÜRÜN)
  // ==========================================
  {
    id: "02-250-4000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "Fugalı PVC Süpürgelik",
    baseCode: "02.250.4000.370",
    sectionDimensions: "Fugalı Taban Kesiti x 4m",
    drawingImage: img02_250_cad,
    lengths: ["4000 mm (4 m Standart)", "Özel Kesim"],
    finishes: ["Ham Beyaz (Original White)", "Mat Yüzey"],
    boxInfo: {
      pieces: "Metraj Bazlı",
      standardLength: "4 m",
      weight: "Standart Koli",
      boxDimensions: "4.05 x 0.21 x 0.07 m"
    }
  },
  {
    id: "02-700-4000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "Fugalı PVC Süpürgelik Köşeleri",
    baseCode: "02.700.4000.370",
    sectionDimensions: "Fugalı Profil Köşe Bitişi",
    drawingImage: img02_250_corner,
    lengths: ["Adet Bazlı"],
    finishes: ["Ham Beyaz (Original White)"],
    boxInfo: {
      pieces: "Adet Bazlı",
      standardLength: "Bitiş Elemanı",
      weight: "Standart Kutu",
    }
  },
  {
    id: "02-790-0000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "Fugalı PVC İç Köşe Aksesuarı",
    baseCode: "02.790.0000.370",
    sectionDimensions: "İç Köşe 90° Dönüş",
    lengths: ["Adet Bazlı"],
    finishes: ["Ham Beyaz"],
    boxInfo: {
      pieces: "Adet Bazlı",
      standardLength: "Aksesuar",
      weight: "Koli İçi Kutu",
    }
  },
  {
    id: "02-780-0000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "Fugalı PVC Dış Köşe Aksesuarı",
    baseCode: "02.780.0000.370",
    sectionDimensions: "Dış Köşe 90° Dönüş",
    lengths: ["Adet Bazlı"],
    finishes: ["Ham Beyaz"],
    boxInfo: {
      pieces: "Adet Bazlı",
      standardLength: "Aksesuar",
      weight: "Koli İçi Kutu",
    }
  },
  {
    id: "02-300-xxxx-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "30 mm Ergonomik PVC Süpürgelik",
    baseCode: "02.300.XXXX.370",
    sectionDimensions: "H: 30mm Ergonomik Kesit",
    drawingImage: img02_300,
    lengths: ["4000 mm (4 m Standart)", "Özel Kesim"],
    finishes: ["Ham Beyaz (Original White)"],
    boxInfo: {
      pieces: "Metraj Bazlı",
      standardLength: "4 m",
      weight: "Standart Koli",
    }
  },
  {
    id: "02-390-0000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "30 mm Ergonomik Süpürgelik İç Köşe",
    baseCode: "02.390.0000.370",
    sectionDimensions: "30mm 90° İç Köşe",
    lengths: ["Adet Bazlı"],
    finishes: ["Ham Beyaz"],
    boxInfo: {
      pieces: "Adet Bazlı",
      standardLength: "Aksesuar",
      weight: "Koli İçi Kutu",
    }
  },
  {
    id: "02-380-0000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "30 mm Ergonomik Süpürgelik Dış Köşe",
    baseCode: "02.380.0000.370",
    sectionDimensions: "30mm 90° Dış Köşe",
    lengths: ["Adet Bazlı"],
    finishes: ["Ham Beyaz"],
    boxInfo: {
      pieces: "Adet Bazlı",
      standardLength: "Aksesuar",
      weight: "Koli İçi Kutu",
    }
  },
  {
    id: "02-360-4000-370",
    category: "Konteyner Süpürgelik",
    categorySlug: "supurgelik",
    name: "L Köşe Profili",
    baseCode: "02.360.4000.370",
    sectionDimensions: "L Tipi Köşe ve Koruma Kesiti",
    lengths: ["4000 mm (4 m Standart)", "Özel Kesim"],
    finishes: ["Ham Beyaz", "Darbe Dayanımlı PVC"],
    boxInfo: {
      pieces: "Metraj Bazlı",
      standardLength: "4 m",
      weight: "Standart Koli",
    }
  },

  // ==========================================
  // 3. PLASTİK BORULAR (12 ÜRÜN)
  // ==========================================
  {
    id: "05-010-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "10 mm PVC Boru",
    baseCode: "05.010.3000.XXX",
    sectionDimensions: "Ø 10 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe10,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-016-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "16 mm PVC Boru",
    baseCode: "05.016.3000.XXX",
    sectionDimensions: "Ø 16 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe16,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-020-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "20 mm PVC Boru",
    baseCode: "05.020.3000.XXX",
    sectionDimensions: "Ø 20 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe20,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-025-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "25 mm PVC Boru",
    baseCode: "05.025.3000.XXX",
    sectionDimensions: "Ø 25 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe25,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-032-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "32 mm PVC Boru",
    baseCode: "05.032.3000.XXX",
    sectionDimensions: "Ø 32 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe32,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-040-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "40 mm PVC Boru",
    baseCode: "05.040.3000.XXX",
    sectionDimensions: "Ø 40 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe40,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-050-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "50 mm PVC Boru",
    baseCode: "05.050.3000.XXX",
    sectionDimensions: "Ø 50 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe50,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-055-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "55 mm PVC Boru",
    baseCode: "05.055.3000.XXX",
    sectionDimensions: "Ø 55 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe55,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-063-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "63 mm PVC Boru",
    baseCode: "05.063.3000.XXX",
    sectionDimensions: "Ø 63 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe63,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-075-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "75 mm PVC Boru",
    baseCode: "05.075.3000.XXX",
    sectionDimensions: "Ø 75 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe75,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-090-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "90 mm PVC Boru",
    baseCode: "05.090.3000.XXX",
    sectionDimensions: "Ø 90 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe90,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  },
  {
    id: "05-110-3000-xxx",
    category: "Plastik Borular",
    categorySlug: "borular",
    name: "110 mm PVC Boru",
    baseCode: "05.110.3000.XXX",
    sectionDimensions: "Ø 110 mm Dış Çap",
    lengths: ["3000 mm (3 m)", "Talep Üzeri (Upon Request)"],
    finishes: ["Endüstriyel Gri", "Beyaz", "Sert PVC"],
    drawingImage: imgPipe110,
    boxInfo: {
      pieces: "Talep Üzeri",
      standardLength: "3 m",
      weight: "Standart Bağ / Paket",
    }
  }
];
