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


const slides = [Slide1, Slide2, Slide3, Slide4, Slide5, Slide6, Slide7, Slide8, Slide9];

const Index = () => {
  const isPdfExport = new URLSearchParams(window.location.search).get("export") === "pdf";
  const [current, setCurrent] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const scaledWidth = 1920 * scale;
  const scaledHeight = 1080 * scale;

  const next = useCallback(() => setCurrent((c) => Math.min(c + 1, slides.length - 1)), []);
  const prev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {e.preventDefault();next();}
      if (e.key === "ArrowLeft") {e.preventDefault();prev();}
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

  if (isPdfExport) {
    return (
      <div className="pdf-export bg-black">
        {slides.map((SlideComponent, index) => (
          <section key={index} className="pdf-slide-page">
            <div className="pdf-slide-viewport">
              <div className="pdf-slide-frame">
                <SlideComponent />
              </div>
            </div>
          </section>
        ))}
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className="w-screen h-screen overflow-hidden relative flex items-center justify-center cursor-pointer select-none bg-black"
      onClick={(e) => {
        const x = e.clientX / window.innerWidth;
        if (x > 0.5) next();else prev();
      }}>
      
      <div
        style={{ width: `${scaledWidth}px`, height: `${scaledHeight}px` }}
        className="relative flex-shrink-0">
        <div
          style={{
            width: "1920px",
            height: "1080px",
            transform: `scale(${scale})`,
            transformOrigin: "top left",
          }}
        >
          <CurrentSlide />
        </div>
      </div>

      {/* Navigation dots — hidden but functional */}
      {/* Slide counter — hidden but keyboard/click nav still works */}
    </div>);

};

export default Index;
