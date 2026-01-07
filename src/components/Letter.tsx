interface LetterProps {
  isVisible: boolean;
}

export default function Letter({ isVisible }: LetterProps) {
  if (!isVisible) return null;

  return (
    <div
      className={`fixed inset-0 flex items-center justify-center z-40 px-6
        transition-all duration-1000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}
    >
      <div
        className="bg-gradient-to-br from-stone-50/95 to-stone-100/95 backdrop-blur-sm
          rounded-lg shadow-2xl max-w-2xl w-full p-12 border border-stone-200/50
          animate-fade-in-up"
        style={{
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15), 0 0 100px rgba(200, 180, 150, 0.1)',
        }}
      >
        <div className="space-y-6">
          <div className="w-16 h-1 bg-gradient-to-r from-stone-300 to-stone-400 mx-auto rounded-full mb-8" />

          <p className="text-stone-700 leading-relaxed text-lg font-light tracking-wide text-center">
            Bugün, ışığın acele etmediği bir durak. Zaman, yüksek sesle konuşmadan geçip
            gidenleri yokluyor geride kalan sessizlikte senin izini tanıyor. Ne kutlama var
            ne beklenti yalnızca durup bakmak için verilen kısa bir izin. Burada olman,
            söylenmeyenlerin ağırlığıyla birlikte, dünyanın dengesine fark edilmeden eklenen
            sakin bir gölge gibi.
          </p>

          <div className="w-16 h-1 bg-gradient-to-r from-stone-400 to-stone-300 mx-auto rounded-full mt-8" />
        </div>
      </div>
    </div>
  );
}
