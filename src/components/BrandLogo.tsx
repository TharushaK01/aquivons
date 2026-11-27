interface BrandLogoProps {
  className?: string;
}

export function BrandLogo({ className = '' }: BrandLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="2"
          y="2"
          width="28"
          height="28"
          rx="6"
          className="stroke-[#B1ADA1]/55 dark:stroke-[#B1ADA1]/40"
          strokeWidth="1.5"
        />
        <path
          d="M16 6.5L8.5 24.5H12.2L16 14.8L19.8 24.5H23.5L16 6.5Z"
          className="fill-[#191918] dark:fill-[#F4F3EE]"
        />
        <path
          d="M6.5 21.5C10.5 18.2 14.2 22.8 18.2 19.6C21.2 17.2 23.8 18.6 25.5 17.5"
          stroke="#C15F3C"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      <span className="font-semibold tracking-[-0.03em] text-[1.25rem] leading-none text-[#191918] dark:text-[#F4F3EE]">
        aquivons
      </span>
    </span>
  );
}
