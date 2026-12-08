import { lazy, Suspense, useState } from 'react';
import { RubySilkBackground } from './components/RubySilkBackground';
import { StardustCanvas } from './components/StardustCanvas';
import { SilverTouchRipple } from './components/SilverTouchRipple';
import { HeroSection } from './components/HeroSection';
import { RsvpSection } from './components/RsvpSection';
import { LocationSection } from './components/LocationSection';
import { DressCodeSection } from './components/DressCodeSection';
import { GiftsAndSizesSection } from './components/GiftsAndSizesSection';
import { PhotoGallerySection } from './components/PhotoGallerySection';
import { FooterSection } from './components/FooterSection';

const RsvpModal = lazy(() => import('./components/RsvpModal'));
const PhotoLightboxModal = lazy(() => import('./components/PhotoLightboxModal'));

export default function App() {
  const [isRsvpOpen, setIsRsvpOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <div className="relative min-h-dvh w-full overflow-x-hidden">
      {/* Atmosfera de fundo Ruby Silk + Stardust Canvas + Toque Prateado */}
      <RubySilkBackground />
      <StardustCanvas />
      <SilverTouchRipple />

      {/* Coluna editorial mobile-first (9:16 no celular, flutuando no desktop) */}
      <main className="relative z-10 mx-auto w-full max-w-[480px] px-4 pb-8 sm:max-w-[540px] sm:px-6">
        <HeroSection />
        <RsvpSection onOpenRsvp={() => setIsRsvpOpen(true)} />
        <LocationSection />
        <DressCodeSection />
        <GiftsAndSizesSection />
        <PhotoGallerySection onSelectPhoto={(index) => setLightboxIndex(index)} />
        <FooterSection />
      </main>

      {/* Modais carregados sob demanda (React.lazy) */}
      <Suspense fallback={null}>
        {isRsvpOpen && (
          <RsvpModal isOpen={isRsvpOpen} onClose={() => setIsRsvpOpen(false)} />
        )}
        {lightboxIndex !== null && (
          <PhotoLightboxModal
            selectedIndex={lightboxIndex}
            onClose={() => setLightboxIndex(null)}
            onChangeIndex={(nextIndex) => setLightboxIndex(nextIndex)}
          />
        )}
      </Suspense>
    </div>
  );
}
