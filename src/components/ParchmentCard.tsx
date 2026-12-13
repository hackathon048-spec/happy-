import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ParchmentCardProps {
  children: ReactNode;
  className?: string;
}

const CornerFiligree = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 64 64"
    fill="none"
    className={cn('w-10 h-10 sm:w-12 sm:h-12 text-amber-600/45 pointer-events-none', className)}
    aria-hidden="true"
  >
    <path
      d="M4 58V18C4 10.268 10.268 4 18 4H58"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <path
      d="M10 44V20C10 14.477 14.477 10 20 10H44"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
    />
    <path
      d="M4 16C10 16 14 12 14 4M14 24C18 18 22 14 28 10"
      stroke="currentColor"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
    <circle cx="14" cy="14" r="2" fill="currentColor" />
    <circle cx="28" cy="10" r="1.3" fill="currentColor" />
    <circle cx="10" cy="28" r="1.3" fill="currentColor" />
  </svg>
);

const ParchmentCard = ({ children, className }: ParchmentCardProps) => {
  return (
    <div
      className={cn(
        'relative parchment-card rounded-2xl sm:rounded-3xl p-6 sm:p-10 md:p-12 text-foreground',
        className
      )}
    >
      {/* Inner delicate gold border */}
      <div className="pointer-events-none absolute inset-3 sm:inset-4 rounded-xl sm:rounded-2xl border border-amber-700/20" />

      {/* 4 Corner Gold Filigree Ornaments */}
      <CornerFiligree className="absolute top-2.5 left-2.5 sm:top-3.5 sm:left-3.5" />
      <CornerFiligree className="absolute top-2.5 right-2.5 sm:top-3.5 sm:right-3.5 scale-x-[-1]" />
      <CornerFiligree className="absolute bottom-2.5 left-2.5 sm:bottom-3.5 sm:left-3.5 scale-y-[-1]" />
      <CornerFiligree className="absolute bottom-2.5 right-2.5 sm:bottom-3.5 sm:right-3.5 scale-[-1]" />

      <div className="relative z-10">{children}</div>
    </div>
  );
};

export default ParchmentCard;
