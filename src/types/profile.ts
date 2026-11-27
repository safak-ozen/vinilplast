export type ProfileMaterialKind = "aluminum" | "polycarbonate" | "pvc";

export interface Point2D {
  x: number;
  y: number;
}

export interface ProfilePart {
  id: string;
  label: string;
  materialKind: ProfileMaterialKind;
  points: Point2D[];
  holes?: Point2D[][];
  defaultColor: string;
  opacity?: number;
  metalness?: number;
  roughness?: number;
  allowFinishOverride?: boolean;
}

export interface ProfileGeometrySpec {
  shortCode: string;
  drawingNo?: string;
  toleranceStandard?: string;
  crossSectionAreaMm2?: number;
  weightPerMeterGr?: number;
  defaultLengthMm: number;
  parts: ProfilePart[];
}
