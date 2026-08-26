import React, { useState, useRef, useEffect } from 'react';
import { useStore } from '../../context/StoreContext';
import { PRODUCTS } from '../../data/products';
import { Product, ProductColorOption } from '../../types';
import { X, Camera, Upload, Users, Sparkles, Sliders, RotateCw, ShoppingBag, Check, RefreshCw, ZoomIn, ZoomOut, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const PRESET_MODELS = [
  {
    id: 'oval-model',
    name: 'Elena (Oval Face)',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=85',
    eyeY: 42,
    eyeX: 50,
    initialScale: 1.0
  },
  {
    id: 'square-model',
    name: 'Marcus (Square Face)',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=85',
    eyeY: 41,
    eyeX: 50,
    initialScale: 1.05
  },
  {
    id: 'round-model',
    name: 'Chloe (Round Face)',
    image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=85',
    eyeY: 40,
    eyeX: 50,
    initialScale: 0.95
  },
  {
    id: 'oblong-model',
    name: 'Julian (Oblong Face)',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=800&q=85',
    eyeY: 43,
    eyeX: 50,
    initialScale: 1.02
  },
  {
    id: 'heart-model',
    name: 'Aria (Heart Face)',
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=85',
    eyeY: 39,
    eyeX: 50,
    initialScale: 0.96
  }
];

export const VirtualTryOnModal: React.FC = () => {
  const {
    isTryOnOpen,
    setIsTryOnOpen,
    tryOnProduct,
    addToCart
  } = useStore();

  const [activeProduct, setActiveProduct] = useState<Product>(tryOnProduct || PRODUCTS[0]);
  const [activeColor, setActiveColor] = useState<ProductColorOption>(
    (tryOnProduct || PRODUCTS[0]).colors[0]
  );

  const [mode, setMode] = useState<'models' | 'camera' | 'upload'>('models');
  const [selectedModel, setSelectedModel] = useState(PRESET_MODELS[0]);
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  // Calibration Controls
  const [frameScale, setFrameScale] = useState(1.0);
  const [framePosY, setFramePosY] = useState(42); // percentage
  const [framePosX, setFramePosX] = useState(50); // percentage
  const [frameRotation, setFrameRotation] = useState(0); // degrees

  // Camera stream state
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);

  // Sync active product when tryOnProduct prop changes
  useEffect(() => {
    if (tryOnProduct) {
      setActiveProduct(tryOnProduct);
      setActiveColor(tryOnProduct.colors[0]);
    }
  }, [tryOnProduct]);

  // Handle Camera Activation
  useEffect(() => {
    let stream: MediaStream | null = null;

    if (isTryOnOpen && mode === 'camera') {
      setCameraError(null);
      navigator.mediaDevices
        ?.getUserMedia({ video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } } })
        .then((s) => {
          stream = s;
          if (videoRef.current) {
            videoRef.current.srcObject = s;
            videoRef.current.play();
            setIsCameraActive(true);
          }
        })
        .catch((err) => {
          console.warn('Camera access denied or unavailable', err);
          setCameraError('Camera access unavailable. Switching to Studio Model preview mode.');
          setMode('models');
        });
    } else {
      setIsCameraActive(false);
    }

    return () => {
      if (stream) {
        stream.getTracks().forEach((track) => track.stop());
      }
    };
  }, [isTryOnOpen, mode]);

  if (!isTryOnOpen) return null;

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedImage(event.target?.result as string);
        setMode('upload');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddToCart = () => {
    const defaultLens =
      activeProduct.category === 'sunglasses'
        ? 'polarized-sun'
        : activeProduct.category === 'blue-light'
        ? 'blue-light'
        : 'clear';
    addToCart(
      activeProduct,
      activeColor,
      activeProduct.sizes[0] || 'Medium',
      defaultLens,
      0,
      ['anti-reflective', 'uv400']
    );
    setIsTryOnOpen(false);
  };

  const resetAdjustments = () => {
    setFrameScale(1.0);
    setFramePosY(mode === 'models' ? selectedModel.eyeY : 42);
    setFramePosX(50);
    setFrameRotation(0);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 lg:p-6">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsTryOnOpen(false)}
          className="fixed inset-0 bg-black/75 backdrop-blur-md"
        />

        {/* Modal Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.25 }}
          className="relative w-full max-w-5xl h-[92vh] max-h-[820px] bg-[#0E0D0C] text-[#FDFBF7] shadow-2xl border border-white/15 overflow-hidden flex flex-col md:flex-row z-10 rounded-xs"
        >
          {/* Close button */}
          <button
            onClick={() => setIsTryOnOpen(false)}
            aria-label="Close Try-On experience"
            className="absolute top-4 right-4 z-30 p-2.5 bg-black/60 hover:bg-black/90 text-white rounded-full transition-colors border border-white/20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left / Main Stage: The Face Canvas (65%) */}
          <div className="relative flex-1 bg-[#141414] overflow-hidden flex items-center justify-center border-b md:border-b-0 md:border-r border-white/10">
            {/* View Modes Header Pill */}
            <div className="absolute top-4 left-4 z-20 flex items-center bg-black/70 backdrop-blur-md p-1 rounded-full border border-white/15">
              <button
                onClick={() => setMode('models')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider flex items-center gap-1.5 transition-all ${
                  mode === 'models' ? 'bg-[#C5A880] text-[#0E0D0C]' : 'text-white/70 hover:text-white'
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Studio Models</span>
              </button>

              <button
                onClick={() => setMode('camera')}
                className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider flex items-center gap-1.5 transition-all ${
                  mode === 'camera' ? 'bg-[#C5A880] text-[#0E0D0C]' : 'text-white/70 hover:text-white'
                }`}
              >
                <Camera className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Live Camera</span>
              </button>

              <label
                className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wider flex items-center gap-1.5 cursor-pointer transition-all ${
                  mode === 'upload' ? 'bg-[#C5A880] text-[#0E0D0C]' : 'text-white/70 hover:text-white'
                }`}
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Upload Photo</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
            </div>

            {/* Model Selector Strip (if in Models mode) */}
            {mode === 'models' && (
              <div className="absolute bottom-4 inset-x-4 z-20 flex items-center justify-center gap-2 overflow-x-auto py-2">
                {PRESET_MODELS.map((m) => (
                  <button
                    key={m.id}
                    onClick={() => {
                      setSelectedModel(m);
                      setFramePosY(m.eyeY);
                    }}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md text-xs transition-all border ${
                      selectedModel.id === m.id
                        ? 'bg-[#C5A880] text-[#0E0D0C] border-[#C5A880] font-semibold'
                        : 'bg-black/60 text-white/80 border-white/10 hover:bg-black/80'
                    }`}
                  >
                    <img src={m.image} alt={m.name} className="w-5 h-5 rounded-full object-cover" />
                    <span>{m.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Stage Media Display */}
            <div className="relative w-full h-full flex items-center justify-center select-none overflow-hidden">
              {/* 1. Models Mode Image */}
              {mode === 'models' && (
                <img
                  src={selectedModel.image}
                  alt={selectedModel.name}
                  className="w-full h-full object-cover object-center"
                />
              )}

              {/* 2. Uploaded Photo Mode */}
              {mode === 'upload' && uploadedImage && (
                <img
                  src={uploadedImage}
                  alt="User portrait"
                  className="w-full h-full object-contain object-center"
                />
              )}

              {/* 3. Live Webcam Mode */}
              {mode === 'camera' && (
                <video
                  ref={videoRef}
                  autoPlay
                  playsInline
                  muted
                  className="w-full h-full object-cover object-center scale-x-[-1]"
                />
              )}

              {/* Virtual Eyewear Frame Overlay on Top of Face */}
              <div
                className="absolute pointer-events-none transition-transform duration-75 ease-out"
                style={{
                  top: `${framePosY}%`,
                  left: `${framePosX}%`,
                  transform: `translate(-50%, -50%) scale(${frameScale}) rotate(${frameRotation}deg)`,
                  width: '320px',
                  maxWidth: '75%'
                }}
              >
                {/* SVG/PNG realistic optical frame overlay */}
                <div className="relative filter drop-shadow-[0_8px_16px_rgba(0,0,0,0.6)]">
                  <img
                    src={activeColor.images.front}
                    alt={activeProduct.name}
                    className="w-full object-contain"
                  />
                </div>
              </div>

              {/* Alignment crosshair guide hint */}
              <div className="absolute top-2 right-4 text-[10px] uppercase tracking-wider text-white/50 bg-black/40 px-2.5 py-1 rounded-full pointer-events-none">
                Interactive Optical Overlay
              </div>
            </div>
          </div>

          {/* Right: Controls & Eyewear Switcher HUD (35%) */}
          <div className="w-full md:w-96 bg-[#0E0D0C] p-6 flex flex-col justify-between overflow-y-auto space-y-6">
            <div className="space-y-6">
              {/* Header */}
              <div>
                <div className="flex items-center gap-2 text-[#C5A880] text-xs uppercase tracking-ultra font-semibold">
                  <Sparkles className="w-4 h-4" />
                  <span>Virtual Atelier</span>
                </div>
                <h2 className="font-serif text-2xl font-semibold text-[#FDFBF7] mt-1">
                  {activeProduct.name}
                </h2>
                <p className="text-xs text-[#8E8474] font-sans">
                  {activeProduct.subtitle} • ${activeProduct.price}
                </p>
              </div>

              {/* Eyewear Frame Selector Dropdown */}
              <div className="space-y-2">
                <label className="text-[11px] uppercase tracking-luxury text-[#8E8474] font-semibold">
                  Switch Frame Model
                </label>
                <div className="relative">
                  <select
                    value={activeProduct.id}
                    onChange={(e) => {
                      const found = PRODUCTS.find((p) => p.id === e.target.value);
                      if (found) {
                        setActiveProduct(found);
                        setActiveColor(found.colors[0]);
                      }
                    }}
                    className="w-full bg-white/5 border border-white/15 px-3.5 py-2.5 text-xs text-[#FDFBF7] uppercase tracking-wider font-medium focus:outline-none focus:border-[#C5A880] cursor-pointer"
                  >
                    {PRODUCTS.map((p) => (
                      <option key={p.id} value={p.id} className="bg-[#1C1B19] text-white">
                        {p.name} — {p.category.toUpperCase()} (${p.price})
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Color Swatches */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[11px] uppercase tracking-luxury text-[#8E8474] font-semibold">
                    Frame Color
                  </span>
                  <span className="text-[#C5A880] text-[11px]">{activeColor.name}</span>
                </div>
                <div className="flex items-center gap-2">
                  {activeProduct.colors.map((col) => (
                    <button
                      key={col.code}
                      onClick={() => setActiveColor(col)}
                      className={`flex items-center gap-2 px-3 py-1.5 border text-xs transition-all ${
                        activeColor.code === col.code
                          ? 'border-[#C5A880] bg-white/10 text-white font-medium'
                          : 'border-white/10 text-white/60 hover:border-white/30'
                      }`}
                    >
                      <span
                        className="w-3 h-3 rounded-full border border-white/20"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span>{col.name.split(' ')[0]}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Fine-Tuning Calibration Sliders */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] uppercase tracking-luxury text-[#8E8474] font-semibold flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5" />
                    <span>Fit Adjustments</span>
                  </span>
                  <button
                    onClick={resetAdjustments}
                    className="text-[10px] uppercase tracking-wider text-[#C5A880] hover:underline flex items-center gap-1"
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Reset</span>
                  </button>
                </div>

                {/* Scale / Frame Size */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-white/70">
                    <span>Frame Scale</span>
                    <span>{Math.round(frameScale * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0.75"
                    max="1.35"
                    step="0.02"
                    value={frameScale}
                    onChange={(e) => setFrameScale(parseFloat(e.target.value))}
                    className="w-full accent-[#C5A880] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Vertical Bridge Position */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-white/70">
                    <span>Bridge Height (Y)</span>
                    <span>{framePosY}%</span>
                  </div>
                  <input
                    type="range"
                    min="25"
                    max="65"
                    step="1"
                    value={framePosY}
                    onChange={(e) => setFramePosY(parseInt(e.target.value))}
                    className="w-full accent-[#C5A880] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>

                {/* Tilt Rotation */}
                <div className="space-y-1">
                  <div className="flex justify-between text-[11px] text-white/70">
                    <span>Temple Tilt</span>
                    <span>{frameRotation}°</span>
                  </div>
                  <input
                    type="range"
                    min="-15"
                    max="15"
                    step="1"
                    value={frameRotation}
                    onChange={(e) => setFrameRotation(parseInt(e.target.value))}
                    className="w-full accent-[#C5A880] h-1.5 bg-white/10 rounded-lg cursor-pointer"
                  />
                </div>
              </div>

              {/* Try-On Disclaimer Notice */}
              <div className="p-3 bg-white/5 border border-white/10 text-[10px] text-[#8E8474] flex items-start gap-2 leading-relaxed">
                <AlertCircle className="w-3.5 h-3.5 text-[#C5A880] shrink-0 mt-0.5" />
                <span>
                  Simulated digital fit preview for style guidance only. Not intended as medical fitting or ophthalmological measurements.
                </span>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="space-y-3 pt-4 border-t border-white/10">
              <button
                id="tryon-add-to-cart-btn"
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-[#C5A880] text-[#0E0D0C] text-xs font-sans tracking-luxury uppercase font-semibold hover:bg-[#E8DCB8] transition-colors flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add {activeProduct.name} to Cart (${activeProduct.price})</span>
              </button>

              <button
                onClick={() => setIsTryOnOpen(false)}
                className="w-full text-center text-xs text-white/50 hover:text-white tracking-wider uppercase py-1"
              >
                Continue Browsing Catalog
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
