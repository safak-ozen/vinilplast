import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { Lightbulb, RotateCcw } from 'lucide-react';
import type { ProfileGeometrySpec } from '../types/profile';

interface ProfileViewer3DProps {
  spec: ProfileGeometrySpec;
  lengthLabel: string;
  finishLabel: string;
}

function parseLengthMm(lengthLabel: string, fallbackMm: number): number {
  const match = lengthLabel.match(/(\d+(?:[.,]\d+)?)\s*mm/i);
  if (match) {
    const val = Number(match[1].replace(',', '.'));
    if (!Number.isNaN(val) && val > 0) return val;
  }
  const meterMatch = lengthLabel.match(/(\d+(?:[.,]\d+)?)\s*m\b/i);
  if (meterMatch) {
    const val = Number(meterMatch[1].replace(',', '.')) * 1000;
    if (!Number.isNaN(val) && val > 0) return val;
  }
  return fallbackMm;
}

function resolveFinishAppearance(
  finishLabel: string,
  baseColor: string,
  baseOpacity: number,
  allowOverride: boolean
): { color: string; opacity: number; roughness: number } {
  if (!allowOverride) {
    return { color: baseColor, opacity: baseOpacity, roughness: 0.28 };
  }

  const lower = finishLabel.toLowerCase();
  if (lower.includes('şeffaf') || lower.includes('transparent')) {
    return { color: '#e2e8f0', opacity: 0.35, roughness: 0.12 };
  }
  if (lower.includes('opal')) {
    return { color: '#f8fafc', opacity: 0.78, roughness: 0.32 };
  }
  if (lower.includes('kumlu') || lower.includes('sand')) {
    return { color: '#f1f5f9', opacity: 0.72, roughness: 0.55 };
  }
  if (lower.includes('gri') || lower.includes('grey') || lower.includes('gray')) {
    return { color: '#94a3b8', opacity: baseOpacity, roughness: 0.36 };
  }
  if (lower.includes('siyah') || lower.includes('black')) {
    return { color: '#334155', opacity: baseOpacity, roughness: 0.34 };
  }
  if (lower.includes('beyaz') || lower.includes('white')) {
    return { color: '#ffffff', opacity: baseOpacity, roughness: 0.28 };
  }

  return { color: baseColor, opacity: baseOpacity, roughness: 0.28 };
}

