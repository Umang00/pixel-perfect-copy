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
  const params = new URLSearchParams(window.location.search);
  const isExportMode = params.get("export") === "1";
  const requestedSlide = Number(params.get("slide") ?? "1");
  const exportSlideIndex = Math.min(
    slides.length - 1,
    Math.max(0, Number.isFinite(requestedSlide) ? requestedSlide - 1 : 0),
  );

  const [current, setCurrent] = useState(isExportMode ? exportSlideIndex : 0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  const next = useCallback(() => setCurrent((c) => Math.min(c + 1, slides.length - 1)), []);
  const prev = useCallback(() => setCurrent((c) => Math.max(c - 1, 0)), []);

  useEffect(() => {
    if (isExportMode) {
      setCurrent(exportSlideIndex);
    }
  }, [isExportMode, exportSlideIndex]);

  useEffect(() => {
    if (isExportMode) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        next();
      }
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        prev();
      }
      if (e.key === "Escape") document.exitFullscreen?.();
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [next, prev, isExportMode]);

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

  const CurrentSlide = slides[current];

  if (isExportMode && params.get("all") === "1") {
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
      className={`w-screen h-screen overflow-hidden relative flex items-center justify-center select-none bg-black ${
        isExportMode ? "cursor-default" : "cursor-pointer"
      }`}
      onClick={isExportMode
        ? undefined
        : (e) => {
            const x = e.clientX / window.innerWidth;
            if (x > 0.5) next();
            else prev();
          }}
    >
      <div
        style={{ transform: `scale(${scale})`, transformOrigin: "center center" }}
        className="w-[1920px] h-[1080px] flex-shrink-0">
        
        <CurrentSlide />
      </div>
    </div>
  );

};

export default Index;
