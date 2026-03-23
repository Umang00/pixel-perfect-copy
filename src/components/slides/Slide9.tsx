import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";
import qrSvg from "@/assets/qr-flexionics-simple-black.svg";

const Slide9 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-black/75">
    <div className="flex items-center justify-center h-full gap-32 p-24">
      {/* Left: Logo + tagline */}
      <div className="flex flex-col items-start max-w-[550px]">
        <div className="relative inline-block mb-10">
          <div className="absolute inset-0 bg-white/80 blur-3xl rounded-full scale-125" />
          <img src={logoSvg} alt="Flexionics" className="relative w-[600px]" />
        </div>
        <h2 className="text-6xl font-black text-foreground tracking-tight mb-6 text-shadow-hero">
          <span className="text-accent">Join</span> Us
        </h2>
        <p className="text-2xl text-foreground/70 leading-relaxed text-shadow-sm">
          Help us build the <span className="text-accent font-semibold">energy company of the future</span> — combining physical grid infrastructure with AI-enabled automation and real-world operational expertise.
        </p>
        <div className="flex gap-6 mt-10">
          <span className="text-accent text-lg tracking-widest uppercase font-bold">flexionics.com</span>
          <span className="text-foreground/50 text-lg">·</span>
          <span className="text-foreground/60 text-lg tracking-widest">info@flexionics.com</span>
        </div>
      </div>
      {/* Right: QR */}
      <div className="flex flex-col items-center">
        <div className="bg-white rounded-3xl p-8">
          <img src={qrSvg} alt="QR Code" className="w-72 h-72" />
        </div>
        <p className="text-foreground/60 text-lg mt-6 uppercase tracking-widest font-bold">Scan to connect</p>
      </div>
    </div>
  </SlideLayout>
);

export default Slide9;
