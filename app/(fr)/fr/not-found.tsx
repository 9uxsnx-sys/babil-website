import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: { absolute: 'Page introuvable | Babil' },
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center bg-white px-4 pt-32 text-center text-black dark:bg-black dark:text-white">
      <p className="mb-4 font-mono text-xs font-bold uppercase tracking-widest text-neutral-400">
        Erreur 404
      </p>
      <h1 className="mb-6 text-5xl font-black uppercase tracking-tighter md:text-7xl">
        Page introuvable
      </h1>
      <p className="mb-10 max-w-md text-lg text-neutral-600 dark:text-neutral-400">
        La page que vous recherchez n’existe pas ou a été déplacée.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-3">
        <a
          href="/fr"
          className="rounded-full bg-black px-6 py-3 text-xs font-bold uppercase tracking-widest text-white dark:bg-white dark:text-black"
        >
          Retour à l’accueil
        </a>
        <a
          href="/fr/services"
          className="rounded-full border border-neutral-300 px-6 py-3 text-xs font-bold uppercase tracking-widest dark:border-neutral-700"
        >
          Nos services
        </a>
      </div>
    </div>
  );
}
