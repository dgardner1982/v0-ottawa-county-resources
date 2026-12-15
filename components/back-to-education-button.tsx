'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

type BackToEducationButtonProps = {
  variant?: 'dark' | 'light';
};

export function BackToEducationButton({ variant = 'dark' }: BackToEducationButtonProps) {
  const router = useRouter();
  const styles =
    variant === 'dark'
      ? 'border-white/30 bg-white/10 text-white hover:border-white hover:bg-white hover:text-lake-950 focus-visible:outline-white'
      : 'border-lake-950 bg-lake-950 text-white hover:bg-white hover:text-lake-950 focus-visible:outline-lake-950';

  return (
    <Link
      href="/education"
      onClick={(event) => {
        if (window.history.length > 1 && document.referrer.startsWith(window.location.origin)) {
          event.preventDefault();
          router.back();
        }
      }}
      className={`inline-flex items-center gap-3 min-h-12 rounded-full border-2 px-6 py-3 text-sm font-extrabold uppercase tracking-[0.12em] shadow-lg shadow-slate-900/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:text-base ${styles}`}
    >
      <span aria-hidden="true" className="text-lg leading-none sm:text-xl">
        ←
      </span>
      Back to education guides
    </Link>
  );
}
