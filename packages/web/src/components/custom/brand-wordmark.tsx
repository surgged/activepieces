import { cn } from '@/lib/utils';

export function BrandWordmark({ name, className }: BrandWordmarkProps) {
  return (
    <div
      className={cn(
        'inline-flex h-full items-center gap-2 text-gray-12',
        className,
      )}
    >
      <svg
        className="h-full max-h-7 w-auto shrink-0 text-accent-9"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M13.5 2L4.5 13.5H11.5L10.5 22L19.5 10.5H12.5L13.5 2Z"
          fill="currentColor"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-xl font-semibold tracking-tight leading-none">
        {name}
      </span>
    </div>
  );
}

BrandWordmark.displayName = 'BrandWordmark';

type BrandWordmarkProps = {
  name: string;
  className?: string;
};
