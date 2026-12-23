import Link from 'next/link';
import { ExifStripperPageWrapper } from '../../components/image-tools/ImageCompressorWrapper';
import { locales } from '@/lib/i18n-config';

const STRIPPER_STEPS = [
  { title: 'Drop photos', desc: 'Select or drag your photos into the EXIF analyzer area.' },
  { title: 'Inspect metadata', desc: 'View all embedded GPS coordinates, camera models, and timestamps.' },
  { title: 'Strip and download', desc: 'Click strip EXIF to generate sanitized image files without any hidden fields.' }
];

export const metadata = {
  title: 'EXIF Metadata Stripper: Remove Photo GPS Data | TheNexTools',
  description: 'See hidden metadata embedded in photos, including GPS coordinates, camera model, and timestamps, and strip all of it locally in your browser.',
  manifest: '/exif-manifest.json',
  alternates: {
    canonical: '/exif-stripper',
    languages: {
      ...locales.reduce((acc, l) => {
        acc[l] = l === 'en' ? '/exif-stripper' : `/${l}/exif-stripper`;
        return acc;
      }, {}),
      'x-default': '/exif-stripper',
    }
  },
  openGraph: {
    title: 'EXIF Metadata Stripper: Remove Photo GPS Data | TheNexTools',
    description: 'See hidden metadata embedded in photos, including GPS coordinates, camera model, and timestamps, and strip all of it locally in your browser.',
    type: 'website',
    siteName: 'TheNexTools',
    locale: 'en_US',
    url: 'https://thenextools.com/exif-stripper',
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
    title: 'EXIF Metadata Stripper: Remove Photo GPS Data | TheNexTools',
    description: 'See hidden metadata embedded in photos, including GPS coordinates, camera model, and timestamps, and strip all of it locally in your browser.',
    images: ['https://thenextools.com/thenextools-com-og-image.png'],
  }
};

