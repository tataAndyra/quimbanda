import React, { useState } from "react";
import flamingStarBundled from "../assets/flaming_seven_star.jpg";

interface FlamingSevenStarProps {
  size?: number;
  className?: string;
  showBorder?: boolean;
}

export const FlamingSevenStar: React.FC<FlamingSevenStarProps> = ({
  size = 110,
  className = "",
  showBorder = true
}) => {
  const [imgSrc, setImgSrc] = useState<string>(flamingStarBundled || "/flaming_seven_star.jpg");

  return (
    <div
      className={`relative flex items-center justify-center rounded-2xl bg-black overflow-hidden shrink-0 shadow-2xl shadow-red-950/90 group ${
        showBorder
          ? "border border-amber-500/50 hover:border-amber-400 transition-colors"
          : ""
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-red-600/40 via-amber-500/20 to-transparent animate-pulse pointer-events-none z-10" />
      <img
        src={imgSrc}
        onError={() => {
          if (imgSrc !== "/flaming_seven_star.jpg") {
            setImgSrc("/flaming_seven_star.jpg");
          } else {
            setImgSrc("/flaming_heptagram.jpg");
          }
        }}
        alt="Estrela Sagrada de 7 Pontas em Chamas - Quimbanda"
        className="w-full h-full object-cover object-center scale-105 group-hover:scale-110 transition-transform duration-500 filter brightness-110 contrast-125"
      />
      <div className="absolute inset-0 bg-radial from-transparent via-black/20 to-black/60 pointer-events-none z-20" />
      <div className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-amber-500/40 pointer-events-none z-30" />
    </div>
  );
};
