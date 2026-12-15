import Link from 'next/link';
import { locales } from '@/lib/i18n-config';

export const metadata = {
  title: 'Documentation & Offline Setup Guides | TheNexTools',
  description: 'Step-by-step guides for NexData Recovery, NexPDF Toolkit, NexImage Toolkit, and offline PWA installation. Learn how to process files 100% locally.',
  alternates: {
    canonical: '/docs',
    languages: {
      ...locales.reduce((acc, l) => {
        acc[l] = l === 'en' ? '/docs' : `/${l}/docs`;
        return acc;
      }, {}),
      'x-default': '/docs',
    }
  },
  openGraph: {
    title: 'Documentation & Offline Setup Guides | TheNexTools',
    description: 'Step-by-step guides for NexData Recovery, NexPDF Toolkit, NexImage Toolkit, and offline PWA installation. Learn how to process files 100% locally.',
    type: 'website',
    siteName: 'TheNexTools',
    locale: 'en_US',
    url: 'https://thenextools.com/docs',
    images: [
      {
        url: 'https://thenextools.com/thenextools-com-og-image.png',
        width: 1200,
        height: 630,
        alt: 'TheNexTools: Free Offline PDF, Image & Data Recovery Tools',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Documentation & Offline Setup Guides | TheNexTools',
    description: 'Step-by-step guides for NexData Recovery, NexPDF Toolkit, NexImage Toolkit, and offline PWA installation. Learn how to process files 100% locally.',
    images: ['https://thenextools.com/thenextools-com-og-image.png'],
  }
};

export default function DocsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TechArticle",
            "headline": "TheNexTools Documentation",
            "description": "Guides and quick-start tips for NexData Recovery, NexPDF Toolkit, and NexImage Toolkit.",
            "url": "https://thenextools.com/docs",
            "inLanguage": "en",
            "about": [
              {
                "@type": "Thing",
                "name": "Data Recovery"
              },
              {
                "@type": "Thing",
                "name": "PDF Editing"
              },
              {
                "@type": "Thing",
                "name": "Image Editing"
              }
            ]
          })
        }}
      />

      <main className="container" style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', paddingBottom: '6rem', maxWidth: '800px' }}>
        <header style={{ marginBottom: '4rem' }}>
          <h1>Documentation</h1>
          <p className="text-muted">Guides and quick-start tips for TheNexTools.</p>
        </header>

        <section className="docs-grid" style={{ display: 'grid', gap: '3rem' }}>
          <div>
            <h2 style={{ fontSize: '1.25rem' }}>NexData Recovery</h2>
            <p className="mt-sm">NexData works by scanning physical drive sectors. Follow these steps for reliable results:</p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Connect the target drive via a stable USB or SATA connection.</li>
              <li>Ensure you have enough free space on a separate destination drive to save recovered files.</li>
              <li>Avoid writing any new data to the drive you are scanning.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>NexPDF Toolkit</h2>
            <p className="mt-sm">All PDF operations happen in your browser using your local CPU, covering these core tasks:</p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Merge multiple PDF files in any order with visual page sorting.</li>
              <li>Place handwritten or typed signatures onto pages as flattened vector elements.</li>
              <li>Compress large scans and reports with real-time quality presets.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>NexImage Toolkit</h2>
            <p className="mt-sm">Process photos completely offline in your browser with 4 focused utilities:</p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>Inspect and strip GPS coordinates, camera model tags, and timestamps before sharing photos.</li>
              <li>Compress JPG, PNG, and WebP file sizes using real-time quality previews.</li>
              <li>Batch-convert folders between JPG, PNG, and WebP while keeping transparency intact.</li>
              <li>Blur faces, license plates, and private text permanently on screenshots and photos.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Troubleshooting PWAs</h2>
            <p className="mt-sm">Install any NexTools web app locally on desktop or mobile by following your browser step:</p>
            <ul style={{ paddingLeft: '1.25rem', marginTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <li>In Chrome or Edge desktop, click the install icon on the right side of the address bar.</li>
              <li>In iOS Safari, open Share and choose Add to Home Screen.</li>
              <li>In Android browsers, tap the Add to Home Screen prompt in the browser menu.</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  );
}
