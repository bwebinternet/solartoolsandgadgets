// Fonts are self-hosted (no connection to Google Fonts)
import '@fontsource/barlow-condensed/latin-600.css';
import '@fontsource/barlow-condensed/latin-700.css';
import '@fontsource/barlow-condensed/latin-800.css';
import '@fontsource/ibm-plex-sans/latin-400.css';
import '@fontsource/ibm-plex-sans/latin-400-italic.css';
import '@fontsource/ibm-plex-sans/latin-600.css';
import '@fontsource/ibm-plex-mono/latin-400.css';
import '@fontsource/ibm-plex-mono/latin-600.css';
import './globals.css';
import { SITE, categories } from '../lib/data';
import Logo from '../components/Logo';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: 'Solar Tools & Gadgets – spec-first solar buying guides', template: '%s | Solar Tools & Gadgets' },
  description: 'Solar chargers, power stations, lights and gadgets compared by the numbers that matter: capacity, output, weight and price.',
  openGraph: { siteName: 'Solar Tools & Gadgets', locale: 'en_US', type: 'website' },
  twitter: { card: 'summary_large_image' },
};


const Nav = ({ className }) => (
  <nav className={className}>{categories.map(c => (
    <a key={c.slug} href={`/category/${c.slug}/`}><small>{c.code}</small>{c.short || c.name}</a>))}
  </nav>
);

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        {SITE.sample && <div className="sample">Preview with sample guides – products shown are placeholders.</div>}
        <header className="top">
          <div className="w bar"><Logo /><span className="tag">Spec-first solar buying guides</span></div>
          <div className="navrow"><div className="w"><Nav /></div></div>
        </header>
        {children}
        <footer className="foot"><div className="w">
          <div className="fcol"><Logo /><p>Solar gear compared by the numbers: what it stores, what it puts out, what it weighs and what it costs.</p></div>
          <div className="fcol"><b>Sections</b>{categories.map(c => <a key={c.slug} href={`/category/${c.slug}/`}>{c.name}</a>)}</div>
          <div className="fcol"><b>About</b><a href="/about/">How we pick</a><a href="/disclosure/">Affiliate disclosure</a></div>
          <div className="fcol"><b>Legal</b><a href="/imprint/">Imprint</a><a href="/privacy/">Privacy</a></div>
          <p className="fine">As an Amazon Associate we earn from qualifying purchases. Some links on this site are affiliate links; prices and specs can change after publication.</p>
        </div></footer>
      </body>
    </html>
  );
}
