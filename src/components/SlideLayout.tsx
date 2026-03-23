import React from "react";

interface SlideLayoutProps {
  children: React.ReactNode;
  bgImage?: string;
  overlay?: string;
  className?: string;
}

const SlideLayout = ({ children, bgImage, overlay = "bg-black/50", className = "" }: SlideLayoutProps) => {
  return (
    <div className={`relative w-[1920px] h-[1080px] overflow-hidden ${className}`}>
      {bgImage && (
        <>
          <img
            src={bgImage}
            alt=""
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className={`absolute inset-0 ${overlay}`} />
        </>
      )}
      <div className="relative z-10 w-full h-full">
        {children}
      </div>
    </div>
  );
};

export default SlideLayout;
