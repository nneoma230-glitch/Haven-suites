export function CourtyardStudyPlate({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#34483B] p-6 text-[#F7F3ED] ${className}`}
    >
      <svg
        viewBox="0 0 400 300"
        fill="none"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full opacity-35"
      >
        <rect x="24" y="24" width="352" height="252" stroke="#E8DCCB" strokeWidth="1" />
        <line x1="200" y1="24" x2="200" y2="276" stroke="#E8DCCB" strokeWidth="0.75" strokeDasharray="4 4" />
        <line x1="24" y1="150" x2="376" y2="150" stroke="#E8DCCB" strokeWidth="0.75" strokeDasharray="4 4" />
        <circle cx="200" cy="150" r="64" stroke="#E8DCCB" strokeWidth="1" />
        <circle cx="200" cy="150" r="96" stroke="#E8DCCB" strokeWidth="0.6" />
        <path
          d="M152 195C168 154 202 122 248 112C236 154 202 186 152 195Z"
          stroke="#F7F3ED"
          strokeWidth="1.2"
          fill="#E8DCCB"
          fillOpacity="0.14"
        />
        <path
          d="M164 114C198 124 224 152 232 192"
          stroke="#E8DCCB"
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] tracking-[0.16em] text-[#E8DCCB] uppercase">
        <span>Architectural Study · 07</span>
        <span>Port Harcourt</span>
      </div>

      <div className="relative z-10 mt-auto">
        <p className="font-serif text-xl font-medium text-[#FFFFFF]">
          Outdoor Sanctuary & Foliage
        </p>
        <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#E8DCCB]">
          Shaded landscaped greenery and serene courtyard transitions designed for fresh air and quiet evening rest.
        </p>
      </div>
    </div>
  );
}

export function MaterialityStudyPlate({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-[#E8DCCB] p-6 text-[#292724] ${className}`}
    >
      {/* Tactile Swatch Composition */}
      <div aria-hidden="true" className="grid grid-cols-4 gap-2.5">
        <div className="aspect-square border border-[#806B56]/25 bg-[#F7F3ED]" title="Honed Travertine" />
        <div className="aspect-square border border-[#806B56]/25 bg-[#D4C3AE]" title="Natural Linen" />
        <div className="aspect-square border border-[#806B56]/25 bg-[#806B56]" title="Warm Walnut" />
        <div className="aspect-square border border-[#806B56]/25 bg-[#34483B]" title="Botanical Slate" />
      </div>

      <div className="mt-6 border-t border-[#806B56]/25 pt-4">
        <p className="text-[11px] font-medium tracking-[0.16em] text-[#806B56] uppercase">
          Material Palette · 08
        </p>
        <p className="mt-1.5 font-serif text-xl font-medium text-[#292724]">
          Natural Stone, Walnut & Linen
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-[#292724]/80">
          Every suite layers tactile Nigerian textiles, honed limestone surfaces, brushed bronze hardware, and warm diffused illumination.
        </p>
      </div>
    </div>
  );
}
