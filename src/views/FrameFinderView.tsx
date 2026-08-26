import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/products';
import { ProductCard } from '../components/product/ProductCard';
import { Sparkles, ArrowRight, ArrowLeft, RefreshCw, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export const FrameFinderView: React.FC = () => {
  const { openTryOn, navigateTo } = useStore();

  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    faceShape: 'oval',
    aesthetic: 'minimalist',
    useCase: 'daily-optical',
    material: 'acetate'
  });
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelect = (key: string, val: string) => {
    setAnswers((prev) => ({ ...prev, [key]: val }));
    if (currentStep < 4) {
      setCurrentStep((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  // Recommendation logic
  const recommendedProducts = PRODUCTS.filter((p) => {
    // Match based on answers
    if (answers.useCase === 'sun-travel' && p.category !== 'sunglasses') return false;
    if (answers.useCase === 'computer-screen' && p.category !== 'blue-light' && p.category !== 'optical') return false;
    if (answers.material === 'titanium' && !p.material.toLowerCase().includes('titanium')) return false;
    if (answers.material === 'acetate' && !p.material.toLowerCase().includes('acetate')) return false;

    // Face shape matching
    if (answers.faceShape === 'round' && (p.frameShape === 'round' || p.frameShape === 'oval')) return false;
    if (answers.faceShape === 'square' && (p.frameShape === 'square' || p.frameShape === 'rectangle')) return false;

    return true;
  }).slice(0, 4);

  // Fallback if filter is too tight
  const finalRecommendations = recommendedProducts.length >= 2 ? recommendedProducts : PRODUCTS.slice(0, 4);

  const resetQuiz = () => {
    setCurrentStep(1);
    setIsCompleted(false);
  };

  return (
    <div className="bg-[#FDFBF7] text-[#0E0D0C] min-h-screen py-12 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {!isCompleted ? (
          <div className="bg-[#F3EFE6] border border-[#E8E2D5] p-6 sm:p-12 shadow-sm rounded-xs">
            {/* Header & Progress Indicator */}
            <div className="mb-10 text-center space-y-3">
              <div className="inline-flex items-center gap-1.5 text-xs font-sans tracking-ultra uppercase text-[#C5A880] font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Facial Harmony Engine</span>
              </div>
              <h1 className="font-serif text-3xl sm:text-4xl font-medium">Interactive Frame Finder</h1>
              <p className="text-xs sm:text-sm text-[#5C5449] max-w-md mx-auto">
                Answer 4 quick questions to discover your ideal frame geometry, material weight, and proportions.
              </p>

              {/* Progress Stepper */}
              <div className="flex items-center justify-center gap-2 pt-4">
                {[1, 2, 3, 4].map((step) => (
                  <div
                    key={step}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      currentStep === step
                        ? 'w-10 bg-[#0E0D0C]'
                        : currentStep > step
                        ? 'w-6 bg-[#C5A880]'
                        : 'w-6 bg-[#D9D2C7]'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Quiz Steps */}
            <AnimatePresence mode="wait">
              {/* STEP 1: Face Shape */}
              {currentStep === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-xl sm:text-2xl text-center font-semibold">
                    1. What best describes your facial geometry?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'oval', title: 'Oval Face', desc: 'Balanced proportions, slightly rounded jaw and gentle chin.' },
                      { id: 'round', title: 'Round Face', desc: 'Soft curves, equal width and length, fuller cheeks.' },
                      { id: 'square', title: 'Square Face', desc: 'Strong chiseled jawline, broad forehead, defined angles.' },
                      { id: 'heart', title: 'Heart Face', desc: 'Wider brow and high cheekbones tapering to a pointed chin.' },
                      { id: 'oblong', title: 'Oblong / Diamond', desc: 'Distinct facial length with prominent high cheekbones.' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect('faceShape', opt.id)}
                        className={`p-5 text-left border transition-all ${
                          answers.faceShape === opt.id
                            ? 'border-[#0E0D0C] bg-[#FDFBF7] shadow-xs'
                            : 'border-[#E8E2D5] bg-[#FDFBF7]/60 hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <h3 className="font-serif text-base font-semibold text-[#0E0D0C]">{opt.title}</h3>
                        <p className="text-xs text-[#5C5449] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Everyday Aesthetic */}
              {currentStep === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-xl sm:text-2xl text-center font-semibold">
                    2. What is your preferred personal aesthetic?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'minimalist', title: 'Minimal & Architectural', desc: 'Clean lines, understated luxury, whisper-quiet detailing.' },
                      { id: 'bold', title: 'Bold Statement', desc: 'Thick chiseled acetates, commanding presence, high fashion.' },
                      { id: 'classic', title: 'Timeless & Heritage', desc: 'Classic pantos, subtle tortoises, enduring intellectual charm.' },
                      { id: 'modern', title: 'Modern Avant-Garde', desc: 'Squared double bridges, geometric bevels, sharp contrasts.' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect('aesthetic', opt.id)}
                        className={`p-5 text-left border transition-all ${
                          answers.aesthetic === opt.id
                            ? 'border-[#0E0D0C] bg-[#FDFBF7] shadow-xs'
                            : 'border-[#E8E2D5] bg-[#FDFBF7]/60 hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <h3 className="font-serif text-base font-semibold text-[#0E0D0C]">{opt.title}</h3>
                        <p className="text-xs text-[#5C5449] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Primary Use Case */}
              {currentStep === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-xl sm:text-2xl text-center font-semibold">
                    3. How will you primarily wear your eyewear?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'daily-optical', title: 'Daily Optical Prescription', desc: 'All-day comfort for reading, meetings, and daily life.' },
                      { id: 'computer-screen', title: 'Digital Screen & Studio Work', desc: 'Optimized with blue light filters for long screen hours.' },
                      { id: 'sun-travel', title: 'Sun & Travel Statements', desc: 'High-contrast polarized sun optics with 100% UV400 shield.' },
                      { id: 'fashion-accent', title: 'Wardrobe & Style Accent', desc: 'Rotating frames as styling pieces to complete an outfit.' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect('useCase', opt.id)}
                        className={`p-5 text-left border transition-all ${
                          answers.useCase === opt.id
                            ? 'border-[#0E0D0C] bg-[#FDFBF7] shadow-xs'
                            : 'border-[#E8E2D5] bg-[#FDFBF7]/60 hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <h3 className="font-serif text-base font-semibold text-[#0E0D0C]">{opt.title}</h3>
                        <p className="text-xs text-[#5C5449] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* STEP 4: Material & Weight */}
              {currentStep === 4 && (
                <motion.div
                  key="step4"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-6"
                >
                  <h2 className="font-serif text-xl sm:text-2xl text-center font-semibold">
                    4. Which material feel do you gravitate toward?
                  </h2>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { id: 'acetate', title: 'Hand-Finished Italian Acetate', desc: 'Rich depth, substantial organic warmth, deep lustrous polish.' },
                      { id: 'titanium', title: 'Featherlight Beta-Titanium', desc: 'Barely-there Japanese titanium, ultra flexible and minimalist.' },
                      { id: 'combo', title: 'Combination / Hybrid', desc: 'Titanium bridge and core with refined acetate rims.' },
                      { id: 'no-preference', title: 'No Preference', desc: 'Show me the best matched aesthetic silhouettes.' }
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => handleSelect('material', opt.id)}
                        className={`p-5 text-left border transition-all ${
                          answers.material === opt.id
                            ? 'border-[#0E0D0C] bg-[#FDFBF7] shadow-xs'
                            : 'border-[#E8E2D5] bg-[#FDFBF7]/60 hover:bg-[#FDFBF7]'
                        }`}
                      >
                        <h3 className="font-serif text-base font-semibold text-[#0E0D0C]">{opt.title}</h3>
                        <p className="text-xs text-[#5C5449] mt-1">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Back button if past step 1 */}
            {currentStep > 1 && (
              <div className="mt-8 pt-4 border-t border-[#E8E2D5] flex justify-between items-center text-xs">
                <button
                  onClick={() => setCurrentStep((prev) => prev - 1)}
                  className="flex items-center gap-1 text-[#5C5449] hover:text-[#0E0D0C]"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Previous Question</span>
                </button>
                <span className="text-[#8E8474]">Step {currentStep} of 4</span>
              </div>
            )}
          </div>
        ) : (
          /* RESULT SCREEN */
          <div className="space-y-12">
            <div className="bg-[#0E0D0C] text-[#FDFBF7] p-8 sm:p-12 text-center rounded-xs space-y-4">
              <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-ultra text-[#C5A880]">
                <CheckCircle2 className="w-4 h-4" />
                <span>Facial Match Complete</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-5xl font-medium">
                Your Curated Frame Edit
              </h2>
              <p className="text-xs sm:text-sm text-white/80 max-w-lg mx-auto">
                Based on your <strong className="capitalize">{answers.faceShape} face shape</strong> and <strong className="capitalize">{answers.aesthetic} style</strong>, these silhouettes achieve balanced facial proportion.
              </p>

              <div className="flex justify-center gap-4 pt-2">
                <button
                  onClick={() => openTryOn(finalRecommendations[0])}
                  className="px-6 py-3.5 bg-[#C5A880] text-[#0E0D0C] text-xs uppercase tracking-luxury font-semibold hover:bg-[#E8DCB8] transition-colors flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Virtual Try-On Your Matches</span>
                </button>

                <button
                  onClick={resetQuiz}
                  className="px-6 py-3.5 border border-white/20 text-white text-xs uppercase tracking-luxury font-medium hover:bg-white/10 transition-colors flex items-center gap-1.5"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Retake Quiz</span>
                </button>
              </div>
            </div>

            {/* Recommended Products Grid */}
            <div className="space-y-6">
              <h3 className="font-serif text-2xl font-semibold">Recommended Silhouettes</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {finalRecommendations.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
