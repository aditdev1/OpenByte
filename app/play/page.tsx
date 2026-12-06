import type { Metadata, Viewport } from 'next';
import { ByteDepth } from './byte-depth';

const title = 'ByteDepth | Free Technology Trivia by OpenByte';
const description = 'Play seven open-ended tech prompts in free Daily or Unlimited rounds. Type one answer per prompt and score more for rarer finds.';

export const metadata: Metadata = {
  title, description, alternates: { canonical: '/play/' },
  openGraph: { type: 'website', title, description, url: '/play/', siteName: 'OpenByte' },
  twitter: { card: 'summary', title, description },
};

export const viewport: Viewport = {
  themeColor: '#141828',
  width: 'device-width',
  initialScale: 1,
  interactiveWidget: 'resizes-content',
};

export default function PlayPage() {
  return <ByteDepth />;
}
