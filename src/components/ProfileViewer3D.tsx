import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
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

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 640;
    const height = container.clientHeight || 380;
    const lengthMm = parseLengthMm(lengthLabel, spec.defaultLengthMm);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#181d20');

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.5, 30000);
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;

    const ambient = new THREE.AmbientLight(0xffffff, 0.9);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.6);
    keyLight.position.set(220, 340, 260);
    const fillLight = new THREE.DirectionalLight(0xcbd5e1, 0.75);
    fillLight.position.set(-220, 120, -200);
    const rimLight = new THREE.DirectionalLight(0xf05a28, 0.45);
    rimLight.position.set(-180, -140, 160);
    scene.add(ambient, keyLight, fillLight, rimLight);

    const group = new THREE.Group();
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const edgesList: THREE.LineSegments[] = [];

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
        depth: Math.max(10, lengthMm),
        bevelEnabled: false,
        curveSegments: 20,
      });
      geometry.translate(0, 0, -Math.max(10, lengthMm) / 2);

      const appearance = resolveFinishAppearance(
        finishLabel,
        part.defaultColor,
        part.opacity ?? 1,
        Boolean(part.allowFinishOverride)
      );

      const isAluminum = part.materialKind === 'aluminum';
      const isTransparent = appearance.opacity < 1;
      const material = new THREE.MeshStandardMaterial({
        color: appearance.color,
        metalness: part.metalness ?? (isAluminum ? 0.88 : 0.05),
        roughness: part.roughness ?? (isAluminum ? 0.28 : appearance.roughness),
        transparent: isTransparent,
        opacity: appearance.opacity,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geometry, material);
      group.add(mesh);

      // Profil kesit ve kenar okunurluğu için hafif kenar çizgisi
      const edgesGeo = new THREE.EdgesGeometry(geometry, 28);
      const edgesMat = new THREE.LineBasicMaterial({
        color: isAluminum ? '#e2e8f0' : '#94a3b8',
        transparent: true,
        opacity: 0.25,
      });
      const lines = new THREE.LineSegments(edgesGeo, edgesMat);
      group.add(lines);

      geometries.push(geometry, edgesGeo);
      materials.push(material, edgesMat);
      edgesList.push(lines);
    }

    scene.add(group);

    const box = new THREE.Box3().setFromObject(group);
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const maxDim = Math.max(size.x, size.y, size.z, 60);

    // Modele göre ölçeklenmiş teknik grid zemini
    const gridSize = Math.max(240, Math.ceil((maxDim * 2.2) / 50) * 50);
    const divisions = Math.min(60, Math.max(12, Math.round(gridSize / 25)));
    const gridHelper = new THREE.GridHelper(gridSize, divisions, '#3b4852', '#263038');
    gridHelper.position.set(center.x, box.min.y - Math.max(2, size.y * 0.08), center.z);
    scene.add(gridHelper);

    controls.target.copy(center);
    camera.position.set(
      center.x + maxDim * 0.95,
      center.y + maxDim * 0.65,
      center.z + maxDim * 0.55
    );
    controls.update();

    let rafId = 0;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      controls.update();
      renderer.render(scene, camera);
    };
    animate();

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 640;
      const h = container.clientHeight || 380;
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
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [spec, lengthLabel, finishLabel]);

  return (
    <div
      ref={containerRef}
      className="h-[380px] w-full overflow-hidden rounded-lg border border-[#283538] bg-[#181d20]"
    />
  );
};
