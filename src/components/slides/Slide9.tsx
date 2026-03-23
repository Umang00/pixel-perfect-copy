import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";
import qrSvg from "@/assets/qr-flexionics-simple-black.svg";

const Slide9 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-black/70">
    <div className="flex items-center justify-center h-full gap-32 p-24">
      {/* Left: Logo + tagline */}
      <div className="flex flex-col items-start max-w-[550px]">
        <img src={logoSvg} alt="Flexionics" className="w-[450px] brightness-0 invert mb-10" />
        <h2 className="text-6xl font-black text-foreground tracking-tight mb-6">
          Join Us
        </h2>
        <p className="text-2xl text-muted-foreground leading-relaxed">
          Help us build the energy company of the future — combining physical grid infrastructure with AI-enabled automation and real-world operational expertise.
        </p>
        <div className="flex gap-6 mt-10">
          <span className="text-accent text-lg tracking-widest uppercase">flexionics.com</span>
          <span className="text-muted-foreground text-lg">·</span>
          <span className="text-muted-foreground text-lg tracking-widest">info@flexionics.com</span>
        </div>
      </div>
      {/* Right: QR */}
      <div className="flex flex-col items-center">
        <div className="bg-white rounded-3xl p-8">
          <img src={qrSvg} alt="QR Code" className="w-72 h-72" />
        </div>
        <p className="text-muted-foreground text-lg mt-6 uppercase tracking-widest">Scan to connect</p>
      </div>
    </div>
  </SlideLayout>
);

export default Slide9;
