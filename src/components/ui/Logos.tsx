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
  const isDark = variant === "dark";

  return (
    <div className={`flex items-center gap-3 group ${className}`}>
      {/* Precision Interlocking Ribbon V + Connectivity Signal Emblem */}
      <svg
        width="44"
        height="44"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 rounded-xl shadow-sm transition-transform duration-200 group-hover:scale-[1.03]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="vsancoCompBg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0F2942" />
            <stop offset="100%" stopColor="#091828" />
          </linearGradient>
          <linearGradient id="vsancoCompLeft" x1="10" y1="12" x2="25" y2="38" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="100%" stopColor="#CBE7FF" />
          </linearGradient>
          <linearGradient id="vsancoCompRight" x1="22" y1="38" x2="38" y2="10" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0284C7" />
            <stop offset="55%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#7DD3FC" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#vsancoCompBg)" />
        <rect
          x="0.75"
          y="0.75"
          width="46.5"
          height="46.5"
          rx="11.25"
          stroke="white"
          strokeOpacity="0.16"
          strokeWidth="1.5"
        />
        <path
          d="M10.5 13.5C10.5 12.6716 11.1716 12 12 12H16.2C16.82 12 17.38 12.38 17.6 12.96L24.5 31.2L21.6 36.8C21.2 37.55 20.1 37.5 19.75 36.72L10.65 14.3C10.55 14.05 10.5 13.78 10.5 13.5Z"
          fill="url(#vsancoCompLeft)"
        />
        <path
          d="M32.4 12.96C32.62 12.38 33.18 12 33.8 12H37.2C38.05 12 38.62 12.88 38.28 13.66L26.8 36.65C26.42 37.42 25.35 37.48 24.88 36.75L21.9 32.1L32.4 12.96Z"
          fill="url(#vsancoCompRight)"
        />
        <path
          d="M35.5 8.5C37.8 9.2 39.5 10.9 40.2 13.2"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="35.2" cy="12.2" r="2" fill="#E0F2FE" />
      </svg>

      <div className="flex flex-col">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`font-medium text-[19px] sm:text-[21px] tracking-tight leading-none ${
              isDark ? "text-brand-blue" : "text-brand-cyan"
            }`}
          >
            Vsanco
          </span>
          <span
            className={`text-[11px] font-normal uppercase tracking-[0.14em] ${
              isDark ? "text-slate-600" : "text-slate-300"
            }`}
          >
            Technologies
          </span>
        </div>
        <span
          className={`text-[9.5px] font-normal tracking-[0.12em] uppercase mt-1 ${
            isDark ? "text-slate-500" : "text-slate-300"
          }`}
        >
          Authorised Partner • TTBS
        </span>
      </div>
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
