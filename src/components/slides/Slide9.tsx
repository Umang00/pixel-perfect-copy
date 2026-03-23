import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";
import qrSvg from "@/assets/qr-flexionics-simple-black.svg";

const Slide9 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-black/75">
    <div className="flex items-center justify-center h-full gap-32 p-24">
      {/* Left: Logo + tagline */}
      <div className="flex flex-col items-start max-w-[600px]">
        {/* Logo with orange hand-drawn style border */}
        <div className="relative w-fit mb-10">
          <div className="border-[3px] border-accent rounded-[60px_80px_50px_70px] rotate-[-2deg] px-12 py-6">
            <img src={logoSvg} alt="Flexionics" className="w-[500px] brightness-0 invert rotate-[2deg]" />
          </div>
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
          <img src={qrSvg} alt="QR Code" className="w-80 h-80" />
        </div>
        <p className="text-foreground/60 text-lg mt-6 uppercase tracking-widest font-bold">Scan to connect</p>
      </div>
    </div>
  </SlideLayout>
);

export default Slide9;
