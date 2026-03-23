import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";

const Slide1 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/85 via-black/60 to-transparent">
    <div className="flex flex-col justify-between h-full p-24">
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-white/80 blur-3xl rounded-full scale-125" />
        <img src={logoSvg} alt="Flexionics" className="relative w-[600px]" />
      </div>
      <div className="max-w-[900px]">
        <p className="text-accent uppercase tracking-[0.3em] text-2xl font-bold mb-6 text-shadow-sm">ECOSUMMIT 2026</p>
        <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8 text-shadow-hero">
           Transforming <span className="text-primary">Compute Infrastructure</span><br />
           Into High Value <span className="text-primary">Grid Flexibility</span>
        </h1>
      </div>
    </div>
  </SlideLayout>
);

export default Slide1;
