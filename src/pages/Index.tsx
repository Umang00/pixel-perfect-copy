import { useState, useEffect, useCallback, useRef } from "react";
import Slide1 from "@/components/slides/Slide1";
import Slide2 from "@/components/slides/Slide2";
import Slide3 from "@/components/slides/Slide3";
import Slide4 from "@/components/slides/Slide4";
import Slide5 from "@/components/slides/Slide5";
import Slide6 from "@/components/slides/Slide6";
import Slide7 from "@/components/slides/Slide7";
import Slide8 from "@/components/slides/Slide8";
import Slide9 from "@/components/slides/Slide9";
import { Maximize2 } from "lucide-react";

const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9];

const Index = () => {
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const next = useCallback(() => setCurrent((c) => Math.min(c + 1, slides.length - 1)), []);
  const prev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") { e.preventDefault(); next(); }
      if (e.key === "ArrowLeft") { e.preventDefault(); prev(); }
      if (e.key === "Escape") document.exitFullscreen?.();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev]);

  useEffect(() => {
    const updateScale = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      setScale(Math.min(w / 1920, h / 1080));
    };
    updateScale();
    window.addEventListener("resize", updateScale);
    return () => window.removeEventListener("resize", updateScale);
  }, []);

  const goFullscreen = () => {
    document.documentElement.requestFullscreen?.();
  };

  const CurrentSlide = slides[current];

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen bg-black overflow-hidden relative flex items-center justify-center cursor-pointer select-none"
      onClick={(e) => {
        const x = e.clientX / window.innerWidth;
        if (x > 0.5) next(); else prev();
      }}
    >
      <div
        style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
        className="w-[1920px] h-[1080px] flex-shrink-0"
      >
        <CurrentSlide />
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-50">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={(e) => { e.stopPropagation(); setCurrent(i); }}
            className={`w-2.5 h-2.5 rounded-full transition-all ${
              i === current ? "bg-white w-8" : "bg-white/30 hover:bg-white/50"
            }`}
          />
        ))}
      </div>

      {/* Slide counter */}
      <div className="absolute top-6 right-6 z-50 flex items-center gap-4">
        <span className="text-white/40 text-sm font-mono">
          {current + 1} / {slides.length}
        </span>
        <button
          onClick={(e) => { e.stopPropagation(); goFullscreen(); }}
          className="text-white/40 hover:text-white transition-colors"
        >
          <Maximize2 size={18} />
        </button>
      </div>
    </div>
  );
};

export default Index;
