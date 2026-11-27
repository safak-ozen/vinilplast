import React, { useState, useEffect } from 'react';
import { Download, FileText, Check, Box, X, ZoomIn, ZoomOut, RotateCcw } from 'lucide-react';
import type { Product } from '../data/products';
import { resolveProfileForProduct } from '../data/profiles';
import { ProfileViewer3D } from './ProfileViewer3D';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const [selectedLength, setSelectedLength] = useState(product.lengths[0]);
  const [selectedFinish, setSelectedFinish] = useState(product.finishes[0]);
  const [is3DOpen, setIs3DOpen] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  useEffect(() => {
    if (!isLightboxOpen) {
      setZoomLevel(1);
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const profileSpec = resolveProfileForProduct(product);

  const renderCadSvg = () => {
    if (product.categorySlug === 'borular') {
      return (
        <svg className="w-24 h-18 text-slate-700 stroke-current fill-none" viewBox="0 0 100 80">
          <circle cx="50" cy="40" r="28" strokeWidth="2.5" />
          <circle cx="50" cy="40" r="22" strokeWidth="1.5" strokeDasharray="3 2" />
          <line x1="15" y1="40" x2="85" y2="40" strokeWidth="0.8" strokeDasharray="2 2" className="text-slate-400" />
          <line x1="50" y1="8" x2="50" y2="72" strokeWidth="0.8" strokeDasharray="2 2" className="text-slate-400" />
        </svg>
      );
    }

    if (product.categorySlug === 'supurgelik') {
      return (
        <svg className="w-24 h-18 text-slate-700 stroke-current fill-none" viewBox="0 0 100 80">
          <path d="M25 15 L25 65 L80 65 L80 58 L32 58 L32 15 Z" strokeWidth="2.5" fill="rgba(40,53,56,0.06)" />
          <path d="M25 35 L20 35 L20 45 L25 45" strokeWidth="1.5" />
          <line x1="80" y1="58" x2="88" y2="58" strokeWidth="1" strokeDasharray="2 2" className="text-[#F05A28]" />
        </svg>
      );
    }

    return (
      <svg className="w-24 h-18 text-slate-700 stroke-current fill-none" viewBox="0 0 100 80">
        <path d="M15 55 Q50 20 85 55 L82 60 Q50 30 18 60 Z" strokeWidth="2" fill="rgba(240,90,40,0.08)" />
        <path d="M15 55 L12 58 L16 62 L18 60" strokeWidth="1.5" />
        <path d="M85 55 L88 58 L84 62 L82 60" strokeWidth="1.5" />
        <line x1="15" y1="68" x2="85" y2="68" strokeWidth="1" strokeDasharray="2 2" className="text-slate-400" />
      </svg>
    );
  };

  return (
    <>
      <div className="max-w-xl bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow font-sans text-left flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F05A28] bg-orange-50 px-2.5 py-1 rounded">
              {product.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Kod: {product.baseCode}
            </span>
          </div>
          <h3 className="text-lg font-bold text-[#283538] mb-4 line-clamp-2">{product.name}</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border border-slate-100 rounded-lg p-3 bg-slate-50/50 mb-4">
            <div className="flex flex-col items-center justify-center p-3 bg-white rounded border border-dashed border-slate-200">
              <div className="text-slate-400 text-[10px] uppercase font-semibold mb-1">Kesit Çizimi (CAD 1:1)</div>
              <div 
                onClick={() => setIsLightboxOpen(true)}
                className="w-full h-20 flex items-center justify-center p-1 bg-white rounded overflow-hidden group/img relative cursor-pointer hover:bg-orange-50/20 transition-colors"
                title="Kesit Çizimini Büyüt (Lightbox)"
              >
                {product.drawingImage ? (
                  <img 
                    src={product.drawingImage} 
                    alt={`${product.name} Kesit Çizimi`} 
                    className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-200 group-hover/img:scale-105"
                  />
                ) : (
                  renderCadSvg()
                )}
                <div className="absolute inset-0 bg-black/0 group-hover/img:bg-black/5 flex items-center justify-center opacity-0 group-hover/img:opacity-100 transition-opacity">
                  <span className="bg-[#283538]/90 text-white text-[10px] font-medium px-2 py-0.5 rounded shadow">Büyüt</span>
                </div>
              </div>
              <span className="text-[11px] text-slate-700 font-medium mt-1 font-mono text-center">
                {product.sectionDimensions}
              </span>
            </div>

            <div className="text-xs space-y-2 flex flex-col justify-center">
              <div className="font-semibold text-slate-700 mb-1">Paketleme Bilgisi</div>
              <div className="flex justify-between border-b border-slate-200/80 pb-1">
                <span className="text-slate-500">Paket İçi:</span>
                <span className="font-medium text-slate-800">
                  {typeof product.boxInfo.pieces === 'number'
                    ? `${product.boxInfo.pieces} Adet`
                    : product.boxInfo.pieces}
                </span>
              </div>
              <div className="flex justify-between border-b border-slate-200/80 pb-1">
                <span className="text-slate-500">Standart Boy:</span>
                <span className="font-medium text-slate-800">{product.boxInfo.standardLength}</span>
              </div>
              <div className="flex justify-between border-b border-slate-200/80 pb-1">
                <span className="text-slate-500">Koli Ağırlığı:</span>
                <span className="font-medium text-slate-800">{product.boxInfo.weight}</span>
              </div>
              {product.boxInfo.boxDimensions && (
                <div className="flex justify-between border-b border-slate-200/80 pb-1">
                  <span className="text-slate-500">Koli Ebat:</span>
                  <span className="font-mono text-[11px] text-slate-800">{product.boxInfo.boxDimensions}</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-3 mb-6">
            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">
                Boy / Uzunluk: <span className="text-[#F05A28] font-bold">{selectedLength}</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {product.lengths.map((len) => (
                  <button
                    key={len}
                    type="button"
                    onClick={() => setSelectedLength(len)}
                    className={`text-xs px-2.5 py-1 rounded border transition-all ${
                      selectedLength === len
                        ? 'border-[#F05A28] bg-orange-50 text-[#F05A28] font-semibold'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    {len}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-600 block mb-1.5">
                Yüzey / Renk: <span className="text-[#283538] font-bold">{selectedFinish}</span>
              </label>
              <div className="flex flex-wrap gap-1.5">
                {product.finishes.map((finish) => (
                  <button
                    key={finish}
                    type="button"
                    onClick={() => setSelectedFinish(finish)}
                    className={`text-xs px-2.5 py-1 rounded border transition-all flex items-center gap-1 ${
                      selectedFinish === finish
                        ? 'border-[#283538] bg-slate-800 text-white font-medium'
                        : 'border-slate-200 hover:border-slate-300 text-slate-600'
                    }`}
                  >
                    {selectedFinish === finish && <Check className="w-3 h-3" />}
                    {finish}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 pt-3 border-t border-slate-100">
          <div className="flex flex-wrap gap-1.5">
            {profileSpec && (
              <button
                type="button"
                onClick={() => setIs3DOpen(true)}
                className="flex items-center gap-1 text-xs font-semibold text-[#F05A28] border border-[#F05A28]/40 bg-orange-50/70 hover:bg-orange-100/80 px-2.5 py-1.5 rounded transition-colors"
              >
                <Box className="w-3.5 h-3.5" /> 3D
              </button>
            )}
            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              className="flex items-center gap-1 text-xs text-slate-700 font-medium border border-slate-200 hover:bg-slate-50 px-2.5 py-1.5 rounded transition-colors cursor-pointer"
              title="Teknik Kesit Çizimini Lightbox ile Büyüt"
            >
              <Download className="w-3.5 h-3.5 text-[#F05A28]" /> Kesit Çizimi
            </button>
            <a
              href="#kaynaklar"
              className="flex items-center gap-1 text-xs text-slate-600 border border-slate-200 hover:bg-slate-50 px-2.5 py-1.5 rounded transition-colors"
            >
              <FileText className="w-3.5 h-3.5" /> Şartname
            </a>
          </div>
          <a
            href="#teklif"
            className="bg-[#F05A28] hover:bg-orange-600 text-white text-xs font-semibold px-4 py-2 rounded transition-colors shadow-sm inline-block text-center"
          >
            Teklif Al
          </a>
        </div>
      </div>

      {/* LIGHTBOX MODAL */}
      {isLightboxOpen && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-3 sm:p-6"
          onClick={() => setIsLightboxOpen(false)}
        >
          <div 
            className="relative w-full max-w-5xl bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[94vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 border-b border-slate-200 bg-slate-50/95">
              <div className="pr-4">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#F05A28] bg-orange-50 px-2.5 py-0.5 rounded border border-orange-100">
                    {product.category}
                  </span>
                  <span className="text-xs text-slate-500 font-mono">
                    Kod: {product.baseCode}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-[#283538] line-clamp-1">{product.name}</h3>
              </div>

              {/* Header Actions: Zoom & Close */}
              <div className="flex items-center gap-3">
                {product.drawingImage && (
                  <div className="flex items-center gap-1 bg-white p-1 rounded-lg border border-slate-200 shadow-xs">
                    <button
                      type="button"
                      onClick={() => setZoomLevel(prev => Math.max(prev - 0.25, 0.75))}
                      disabled={zoomLevel <= 0.75}
                      title="Küçült"
                      className="w-7 h-7 rounded flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 transition-colors"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-[11px] font-mono font-semibold text-slate-700 px-1 min-w-[42px] text-center select-none">
                      %{Math.round(zoomLevel * 100)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoomLevel(prev => Math.min(prev + 0.25, 2.5))}
                      disabled={zoomLevel >= 2.5}
                      title="Büyüt"
                      className="w-7 h-7 rounded flex items-center justify-center text-slate-600 hover:bg-slate-100 hover:text-slate-900 disabled:opacity-30 transition-colors"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    {zoomLevel !== 1 && (
                      <button
                        type="button"
                        onClick={() => setZoomLevel(1)}
                        title="Sıfırla (%100)"
                        className="w-7 h-7 rounded flex items-center justify-center text-[#F05A28] hover:bg-orange-50 transition-colors"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(false)}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg border border-slate-200 text-slate-500 hover:bg-slate-100 hover:text-slate-800 flex items-center justify-center transition-colors"
                  aria-label="Kapat"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-auto p-4 sm:p-6 flex flex-col items-center justify-center bg-slate-100/60 min-h-[380px] max-h-[74vh] relative select-none">
              {product.drawingImage ? (
                <div className="w-full h-full flex items-center justify-center overflow-auto p-2">
                  <div 
                    onClick={() => setZoomLevel(prev => prev === 1 ? 1.6 : 1)}
                    className={`transition-transform duration-200 bg-white p-6 sm:p-8 rounded-xl border border-slate-200/90 shadow-sm w-full max-w-4xl flex items-center justify-center min-h-[340px] ${
                      zoomLevel === 1 ? 'cursor-zoom-in' : 'cursor-zoom-out'
                    }`}
                    style={{ transform: `scale(${zoomLevel})` }}
                    title={zoomLevel === 1 ? "Büyütmek için tıklayın" : "Küçültmek için tıklayın"}
                  >
                    <img 
                      src={product.drawingImage} 
                      alt={`${product.name} Kesit Çizimi`} 
                      className="max-h-[60vh] max-w-full w-full h-auto object-contain select-none pointer-events-none"
                    />
                  </div>
                </div>
              ) : (
                <div className="p-8 flex flex-col items-center justify-center bg-white rounded-xl border border-slate-200 shadow-sm">
                  <div className="scale-150 my-6">
                    {renderCadSvg()}
                  </div>
                  <p className="text-xs text-slate-400 mt-4 text-center">
                    Vektörel CAD şematik kesit görünümü
                  </p>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-3.5 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-4 text-slate-600">
                <div>
                  <span className="text-slate-400">Kesit: </span>
                  <span className="font-semibold text-slate-800 font-mono">{product.sectionDimensions}</span>
                </div>
                <div>
                  <span className="text-slate-400">Standart Boy: </span>
                  <span className="font-semibold text-slate-800">{product.boxInfo.standardLength}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {product.drawingImage && (
                  <a
                    href={product.drawingImage}
                    download={`${product.baseCode}-kesit.png`}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded border border-slate-300 text-slate-700 hover:bg-slate-100 font-medium transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-[#F05A28]" /> Görseli İndir
                  </a>
                )}
                <a
                  href="#teklif"
                  onClick={() => setIsLightboxOpen(false)}
                  className="bg-[#F05A28] hover:bg-orange-600 text-white font-semibold px-4 py-1.5 rounded transition-colors shadow-sm"
                >
                  Teklif Talep Et
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {is3DOpen && profileSpec && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          onClick={() => setIs3DOpen(false)}
        >
          <div 
            className="w-full max-w-3xl rounded-2xl border border-slate-700/80 bg-[#111315] p-5 sm:p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-[#F05A28] mb-0.5">
                  {product.baseCode} • {selectedLength} • {selectedFinish}
                </div>
                <h4 className="text-base sm:text-lg font-bold text-white">{product.name}</h4>
              </div>
              <button
                type="button"
                onClick={() => setIs3DOpen(false)}
                aria-label="Kapat"
                className="rounded-lg border border-slate-700/80 p-2 text-slate-300 hover:bg-[#283538] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <ProfileViewer3D
              spec={profileSpec}
              lengthLabel={selectedLength}
              finishLabel={selectedFinish}
            />

            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
              <span className="flex items-center gap-1.5 text-slate-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F05A28]" />
                Sürükle: Döndür • Tekerlek: Yakınlaştır • Sağ tık: Kaydır
              </span>
              <span className="font-mono text-slate-300 bg-slate-900/60 px-2.5 py-1 rounded border border-slate-800">
                {product.sectionDimensions}
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
