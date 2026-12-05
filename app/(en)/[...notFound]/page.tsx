import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

/**
 * Any unmatched English URL renders the branded 404 from this route group.
 */
export default function CatchAll() {
  notFound();
}
