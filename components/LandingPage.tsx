import Script from 'next/script';
import { readFragment, readScriptParts } from '../lib/readContent';
import { HtmlFragment } from './HtmlFragment';

const fragments = [
  'shell',
  'hero',
  'globe',
  'powder',
  'results',
  'placement',
  'platform',
  'community',
  'courses',
  'teachers',
  'referral',
  'faq',
  'partners',
  'final-cta',
  'footer',
  'modals',
] as const;

export function LandingPage() {
  const script = readScriptParts();

  return (
    <>
      {fragments.map((name) => (
        <HtmlFragment key={name} html={readFragment(name)} />
      ))}
      <Script src="/three.min.js" strategy="beforeInteractive" />
      <Script id="satashkent-landing-script" strategy="afterInteractive">
        {script}
      </Script>
    </>
  );
}
