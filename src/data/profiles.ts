import type { Product } from "./products";
import type { Point2D, ProfileGeometrySpec } from "../types/profile";

function addArc(
  pts: Point2D[],
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  startDeg: number,
  endDeg: number,
  steps = 24
): void {
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const rad = ((startDeg + (endDeg - startDeg) * t) * Math.PI) / 180;
    pts.push({
      x: Number((cx + Math.cos(rad) * rx).toFixed(3)),
      y: Number((cy + Math.sin(rad) * ry).toFixed(3)),
    });
  }
}

function createCirclePoints(radius: number, segments = 48): Point2D[] {
  const pts: Point2D[] = [];
  addArc(pts, 0, 0, radius, radius, 0, 360, segments);
  return pts;
}

function build03114(): Point2D[] {
  // 11.40 mm genişlik, 3.75 mm toplam yükseklik, 0.80 mm üst kalınlık, 2.95 mm bacak[span_13](start_span)[span_13](end_span)
  const pts: Point2D[] = [];
  pts.push({ x: -5.7, y: 1.875 }, { x: 5.7, y: 1.875 }, { x: 5.7, y: 1.075 });
  // Sağ bacak dıştan içe kavisli iniş
  addArc(pts, 3.9, 1.075, 1.0, 2.95, 0, -90, 12);
  pts.push({ x: 3.9, y: -1.875 });
  addArc(pts, 3.2, 1.075, 0.9, 2.95, -90, 0, 12);
  pts.push({ x: -3.2, y: 1.075 });
  // Sol bacak içten dışa kavis
  addArc(pts, -3.2, 1.075, 0.9, 2.95, 180, 270, 12);
  pts.push({ x: -4.63, y: -1.875 });
  addArc(pts, -3.9, 1.075, 1.0, 2.95, 270, 180, 12);
  pts.push({ x: -5.7, y: 1.075 });
  return pts;
}

function build03115(): Point2D[] {
  // 11.50 mm üst genişlik, 4.20 mm yükseklik, 0.62 mm kalınlık, 11.02 mm alt açıklık[span_14](start_span)[span_14](end_span)
  const pts: Point2D[] = [];
  addArc(pts, 0, -2.5, 5.75, 4.6, 135, 45, 24);
  pts.push({ x: 5.51, y: -2.1 }, { x: 4.8, y: -2.1 });
  addArc(pts, 5.6, -0.6, 0.85, 1.5, -90, -180, 12);
  addArc(pts, 0, -3.2, 4.85, 4.68, 45, 135, 24);
  addArc(pts, -5.6, -0.6, 0.85, 1.5, 0, -90, 12);
  pts.push({ x: -5.51, y: -2.1 });
  return pts;
}

function build03122(): Point2D[] {
  // 12.20 mm üst genişlik, 13.40 mm alt tırnak, 4.78 mm yükseklik, 1.00 mm üst / 0.80 mm yan[span_15](start_span)[span_15](end_span)
  const pts: Point2D[] = [];
  addArc(pts, 0, -3.2, 6.1, 5.59, 125, 55, 24);
  pts.push({ x: 6.1, y: 1.39 }, { x: 6.7, y: -1.6 }, { x: 6.1, y: -2.39 }, { x: 5.9, y: -2.39 });
  pts.push({ x: 5.9, y: 1.39 });
  addArc(pts, 0, -3.2, 5.3, 4.59, 55, 125, 24);
  pts.push({ x: -5.9, y: 1.39 }, { x: -5.9, y: -2.39 }, { x: -6.1, y: -2.39 }, { x: -6.7, y: -1.6 }, { x: -6.1, y: 1.39 });
  return pts;
}

