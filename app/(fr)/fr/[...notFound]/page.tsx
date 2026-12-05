import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

/**
 * Unmatched French URLs render the French 404.
 */
export default function CatchAll() {
  notFound();
}