export const ProfileViewer3D: React.FC<ProfileViewer3DProps> = ({
  spec,
  lengthLabel,
  finishLabel,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [isLightOn, setIsLightOn] = useState(false);

  // Polikarbon üst kapak / difüzör içeren aydınlatma profillerini tespit et
  const hasLighting = spec.parts.some((p) => p.materialKind === 'polycarbonate');

  const lightControllerRef = useRef<{
    setLight: (on: boolean) => void;
    resetView: () => void;
  } | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 680;
    const height = container.clientHeight || 400;

    // Kesit boyutlarını hesapla
    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;

    for (const part of spec.parts) {
      for (const pt of part.points) {
        minX = Math.min(minX, pt.x);
        maxX = Math.max(maxX, pt.x);
        minY = Math.min(minY, pt.y);
        maxY = Math.max(maxY, pt.y);
      }
    }

    const crossWidth = maxX > minX ? maxX - minX : 40;
    const crossHeight = maxY > minY ? maxY - minY : 20;
    const crossDim = Math.max(crossWidth, crossHeight, 20);

    const parsedLengthMm = parseLengthMm(lengthLabel, spec.defaultLengthMm);

    // Uzun profillerde (1m, 3m, 4m) modelin mikroskobik ince bir çizgiye dönüşmemesi
    // ve kullanıcının başlangıç kesit detaylarını yakından net inceleyebilmesi için
    // dengeli ve estetik görsel numune derinliği (90 - 220 mm arası)
    const visualDepth = Math.min(
      Math.max(crossDim * 2.8, 90),
      Math.max(90, Math.min(parsedLengthMm, 220))
    );

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#111315');

    // 38° FOV ile izometrik teknik çizim açısına yakın perspektif
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.5, 10000);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;

    // Ortam ve yönlü stüdyo ışıkları
    const ambient = new THREE.AmbientLight(0xffffff, 0.85);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.7);
    keyLight.position.set(200, 320, 260);
    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.75);
    fillLight.position.set(-200, 120, -180);
    const rimLight = new THREE.DirectionalLight(0xf05a28, 0.4);
    rimLight.position.set(-160, -120, 160);
    scene.add(ambient, keyLight, fillLight, rimLight);

    const group = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const diffuserMaterials: THREE.MeshStandardMaterial[] = [];

    for (const part of spec.parts) {
      if (part.points.length < 3) continue;

      const shape = new THREE.Shape();
      shape.moveTo(part.points[0].x, part.points[0].y);
      for (let i = 1; i < part.points.length; i++) {
        shape.lineTo(part.points[i].x, part.points[i].y);
      }
      shape.closePath();

      if (part.holes?.length) {
        for (const holePts of part.holes) {
          if (holePts.length < 3) continue;
          const holePath = new THREE.Path();
          holePath.moveTo(holePts[0].x, holePts[0].y);
          for (let i = 1; i < holePts.length; i++) {
            holePath.lineTo(holePts[i].x, holePts[i].y);
          }
          holePath.closePath();
          shape.holes.push(holePath);
        }
      }

      const geometry = new THREE.ExtrudeGeometry(shape, {
        depth: visualDepth,
        bevelEnabled: false,
        curveSegments: 24,
      });
      geometry.translate(0, 0, -visualDepth / 2);

      const appearance = resolveFinishAppearance(
        finishLabel,
        part.defaultColor,
        part.opacity ?? 1,
        Boolean(part.allowFinishOverride)
      );

      const isAluminum = part.materialKind === 'aluminum';
      const isPolycarb = part.materialKind === 'polycarbonate';
      const isTransparent = appearance.opacity < 1;

      const material = new THREE.MeshStandardMaterial({
        color: appearance.color,
        metalness: part.metalness ?? (isAluminum ? 0.88 : 0.05),
        roughness: part.roughness ?? (isAluminum ? 0.28 : appearance.roughness),
        transparent: isTransparent,
        opacity: appearance.opacity,
        side: THREE.DoubleSide,
      });

      if (isPolycarb) {
        diffuserMaterials.push(material);
      }

      const mesh = new THREE.Mesh(geometry, material);
      group.add(mesh);

      // Profil kesit ve kenar okunurluğu için hafif kenar çizgisi
      const edgesGeo = new THREE.EdgesGeometry(geometry, 28);
      const edgesMat = new THREE.LineBasicMaterial({
        color: isAluminum ? '#e2e8f0' : isPolycarb ? '#cbd5e1' : '#94a3b8',
        transparent: true,
        opacity: 0.28,
      });
      const lines = new THREE.LineSegments(edgesGeo, edgesMat);
      group.add(lines);

      geometries.push(geometry, edgesGeo);
      materials.push(material, edgesMat);
    }

    scene.add(group);

    const box = new THREE.Box3().setFromObject(group);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const diag = Math.sqrt(size.x * size.x + size.y * size.y + size.z * size.z);
    const dist = diag * 1.05;

    // Teknik zemin gridi
    const gridSize = Math.max(200, Math.ceil((diag * 2.2) / 40) * 40);
    const divisions = Math.min(36, Math.max(16, Math.round(gridSize / 15)));
    const gridHelper = new THREE.GridHelper(gridSize, divisions, '#384650', '#1c242a');
    gridHelper.position.set(center.x, box.min.y - Math.max(1.5, size.y * 0.05), center.z);
    scene.add(gridHelper);

    // KULLANICI TALEBİ:
    // Başlangıç ucu (ön kesit yüzü) SOL ALTA bakan,
    // ürün gövdesi SAĞ ÜSTE doğru uzanan,
    // ve üst kapak/difüzörü net gösteren yakınlaştırılmış İZOMETRİK açı:
    const defaultCamPos = new THREE.Vector3(
      center.x + dist * 0.92,
      center.y + dist * 0.72,
      center.z + dist * 1.15
    );

    camera.position.copy(defaultCamPos);
    controls.target.copy(center);
    controls.update();

    // LED Aydınlatma Işık Grubu (Kanal içi homojen lineer ışık simülasyonu)
    const ledLightsGroup = new THREE.Group();
    const lightColor = 0xfffaee; // 4000K sıcak-beyaz doğal LED ışığı
    const lightDist = Math.max(crossDim * 3.5, 140);
    const lightIntensity = 2.6;

    const p1 = new THREE.PointLight(lightColor, lightIntensity, lightDist, 1.2);
    p1.position.set(center.x, center.y + size.y * 0.05, center.z + size.z * 0.3);

    const p2 = new THREE.PointLight(lightColor, lightIntensity, lightDist, 1.2);
    p2.position.set(center.x, center.y + size.y * 0.05, center.z);

    const p3 = new THREE.PointLight(lightColor, lightIntensity, lightDist, 1.2);
    p3.position.set(center.x, center.y + size.y * 0.05, center.z - size.z * 0.3);

    ledLightsGroup.add(p1, p2, p3);

    // Kanal içinde yanan LED şerit taban çizgisi
    const ledStripGeo = new THREE.BoxGeometry(
      Math.max(2, crossWidth * 0.25),
      0.8,
      visualDepth * 0.94
    );
    const ledStripMat = new THREE.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
    });
    const ledStripMesh = new THREE.Mesh(ledStripGeo, ledStripMat);
    ledStripMesh.position.set(center.x, center.y - size.y * 0.15, center.z);
    ledLightsGroup.add(ledStripMesh);

    geometries.push(ledStripGeo);
    materials.push(ledStripMat);

    ledLightsGroup.visible = isLightOn;
    scene.add(ledLightsGroup);

    // Başlangıç aydınlatma durumunu senkronize et
    if (isLightOn) {
      diffuserMaterials.forEach((mat) => {
        mat.emissive.set('#fff6e6');
        mat.emissiveIntensity = 2.8;
        mat.roughness = 0.35;
        mat.needsUpdate = true;
      });
    }

    // Controller ref'i dış state değişikliklerine bağla
    lightControllerRef.current = {
      setLight: (on: boolean) => {
        ledLightsGroup.visible = on;
        diffuserMaterials.forEach((mat) => {
          if (on) {
            mat.emissive.set('#fff6e6');
            mat.emissiveIntensity = 2.8;
            mat.roughness = 0.35;
          } else {
            mat.emissive.set(0x000000);
            mat.emissiveIntensity = 0;
            mat.roughness = 0.28;
          }
          mat.needsUpdate = true;
        });
      },
      resetView: () => {
        controls.target.copy(center);
        camera.position.copy(defaultCamPos);
        controls.update();
      },
    };

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 680;
      const h = container.clientHeight || 400;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      controls.dispose();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      scene.remove(gridHelper);
      scene.remove(ledLightsGroup);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      lightControllerRef.current = null;
    };
  }, [spec, lengthLabel, finishLabel]);

  // Işık butonu tıklandığında Three.js sahnesini yeniden yüklemeden dinamik güncelle
  useEffect(() => {
    if (lightControllerRef.current) {
      lightControllerRef.current.setLight(isLightOn);
    }
  }, [isLightOn]);

  return (
    <div className="relative w-full overflow-hidden rounded-xl border border-slate-700/80 bg-[#111315] shadow-inner">
      <div ref={containerRef} className="h-[400px] w-full" />

      {/* Üst Butonlar (Minimal Aydınlatma Butonu ve İzometrik Açı Butonu) */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        {hasLighting ? (
          <button
            type="button"
            onClick={() => setIsLightOn((prev) => !prev)}
            className={`pointer-events-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold backdrop-blur-md border transition-all duration-300 shadow-lg cursor-pointer ${
              isLightOn
                ? 'bg-amber-400/25 text-amber-300 border-amber-400/60 shadow-[0_0_20px_rgba(251,191,36,0.45)]'
                : 'bg-[#111315]/85 text-slate-300 border-slate-700/80 hover:bg-[#283538] hover:text-white'
            }`}
            title={
              isLightOn
                ? 'LED Aydınlatmayı Kapat'
                : 'LED Aydınlatmayı Aç (Canlı Simülasyon)'
            }
          >
            <Lightbulb
              className={`w-3.5 h-3.5 transition-transform duration-300 ${
                isLightOn
                  ? 'text-amber-300 scale-110 drop-shadow-[0_0_6px_rgba(251,191,36,0.9)]'
                  : 'text-slate-400'
              }`}
            />
            <span>{isLightOn ? 'LED Aydınlatma: Açık' : 'LED Işık Aç'}</span>
            {isLightOn && (
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            )}
          </button>
        ) : (
          <div />
        )}

        <button
          type="button"
          onClick={() => lightControllerRef.current?.resetView()}
          className="pointer-events-auto flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-medium bg-[#111315]/85 text-slate-300 border border-slate-700/80 hover:bg-[#283538] hover:text-white backdrop-blur-md transition-all shadow cursor-pointer"
          title="Varsayılan İzometrik Açıya Dön"
        >
          <RotateCcw className="w-3 h-3 text-[#F05A28]" />
          <span>İzometrik Açı</span>
        </button>
      </div>
    </div>
  );
};