function build03124(): Point2D[] {
  // 12.49 mm üst genişlik, 6.40 mm yükseklik, 0.90 mm kalınlık, 8.00 / 10.00 / 12.00 mm alt[span_16](start_span)[span_16](end_span)
  const pts: Point2D[] = [];
  addArc(pts, 0, -1.8, 6.245, 5.0, 155, 25, 28);
  pts.push({ x: 6.0, y: 1.2 }, { x: 6.0, y: -3.2 }, { x: 4.0, y: -3.2 }, { x: 4.0, y: -1.2 });
  addArc(pts, 0, -1.8, 5.345, 4.1, 25, 155, 28);
  pts.push({ x: -4.0, y: -1.2 }, { x: -4.0, y: -3.2 }, { x: -6.0, y: -3.2 }, { x: -6.0, y: 1.2 });
  return pts;
}

function build03130(): Point2D[] {
  // 8.20 mm toplam yükseklik, 1.00 mm üst kalınlık, ~13.00 mm taban[span_17](start_span)[span_17](end_span)
  const pts: Point2D[] = [];
  pts.push({ x: -6.5, y: -4.1 }, { x: -6.5, y: -1.5 });
  addArc(pts, 0, -1.5, 6.5, 5.6, 180, 0, 28);
  pts.push({ x: 6.5, y: -4.1 }, { x: 5.4, y: -4.1 }, { x: 5.4, y: -1.5 });
  addArc(pts, 0, -1.5, 5.4, 4.6, 0, 180, 28);
  pts.push({ x: -5.4, y: -4.1 });
  return pts;
}

function build03043(): Point2D[] {
  // 43.00 mm genişlik, 17.96 mm yükseklik, 1.10 mm kalınlık[span_18](start_span)[span_18](end_span)
  const pts: Point2D[] = [];
  addArc(pts, 0, -6.5, 21.5, 17.96, 162, 18, 32);
  pts.push({ x: 20.575, y: -6.5 }, { x: 19.5, y: -5.4 }, { x: 18.455, y: -6.2 });
  addArc(pts, 0, -6.5, 20.4, 16.86, 18, 162, 32);
  pts.push({ x: -19.5, y: -5.4 }, { x: -20.575, y: -6.5 });
  return pts;
}

function build03480Aluminum(): Point2D[] {
  // 48.00 mm genişlik, alt kademe 45.90 mm, taban 38.00 / 43.50 mm[span_19](start_span)[span_19](end_span)[span_20](start_span)[span_20](end_span)
  return [
    { x: -19.0, y: -22.95 },
    { x: 19.0, y: -22.95 },
    { x: 21.75, y: -16.65 },
    { x: 17.8, y: -16.65 },
    { x: 17.8, y: -13.85 },
    { x: 24.0, y: -13.85 },
    { x: 24.0, y: 9.05 },
    { x: 22.8, y: 9.05 },
    { x: 22.8, y: 5.5 },
    { x: 20.4, y: 5.5 },
    { x: 20.4, y: 4.5 },
    { x: 22.8, y: 4.5 },
    { x: 22.8, y: -12.65 },
    { x: 16.6, y: -12.65 },
    { x: 16.6, y: -17.85 },
    { x: 19.8, y: -17.85 },
    { x: 18.2, y: -21.75 },
    { x: -18.2, y: -21.75 },
    { x: -19.8, y: -17.85 },
    { x: -16.6, y: -17.85 },
    { x: -16.6, y: -12.65 },
    { x: -22.8, y: -12.65 },
    { x: -22.8, y: 4.5 },
    { x: -20.4, y: 4.5 },
    { x: -20.4, y: 5.5 },
    { x: -22.8, y: 5.5 },
    { x: -22.8, y: 9.05 },
    { x: -24.0, y: 9.05 },
    { x: -24.0, y: -13.85 },
    { x: -17.8, y: -13.85 },
    { x: -17.8, y: -16.65 },
    { x: -21.75, y: -16.65 },
  ];
}

