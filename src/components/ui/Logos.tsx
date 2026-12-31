import React from "react";

/**
 * Official Tata Tele Business Services Original Logo
 * Extracted directly from tatatelebusiness.com
 * - logo.svg: Official White/Cyan/Orange brand mark for dark navy backgrounds
 * - logo-black.svg: Official Black/Cyan/Orange brand mark for light backgrounds
 */
export const TataTeleLogo: React.FC<{
  className?: string;
  variant?: "color" | "white" | "monochrome";
  size?: "sm" | "md" | "lg" | "xl";
}> = ({ className = "", variant = "color", size = "md" }) => {
  const isWhite = variant === "white";
  const logoSrc = isWhite ? "/images/tata/logo.svg" : "/images/tata/logo-black.svg";

  const sizeClasses = {
    sm: "h-7 w-auto",
    md: "h-9 w-auto",
    lg: "h-11 sm:h-12 w-auto",
    xl: "h-14 w-auto",
  };

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logoSrc}
        alt="TATA Tele Business Services"
        className={`${sizeClasses[size]} object-contain select-none`}
        width={287}
        height={56}
        loading="eager"
      />
    </div>
  );
};

/**
 * Official Tata Corporate Blue Roundel / Emblem
 */
export const TataEmblem: React.FC<{
  className?: string;
  size?: "sm" | "md" | "lg";
}> = ({ className = "", size = "md" }) => {
  const sizeClasses = {
    sm: "w-6 h-6",
    md: "w-8 h-8",
    lg: "w-10 h-10",
  };

  return (
    <div className={`inline-flex items-center shrink-0 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/tata/tata-blue.png"
        alt="Tata Emblem"
        className={`${sizeClasses[size]} object-contain`}
        width={45}
        height={45}
      />
    </div>
  );
};

/**
 * Custom Vsanco Technologies SVG Brand Logo
 */
export const VsancoLogo: React.FC<{
  className?: string;
  variant?: "light" | "dark";
}> = ({ className = "", variant = "dark" }) => {
  const isLight = variant === "light";

  return (
    <div
      className={`inline-flex flex-col items-center justify-center select-none leading-none rounded-lg px-3.5 py-2 border ${
        isLight
          ? "border-white/45 bg-transparent"
          : "border-[#0B2D5C]/30 bg-white"
      } ${className}`}
    >
      {/* Primary wordmark: Two-tone on white bg, full white on dark bg */}
      <span className="text-[24px] sm:text-[27px] font-bold tracking-[0.07em] leading-none">
        {isLight ? (
          <span className="text-white">VSANCO</span>
        ) : (
          <>
            <span style={{ color: "#0B2D5C" }}>VSAN</span>
            <span style={{ color: "#117A37" }}>CO</span>
          </>
        )}
      </span>

      {/* Crisp underline rule */}
      <div
        className="w-full h-[2px] mt-1 mb-1 rounded-full"
        style={{
          background: isLight
            ? "#FFFFFF"
            : "linear-gradient(90deg, #0B2D5C 0%, #117A37 100%)",
        }}
      />

      {/* Subtitle: TECHNOLOGIES */}
      <span
        className="w-full text-center text-[9.5px] sm:text-[10px] font-medium tracking-[0.28em] uppercase leading-none"
        style={{ color: isLight ? "#FFFFFF" : "#0B2D5C" }}
      >
        TECHNOLOGIES
      </span>
    </div>
  );
};

export const PartnerLockup: React.FC<{
  className?: string;
  variant?: "light" | "dark";
}> = ({ className = "", variant = "dark" }) => {
  const isDark = variant === "dark";

  return (
    <div
      className={`inline-flex items-center gap-3 sm:gap-4 p-2 sm:p-2.5 rounded-2xl ${
        isDark
          ? "bg-white border border-border shadow-subtle"
          : "bg-white/10 border border-white/15 backdrop-blur-sm"
      } ${className}`}
    >
      <VsancoLogo variant={isDark ? "dark" : "light"} />
      <div
        className={`h-8 w-px ${isDark ? "bg-slate-200" : "bg-white/20"} hidden sm:block`}
      />
      <div className="hidden sm:flex flex-col justify-center">
        <span
          className={`text-[9px] font-normal uppercase tracking-wider ${
            isDark ? "text-slate-400" : "text-slate-300"
          }`}
        >
          Authorised Partner of
        </span>
        <TataTeleLogo variant={isDark ? "color" : "white"} size="sm" />
      </div>
    </div>
  );
};
