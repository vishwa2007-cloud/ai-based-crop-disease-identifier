interface PaiyirLogoProps {
  className?: string;
}

export function PaiyirLogo({ className = 'w-8 h-8' }: PaiyirLogoProps) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="36" height="36" rx="10" fill="#1C6438" />
      <path
        d="M9.5 25.5C9.5 16.5 15.8 10 26.2 9.5C25.8 19.6 19.7 25.5 9.5 25.5Z"
        fill="#FAFBF8"
      />
      <path
        d="M11 24.5C15.2 20.6 18.8 16.9 23.2 12.6"
        stroke="#1C6438"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="17.8" cy="17.9" r="1.65" fill="#1C6438" />
      <circle cx="22.8" cy="12.9" r="1.5" fill="#B7791F" />
      <circle cx="14.2" cy="15.8" r="1.25" fill="#1C6438" />
      <path
        d="M14.8 16.4L17.4 17.6"
        stroke="#1C6438"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
    </svg>
  );
}
