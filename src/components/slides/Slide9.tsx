import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";
import qrSvg from "@/assets/qr-flexionics-simple-black.svg";

const Slide9 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/85 via-black/60 to-transparent">
    <div className="flex flex-col justify-between h-full p-24">
      <div className="relative inline-block">
        <div className="absolute inset-0 bg-white/80 blur-3xl rounded-full scale-125" />
        <img src={logoSvg} alt="Flexionics" className="relative w-[600px]" />
      </div>
      <div className="flex gap-16 items-start">
        <div className="max-w-[1000px] flex-1">
          <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8 text-shadow-hero">
            Help Us Build The <span className="text-accent">Energy Company</span>
            <br />
            Of The <span className="text-accent">Future</span>
          </h1>
          <p className="text-5xl font-bold text-foreground leading-[1.2] tracking-tight text-shadow-hero max-w-[1000px]">
            <span className="text-foreground/80">Physical Grid Infrastructure</span> ×{" "}
            <span className="text-accent">AI Automation</span> ×{" "}
            <span className="text-foreground/80">Real-World Expertise</span>
          </p>
        </div>
        <div className="flex flex-col items-center gap-6 pt-2">
          <div className="bg-white rounded-3xl p-8">
            <img src={qrSvg} alt="QR Code" className="w-72 h-72" />
          </div>
          <span className="text-accent text-4xl tracking-widest uppercase font-black text-shadow-sm">JOIN US</span>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide9;