function build03480Diffuser(): Point2D[] {
  const pts: Point2D[] = [];
  pts.push({ x: -24.0, y: 9.05 });
  addArc(pts, -15.5, 9.05, 8.5, 13.9, 180, 90, 14);
  pts.push({ x: 15.5, y: 22.95 });
  addArc(pts, 15.5, 9.05, 8.5, 13.9, 90, 0, 14);
  pts.push({ x: 24.0, y: 9.05 }, { x: 22.9, y: 9.05 });
  addArc(pts, 15.5, 9.05, 7.4, 12.8, 0, 90, 14);
  pts.push({ x: -15.5, y: 21.85 });
  addArc(pts, -15.5, 9.05, 7.4, 12.8, 90, 180, 14);
  pts.push({ x: -22.9, y: 9.05 });
  return pts;
}

function build03695Diffuser(): Point2D[] {
  // 49.00 mm genişlik, üst kubbe 1.00 mm kalınlık[span_21](start_span)[span_21](end_span)
  const pts: Point2D[] = [];
  addArc(pts, 0, 6.5, 24.5, 28.25, 180, 0, 32);
  pts.push({ x: 23.5, y: 6.5 });
  addArc(pts, 0, 6.5, 23.5, 27.25, 0, 180, 32);
  return pts;
}

