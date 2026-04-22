import React from 'react';

type IconProps = React.SVGProps<SVGSVGElement> & { size?: number };

const icon = (path: React.ReactNode, viewBox = "0 0 24 24") =>
  function Icon({ size = 24, width, height, ...props }: IconProps) {
    return (
      <svg
        viewBox={viewBox}
        width={width ?? size}
        height={height ?? size}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        {...props}
      >
        {path}
      </svg>
    );
  };

export const Search = icon(<><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></>);
export const ArrowUp = icon(<><path d="M12 19V5M5 12l7-7 7 7"/></>);
export const ArrowRight = icon(<><path d="M5 12h14M13 5l7 7-7 7"/></>);
export const Arrow = icon(<><path d="M7 17 17 7M9 7h8v8"/></>);
export const Plus = icon(<><path d="M12 5v14M5 12h14"/></>);
export const Close = icon(<><path d="M6 6l12 12M18 6 6 18"/></>);
export const Sparkle = icon(<><path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/></>);
export const Shield = icon(<><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6Z"/><path d="m9 12 2 2 4-4"/></>);
export const Pill = icon(<><rect x="2" y="8" width="20" height="8" rx="4"/><path d="M12 8v8"/></>);
export const Chat = icon(<><path d="M4 5h16v11H9l-5 4Z"/></>);
export const Bell = icon(<><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5Z"/><path d="M10 20a2 2 0 0 0 4 0"/></>);
export const Cart = icon(<><path d="M3 4h2l2.5 12h11L21 8H7"/><circle cx="9" cy="20" r="1.3"/><circle cx="18" cy="20" r="1.3"/></>);
export const User = icon(<><circle cx="12" cy="9" r="4"/><path d="M4 20c1.5-4 5-6 8-6s6.5 2 8 6"/></>);
export const Check = icon(<><path d="m5 12 5 5 9-11"/></>);
export const External = icon(<><path d="M14 4h6v6M10 14 20 4M19 13v6a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h6"/></>);
export const Mic = icon(<><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></>);
export const Paperclip = icon(<><path d="M20 11 11 20a5 5 0 1 1-7-7l9-9a3.5 3.5 0 0 1 5 5L9 18a2 2 0 0 1-3-3l8-8"/></>);
export const TrendUp = icon(<><path d="M3 17 10 10l4 4 7-8"/><path d="M14 6h7v7"/></>);
export const Activity = icon(<><path d="M3 12h4l2-7 4 14 2-7h6"/></>);
export const Chevron = icon(<><path d="m9 6 6 6-6 6"/></>);
export const ChevronLeft = icon(<><path d="m15 18-6-6 6-6"/></>);
export const Dot = ({ size = 8, ...props }: IconProps) => (
  <svg viewBox="0 0 8 8" width={size} height={size} {...props}>
    <circle cx="4" cy="4" r="3" fill="currentColor"/>
  </svg>
);
