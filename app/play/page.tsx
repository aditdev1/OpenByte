import type { Metadata } from 'next';
import { ByteDepth } from './byte-depth';

const title = 'ByteDepth | Free Technology Trivia by OpenByte';
const description = 'Play seven free technology trivia questions in Daily or Unlimited mode. Type your answers, learn something new, and see how deep your tech knowledge goes.';

export const metadata: Metadata = {
  title, description, alternates: { canonical: '/play/' },
  openGraph: { type: 'website', title, description, url: '/play/', siteName: 'OpenByte' },
  twitter: { card: 'summary', title, description },
};

export default function PlayPage() {
  return <ByteDepth />;
}
