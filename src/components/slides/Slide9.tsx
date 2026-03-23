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
      <div className="max-w-[900px]">
        <p className="text-accent uppercase tracking-[0.3em] text-2xl font-bold mb-6 text-shadow-sm">ECOSUMMIT 2026</p>
        <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8 text-shadow-hero">
          Help Us Build The <span className="text-accent">Energy Company</span><br />
          Of The <span className="text-accent">Future</span>
        </h1>
        <p className="text-2xl text-foreground/70 leading-relaxed text-shadow-sm max-w-[800px]">
          Combining physical grid infrastructure with AI-enabled automation and real-world operational expertise.
        </p>
        <div className="flex items-center gap-10 mt-12">
          <div className="bg-white rounded-2xl p-6">
            <img src={qrSvg} alt="QR Code" className="w-48 h-48" />
          </div>
          <div className="flex flex-col gap-3">
            <span className="text-accent text-2xl tracking-widest uppercase font-bold">JOIN US</span>
            <span className="text-foreground/60 text-xl tracking-widest">flexionics.com</span>
            <span className="text-foreground/60 text-xl tracking-widest">info@flexionics.com</span>
          </div>
        </div>
      </div>
    </div>
  </SlideLayout>
);

export default Slide9;