export default function ExifStripperLanding() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": [
                {
                  "@type": "Question",
                  "name": "What is EXIF metadata?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "EXIF (Exchangeable Image File Format) is data embedded directly inside image files when photos are captured. It contains details like camera models, timestamps, exposure settings, and sometimes exact GPS coordinates."
                  }
                },
                {
                  "@type": "Question",
                  "name": "How does NexStrip remove this data?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "It loads the photo inside your local browser client, extracts the raw image canvas data, and re-exports it back as a clean image without copying the metadata headers. This destroys the EXIF data permanently."
                  }
                },
                {
                  "@type": "Question",
                  "name": "Is my privacy guaranteed?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "Yes. NexStrip operates entirely client-side. The metadata parsing and stripping happen in your browser context. No data, files, or location coordinates are uploaded to any server."
                  }
                },
                {
                  "@type": "Question",
                  "name": "What image formats are supported by EXIF Stripper?",
                  "acceptedAnswer": {
                    "@type": "Answer",
                    "text": "NexStrip supports JPEG, JPG, and PNG image files, which are the most common formats that embed camera metadata."
                  }
                }
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": "NexStrip EXIF Metadata Stripper",
              "url": "https://thenextools.com/exif-stripper",
              "applicationCategory": "UtilityApplication",
              "operatingSystem": "All",
              "browserRequirements": "Requires HTML5 Canvas support",
              "description": "View and remove EXIF camera metadata and GPS coordinates from your photos locally. No server uploads required.",
              "inLanguage": "en",
              "publisher": {
                "@type": "Organization",
                "name": "TheNexTools",
                "url": "https://thenextools.com/"
              },
              "offers": {
                "@type": "Offer",
                "price": "0",
                "priceCurrency": "USD"
              }
            },
            {
              "@context": "https://schema.org",
              "@type": "HowTo",
              "name": "How to strip EXIF metadata from photos offline",
              "inLanguage": "en",
              "step": STRIPPER_STEPS.map((step, idx) => ({
                "@type": "HowToStep",
                "position": idx + 1,
                "name": step.title,
                "text": step.desc
              }))
            },
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": "Home",
                  "item": "https://thenextools.com/"
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "Image Toolkit",
                  "item": "https://thenextools.com/image-toolkit"
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": "EXIF Stripper",
                  "item": "https://thenextools.com/exif-stripper"
                }
              ]
            }
          ])
        }}
      />

      <div className="hero-surface">
        <header className="hero container" style={{ paddingBottom: '3.5rem' }}>
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/image-toolkit">Image Toolkit</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">EXIF Stripper</span>
          </nav>
          <div className="badge">NexStrip: Free &amp; Private</div>
          <h1>Strip EXIF metadata and GPS coordinates from photos locally</h1>
          <p style={{ marginBottom: '3rem' }}>
            Every photo from your phone embeds GPS coordinates accurate to a few meters, plus your device model, exact capture timestamp, and camera settings. NexStrip inspects all embedded metadata and strips it cleanly before you share a photo.
          </p>
          <div id="tool" style={{ width: '100%', maxWidth: '1100px', margin: '0 auto', textAlign: 'left' }}>
            <ExifStripperPageWrapper hideHeader={true} />
          </div>
        </header>
      </div>

      <section className="divider" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>How to strip EXIF data offline</h2>
          <div className="premium-steps-grid">
            {STRIPPER_STEPS.map((step, index) => (
              <div key={index} className="premium-step-card">
                <div className="premium-step-number">
                  {String(index + 1).padStart(2, '0')}
                </div>
                <div className="premium-step-badge">
                  {index + 1}
                </div>
                <h3 className="premium-step-title">{step.title}</h3>
                <p className="premium-step-text">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="features" className="divider">
        <div className="container">
          <div className="section-header">
            <h2>What&apos;s actually hiding in your photos</h2>
            <p>EXIF metadata was designed for camera manufacturers, not for social media. Here&apos;s what gets embedded by default.</p>
          </div>
          <div className="grid-2">
            <div className="feature-card">
              <h3>GPS coordinates</h3>
              <p>If location services were on when you took the photo (and on most phones, they are by default), the file contains exact latitude and longitude. Posting a photo of your living room? You just posted your home address to anyone who knows how to right-click and check file properties.</p>
            </div>
            <div className="feature-card">
              <h3>Device fingerprint</h3>
              <p>Camera make, model, serial number, software version, and lens details are stored in the image file. In investigative contexts, this links a photo directly to a specific device, so stripping it protects your privacy.</p>
            </div>
            <div className="feature-card">
              <h3>Timestamps and capture settings</h3>
              <p>The original capture time, editing timestamps, ISO, shutter speed, and aperture are all recorded inside photo headers. Stripping them is basic digital hygiene when you prefer not to broadcast when or how a photo was taken.</p>
            </div>
            <div className="feature-card">
              <h3>Everything processed locally</h3>
              <p>NexStrip reads and removes metadata entirely inside your browser. No server involved. Batch-process a whole folder and download clean copies individually or as a ZIP. After the first page load, it even works offline.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="divider" style={{ background: 'var(--bg-2)', padding: '4.5rem 0' }}>
        <div className="container">
          <div className="grid-2">
            <div className="feature-card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>EXIF, IPTC, and XMP fields removed</h2>
              <p style={{ lineHeight: 1.7 }}>
                Smartphones and mirrorless cameras attach multiple metadata segments inside JPEG and PNG headers before saving an image. Stripping headers cleans out the tags most likely to leak personal context:
              </p>
              <ul style={{ paddingLeft: '1.2rem', marginTop: '0.9rem', display: 'flex', flexDirection: 'column', gap: '0.55rem', lineHeight: 1.6, fontSize: '0.95rem', color: 'var(--text-muted)' }}>
                <li>GPS latitude, longitude, altitude, and compass bearing recorded at capture</li>
                <li>Camera make, model, lens identifier, serial number, and firmware string</li>
                <li>Exposure settings including shutter speed, aperture, focal length, and ISO</li>
                <li>Original capture timestamps, time zone offsets, and software edit history</li>
                <li>Embedded thumbnail previews and IPTC or XMP author and copyright strings</li>
              </ul>
            </div>
            <div className="feature-card" style={{ background: 'var(--bg)' }}>
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>How Canvas re-encoding erases metadata</h2>
              <p style={{ lineHeight: 1.7 }}>
                When you drop a photo into NexStrip, the browser decodes only the raw pixel matrix onto an offscreen HTML5 Canvas buffer. It never copies APP1 EXIF blocks, IPTC segments, or XMP XML packets to the output.
              </p>
              <p style={{ marginTop: '0.9rem', lineHeight: 1.7 }}>
                Exporting the canvas writes a brand-new clean image file containing only visible pixels. Because there are no leftover metadata tags to parse later, the stripped details are gone permanently before you email or post the photo.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="divider" style={{ background: 'var(--bg-body)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header">
            <h2>Frequently asked questions</h2>
            <p>Everything you need to know about NexStrip metadata stripping.</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <details style={{ background: 'var(--bg-2)', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <summary style={{ fontWeight: '600', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                What is EXIF metadata?
              </summary>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                EXIF (Exchangeable Image File Format) is data embedded directly inside image files when photos are captured. It contains details like camera models, timestamps, exposure settings, and sometimes exact GPS coordinates.
              </p>
            </details>
            <details style={{ background: 'var(--bg-2)', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <summary style={{ fontWeight: '600', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                How does NexStrip remove this data?
              </summary>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                It loads the photo inside your local browser client, extracts the raw image canvas data, and re-exports it back as a clean image without copying the metadata headers. This destroys the EXIF data permanently.
              </p>
            </details>
            <details style={{ background: 'var(--bg-2)', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <summary style={{ fontWeight: '600', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                Is my privacy guaranteed?
              </summary>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                Yes. NexStrip operates entirely client-side. The metadata parsing and stripping happen in your browser context. No data, files, or location coordinates are uploaded to any server.
              </p>
            </details>
            <details style={{ background: 'var(--bg-2)', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
              <summary style={{ fontWeight: '600', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                What image formats are supported by EXIF Stripper?
              </summary>
              <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                NexStrip supports JPEG, JPG, and PNG image files, which are the most common formats that embed camera metadata.
              </p>
            </details>
          </div>
        </div>
      </section>

            <section className="divider" style={{ background: 'var(--bg-2)', padding: '3rem 0' }}>
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1.25rem' }}>More image tools</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
              <Link href="/image-compressor" className="badge" style={{ textDecoration: 'none' }}>Image Compressor</Link>
              <Link href="/image-converter" className="badge" style={{ textDecoration: 'none' }}>Image Converter</Link>
              <Link href="/image-redactor" className="badge" style={{ textDecoration: 'none' }}>Image Redactor &amp; Blur</Link>
              <Link href="/pdf-toolkit/tools/redact-pdf" className="badge" style={{ textDecoration: 'none' }}>Redact PDF</Link>
              <Link href="/image-toolkit" className="badge" style={{ textDecoration: 'none' }}>All Image Tools</Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>Ready to clean your photos?</h2>
          <p>Drop your files at the top of the page. All metadata is stripped in your browser.</p>
          <a href="#tool" className="btn btn-primary">Back to Tool</a>
        </div>
      </section>
    </main>
  );
}
