import {useState} from 'react';

interface ChangsalDividerProps {
  className?: string;
}

export function ChangsalDivider({className = ''}: ChangsalDividerProps) {
  return (
    <div
      className={`flex items-center gap-4 w-full ${className}`}
      aria-hidden="true"
    >
      <div className="h-px flex-1 bg-[#E2DDD3]" />
      <svg
        width="56"
        height="16"
        viewBox="0 0 56 16"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 text-[#8B8376]"
      >
        <rect
          x="1"
          y="3"
          width="10"
          height="10"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M1 8H11M6 3V13" stroke="currentColor" strokeWidth="0.9" />
        <rect
          x="23"
          y="1"
          width="10"
          height="14"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path
          d="M23 5H33M23 11H33M28 1V15"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <rect
          x="45"
          y="3"
          width="10"
          height="10"
          stroke="currentColor"
          strokeWidth="1"
        />
        <path d="M45 8H55M50 3V13" stroke="currentColor" strokeWidth="0.9" />
      </svg>
      <div className="h-px flex-1 bg-[#E2DDD3]" />
    </div>
  );
}

export function HanokLatticeCorner({className = ''}: {className?: string}) {
  return (
    <svg
      width="44"
      height="44"
      viewBox="0 0 44 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 2H42V14H14V42H2V2Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M14 2V14H2M26 2V14M2 26H14"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function ScholarSeal() {
  return (
    <div
      className="inline-flex items-center justify-center w-9 h-9 border border-[#8E3524] text-[#8E3524] font-serif text-xs font-semibold tracking-wider select-none"
      aria-label="Cultural Archive Seal"
    >
      BTG
    </div>
  );
}

interface ResilientImageProps {
  src: string;
  alt: string;
  titleFallback: string;
  className?: string;
}

export function ResilientImage({
  src,
  alt,
  titleFallback,
  className = '',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center bg-[#EFECE4] border border-[#E2DDD3] p-8 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <HanokLatticeCorner className="text-[#B8B0A2] mb-4" />
        <p className="font-serif text-xl text-[#1F1C18] max-w-xs">
          {titleFallback}
        </p>
        <p className="mt-2 text-xs text-[#787268]">
          Editorial visual illustration
        </p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
