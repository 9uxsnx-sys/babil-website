import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Page not found | Babil' },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 pt-32 text-center text-black dark:bg-black dark:text-white">
      <p className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-neutral-400">
        Error 404
      </p>
      <h1 className="mb-6 text-5xl font-black uppercase tracking-tighter md:text-8xl">
        Page not found
      </h1>
      <p className="mb-10 max-w-md text-lg text-neutral-600 dark:text-neutral-400">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="/"
          className="rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-white dark:bg-white dark:text-black"
        >
          Back home
        </a>
        <a
          href="/services"
          className="rounded-full border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-widest dark:border-neutral-700"
        >
          Our services
        </a>
      </div>
    </div>
  );
}