export const PROFILE_SPECS: Record<string, ProfileGeometrySpec> = {
  "03.047": {
    shortCode: "03.047",
    drawingNo: "LED-4-URUN",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 79.2,
    weightPerMeterGr: 95,
    defaultLengthMm: 1000,
    parts: [
      {
        id: "pc-cover",
        label: "Polikarbon Üst Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.72,
        roughness: 0.25,
        allowFinishOverride: true,
        points: [
          { x: -23.5, y: 3.0 },
          { x: 23.5, y: 3.0 },
          { x: 23.5, y: 1.6 },
          { x: 22.85, y: 1.4 },
          { x: 21.2, y: 0.4 },
          { x: 21.8, y: -2.2 },
          { x: 20.6, y: -2.6 },
          { x: 19.6, y: -0.4 },
          { x: 17.8, y: 1.4 },
          { x: -17.8, y: 1.4 },
          { x: -19.6, y: -0.4 },
          { x: -20.6, y: -2.6 },
          { x: -21.8, y: -2.2 },
          { x: -21.2, y: 0.4 },
          { x: -22.85, y: 1.4 },
        ],
      },
    ],
  },
  "03.480": {
    shortCode: "03.480",
    drawingNo: "LED-1-URUN",
    defaultLengthMm: 1200,
    parts: [
      {
        id: "body-base",
        label: "Alüminyum Alt Gövde",
        materialKind: "aluminum",
        defaultColor: "#cbd5e1",
        metalness: 0.88,
        roughness: 0.28,
        allowFinishOverride: false,
        points: build03480Aluminum(),
      },
      {
        id: "pc-diffuser",
        label: "Üst Difüzör Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#f1f5f9",
        opacity: 0.68,
        roughness: 0.28,
        allowFinishOverride: true,
        points: build03480Diffuser(),
      },
    ],
  },
  "03.480V": {
    shortCode: "03.480V",
    drawingNo: "LED-1-URUN-2",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 235,
    weightPerMeterGr: 282,
    defaultLengthMm: 1200,
    parts: [
      {
        id: "body-base-v",
        label: "Alüminyum Alt Gövde",
        materialKind: "aluminum",
        defaultColor: "#cbd5e1",
        metalness: 0.88,
        roughness: 0.28,
        allowFinishOverride: false,
        points: build03480Aluminum(),
      },
      {
        id: "pc-diffuser-v",
        label: "Üst Difüzör Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#f1f5f9",
        opacity: 0.68,
        roughness: 0.28,
        allowFinishOverride: true,
        points: build03480Diffuser(),
      },
    ],
  },
  "03.695": {
    shortCode: "03.695",
    drawingNo: "ALILA URUN",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 273,
    weightPerMeterGr: 329,
    defaultLengthMm: 1200,
    parts: [
      {
        id: "body-base-695",
        label: "Alüminyum Alt Gövde",
        materialKind: "aluminum",
        defaultColor: "#cbd5e1",
        metalness: 0.88,
        roughness: 0.28,
        allowFinishOverride: false,
        points: [
          { x: -24.5, y: -34.75 },
          { x: 24.5, y: -34.75 },
          { x: 24.5, y: 6.5 },
          { x: 23.6, y: 6.5 },
          { x: 23.6, y: -33.85 },
          { x: -23.6, y: -33.85 },
          { x: -23.6, y: 6.5 },
          { x: -24.5, y: 6.5 },
        ],
      },
      {
        id: "pc-dome-695",
        label: "Üst Polikarbon Kubbe",
        materialKind: "polycarbonate",
        defaultColor: "#f1f5f9",
        opacity: 0.72,
        roughness: 0.24,
        allowFinishOverride: true,
        points: build03695Diffuser(),
      },
    ],
  },
  "03.114": {
    shortCode: "03.114",
    drawingNo: "LED-KAPAGI-GOLA1",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 14,
    weightPerMeterGr: 17,
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-gola1",
        label: "Polikarbon Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.74,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03114(),
      },
    ],
  },
  "03.043": {
    shortCode: "03.043",
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-043",
        label: "Polikarbon Kavisli Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.72,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03043(),
      },
    ],
  },
  "03.115": {
    shortCode: "03.115",
    drawingNo: "LED-12-URUN",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 12.5,
    weightPerMeterGr: 15,
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-115",
        label: "Polikarbon Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.74,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03115(),
      },
    ],
  },
  "03.122": {
    shortCode: "03.122",
    drawingNo: "LED-10-URUN",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 19,
    weightPerMeterGr: 23,
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-122",
        label: "Polikarbon Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.74,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03122(),
      },
    ],
  },
  "03.124": {
    shortCode: "03.124",
    drawingNo: "LED-2,2",
    toleranceStandard: "DIN ISO 3302-1 E1",
    crossSectionAreaMm2: 21,
    weightPerMeterGr: 25,
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-124",
        label: "Polikarbon Kapak",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.74,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03124(),
      },
    ],
  },
  "03.130": {
    shortCode: "03.130",
    drawingNo: "T2 OLCULERI",
    defaultLengthMm: 3000,
    parts: [
      {
        id: "pc-130",
        label: "T2 Kesit Gövde",
        materialKind: "polycarbonate",
        defaultColor: "#e2e8f0",
        opacity: 0.74,
        roughness: 0.25,
        allowFinishOverride: true,
        points: build03130(),
      },
    ],
  },
};

export function getShortCode(baseCode: string): string {
  return baseCode.split(".").slice(0, 2).join(".");
}

export function resolveProfileForProduct(product: Product): ProfileGeometrySpec | null {
  const shortCode = getShortCode(product.baseCode);
  if (PROFILE_SPECS[shortCode]) {
    return PROFILE_SPECS[shortCode];
  }

  if (product.categorySlug === "borular") {
    const match = product.sectionDimensions.match(/(\d+)\s*mm/i);
    const outerDiameter = match ? Number(match[1]) : 20;
    const outerR = outerDiameter / 2;
    const wallThickness = Math.max(1.2, Number((outerDiameter * 0.08).toFixed(2)));
    const innerR = Math.max(1, outerR - wallThickness);

    return {
      shortCode,
      defaultLengthMm: 3000,
      parts: [
        {
          id: "pvc-pipe",
          label: "Sert PVC Boru Kesiti",
          materialKind: "pvc",
          defaultColor: "#64748b",
          roughness: 0.4,
          allowFinishOverride: true,
          points: createCirclePoints(outerR, 48),
          holes: [createCirclePoints(innerR, 48).reverse()],
        },
      ],
    };
  }

  return null;
}
