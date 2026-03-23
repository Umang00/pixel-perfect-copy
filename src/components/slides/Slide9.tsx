import SlideLayout from "../SlideLayout";
import heroImg from "@/assets/hero-datacenter-dusk.jpg";
import logoSvg from "@/assets/logo-black-tagline.svg";
import qrSvg from "@/assets/qr-flexionics-simple-black.svg";
import { Zap, Brain, Settings } from "lucide-react";

const Slide9 = () => (
  <SlideLayout bgImage={heroImg} overlay="bg-gradient-to-r from-black/85 via-black/60 to-transparent">
    <div className="flex flex-col h-full p-24">
      <div className="relative inline-block mb-10">
        <div className="absolute inset-0 bg-white/80 blur-3xl rounded-full scale-125" />
        <img src={logoSvg} alt="Flexionics" className="relative w-[600px]" />
      </div>
      <div className="flex items-start gap-20">
        <div className="flex-1">
          <h1 className="text-8xl font-black text-foreground leading-[1.05] tracking-tight mb-8 text-shadow-hero">
            Help Us Build The <span className="text-accent">Energy Company</span>
            <br />
            Of The <span className="text-accent">Future</span>
          </h1>
          <div className="flex flex-col gap-4 text-shadow-hero">
            <div className="flex items-center gap-5">
              <Zap size={40} className="text-accent flex-shrink-0" />
              <span className="text-5xl font-bold tracking-tight text-foreground/80">Physical Energy Assets</span>
            </div>
            <div className="flex items-center gap-5">
              <Brain size={40} className="text-accent flex-shrink-0" />
              <span className="text-5xl font-bold tracking-tight text-accent">AI-Enabled Technology</span>
            </div>
            <div className="flex items-center gap-5">
              <Settings size={40} className="text-accent flex-shrink-0" />
              <span className="text-5xl font-bold tracking-tight text-foreground/80">Real-World Operational Experience</span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center gap-6 mt-4 mr-12">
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
