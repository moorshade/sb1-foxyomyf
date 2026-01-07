import { useState } from 'react';
import Envelope from './components/Envelope';
import TeddyBear from './components/TeddyBear';
import Confetti from './components/Confetti';
import Letter from './components/Letter';
import AmbientParticles from './components/AmbientParticles';

function App() {
  const [isEnvelopeOpened, setIsEnvelopeOpened] = useState(false);
  const [showLetter, setShowLetter] = useState(false);

  const handleEnvelopeOpen = () => {
    setIsEnvelopeOpened(true);
    setTimeout(() => setShowLetter(true), 800);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-stone-200 via-stone-100 to-stone-200 overflow-hidden relative">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, rgba(200, 180, 160, 0.1) 0%, transparent 50%),
                           radial-gradient(circle at 80% 80%, rgba(180, 160, 140, 0.1) 0%, transparent 50%)`,
        }}
      />

      <AmbientParticles />

      <div
        className={`absolute inset-0 transition-all duration-1000 ${
          isEnvelopeOpened ? 'bg-amber-50/20' : 'bg-transparent'
        }`}
        style={{
          boxShadow: isEnvelopeOpened
            ? 'inset 0 0 100px rgba(255, 248, 230, 0.3)'
            : 'none',
        }}
      />

      <TeddyBear />

      <Envelope onOpen={handleEnvelopeOpen} isOpened={isEnvelopeOpened} />

      <Confetti isActive={isEnvelopeOpened} intensity="gentle" />

      <Letter isVisible={showLetter} />

      <div className="fixed bottom-6 right-6 text-stone-400 text-sm font-light tracking-wider">
        {new Date().toLocaleDateString('tr-TR', {
          day: 'numeric',
          month: 'long',
          year: 'numeric',
        })}
      </div>
    </div>
  );
}

export default App;
