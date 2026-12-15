import Link from 'next/link';
import {
  ShieldCheck,
  WifiOff,
  Lock,
  FileText,
  Image as ImageIcon,
  HardDrive,
  Minimize2,
  EyeOff,
  Cpu,
} from 'lucide-react';
import { getDictionary } from '@/dictionaries';
import { locales } from '@/lib/i18n-config';

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { lang } = resolvedParams || {};
  const locale = lang || 'en';
  const d = await getDictionary(locale);

  const desc = d.meta.home.description || d.home.heroDesc;

  return {
    title: d.meta.home.title,
    description: desc,
    alternates: {
      canonical: locale === 'en' ? '/' : `/${locale}`,
      languages: {
        ...locales.reduce((acc, l) => {
          acc[l] = l === 'en' ? '/' : `/${l}`;
          return acc;
        }, {}),
        'x-default': '/',
      }
    },
    openGraph: {
      title: d.meta.home.title,
      description: desc,
      type: 'website',
      siteName: 'TheNexTools',
      locale: d.meta.layout.ogLocale,
      url: locale === 'en' ? 'https://thenextools.com/' : `https://thenextools.com/${locale}`,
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
      title: d.meta.home.title,
      description: desc,
      images: ['https://thenextools.com/thenextools-com-og-image.png'],
    }
  };
}


export default async function HomePage({ params }) {
  const resolvedParams = await params;
  const { lang } = resolvedParams || {};
  const locale = lang || 'en';
  const d = await getDictionary(locale);
  const t = d.home;

  const getLink = (path) => {
    if (locale === 'en') return path;
    return `/${locale}${path === '/' ? '' : path}`;
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "TheNexTools",
              "url": "https://thenextools.com/",
              "logo": "https://thenextools.com/thenextools-com-icon-512.png",
              "sameAs": [
                "https://x.com/TheNexTool",
                "https://www.facebook.com/TheNexTools/"
              ]
            },
            {
              "@context": "https://schema.org",
              "@type": "WebSite",
              "name": "TheNexTools",
              "url": locale === 'en' ? "https://thenextools.com/" : `https://thenextools.com/${locale}`,
              "description": t.heroDesc,
              "inLanguage": locale
            }
          ])
        }}
      />
      <div className="hero-surface">
        <header className="hero container">
          <div className="badge">{t.heroBadge}</div>
          <h1>{t.heroTitle}</h1>
          <p>{t.heroDesc}</p>
          <div className="hero-actions">
            <a href="#tools" className="btn btn-primary">{t.heroCta}</a>
            <Link href={getLink('/pdf-toolkit')} className="btn btn-outline">Open NexPDF Toolkit</Link>
          </div>
          <div className="hero-trust-strip">
            <span className="hero-trust-item">
              <Cpu size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>100% browser-side</span>
            </span>
            <span className="hero-trust-item">
              <ShieldCheck size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Zero file uploads</span>
            </span>
            <span className="hero-trust-item">
              <Lock size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>No account required</span>
            </span>
          </div>
          <div className="hero-dock">
            <Link href={getLink('/pdf-toolkit')} className="hero-dock-card">
              <span className="mono-icon-box" aria-hidden="true">
                <FileText size={18} strokeWidth={1.75} />
              </span>
              <span>
                <span className="hero-dock-title">NexPDF Toolkit</span>
                <span className="hero-dock-sub">17 offline PDF tools</span>
              </span>
            </Link>
            <Link href={getLink('/image-compressor')} className="hero-dock-card">
              <span className="mono-icon-box" aria-hidden="true">
                <Minimize2 size={18} strokeWidth={1.75} />
              </span>
              <span>
                <span className="hero-dock-title">Image Compressor</span>
                <span className="hero-dock-sub">Shrink JPG, PNG &amp; WebP</span>
              </span>
            </Link>
            <Link href={getLink('/exif-stripper')} className="hero-dock-card">
              <span className="mono-icon-box" aria-hidden="true">
                <EyeOff size={18} strokeWidth={1.75} />
              </span>
              <span>
                <span className="hero-dock-title">EXIF Stripper</span>
                <span className="hero-dock-sub">Erase GPS &amp; camera metadata</span>
              </span>
            </Link>
            <Link href={getLink('/data-recovery')} className="hero-dock-card">
              <span className="mono-icon-box" aria-hidden="true">
                <HardDrive size={18} strokeWidth={1.75} />
              </span>
              <span>
                <span className="hero-dock-title">NexData Recovery</span>
                <span className="hero-dock-sub">Desktop macOS &amp; Windows</span>
              </span>
            </Link>
          </div>
        </header>
      </div>

      {/* Why offline */}
      <section id="why" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header">
            <h2>{t.whyTitle}</h2>
            <p>{t.whySubtitle}</p>
          </div>
          <div className="grid-3">
            <div className="feature-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <WifiOff size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">Offline</span>
              </div>
              <h3>{t.whyCard1Title}</h3>
              <p>{t.whyCard1Desc}</p>
            </div>
            <div className="feature-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <ShieldCheck size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">Private</span>
              </div>
              <h3>{t.whyCard2Title}</h3>
              <p>{t.whyCard2Desc}</p>
            </div>
            <div className="feature-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <Cpu size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">Fast</span>
              </div>
              <h3>{t.whyCard3Title}</h3>
              <p>{t.whyCard3Desc}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tools */}
      <section id="tools">
        <div className="container">
          <div className="section-header">
            <h2>{t.lineupTitle}</h2>
            <p>{t.lineupSubtitle}</p>
          </div>
          <div className="grid-tools">

            <div className="tool-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <HardDrive size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">Desktop</span>
              </div>
              <h3>{t.dataRecoveryTitle}</h3>
              <p>{t.dataRecoveryDesc}</p>
              <ul>
                <li>{t.dataRecoveryFeature1}</li>
                <li>{t.dataRecoveryFeature2}</li>
                <li>{t.dataRecoveryFeature3}</li>
              </ul>
              <Link href={getLink('/data-recovery')} className="btn btn-outline" style={{ width: 'fit-content' }}>
                {t.dataRecoveryCta || t.learnMore}
              </Link>
            </div>

            <div className="tool-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <FileText size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">17 Browser Tools</span>
              </div>
              <h3>{t.pdfToolkitTitle}</h3>
              <p>{t.pdfToolkitDesc}</p>
              <ul>
                <li>{t.pdfToolkitFeature1}</li>
                <li>{t.pdfToolkitFeature2}</li>
                <li>{t.pdfToolkitFeature3}</li>
              </ul>
              <Link href={getLink('/pdf-toolkit')} className="btn btn-outline" style={{ width: 'fit-content' }}>
                {t.pdfToolkitCta || t.learnMore}
              </Link>
            </div>

            <div className="tool-card">
              <div className="card-eyebrow-row">
                <span className="mono-icon-box" aria-hidden="true">
                  <ImageIcon size={18} strokeWidth={1.75} />
                </span>
                <span className="card-pill">4 Browser Tools</span>
              </div>
              <h3>{t.imageToolkitTitle}</h3>
              <p>{t.imageToolkitDesc}</p>
              <ul>
                <li>{t.imageToolkitFeature1}</li>
                <li>{t.imageToolkitFeature2}</li>
                <li>{t.imageToolkitFeature3}</li>
              </ul>
              <Link href={getLink('/image-toolkit')} className="btn btn-outline" style={{ width: 'fit-content' }}>
                {t.imageToolkitCta || t.learnMore}
              </Link>
            </div>

          </div>

          {/* Direct quick-links to core tool landing pages for fast discovery & crawl depth */}
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid var(--border)', display: 'flex', flexWrap: 'wrap', gap: '0.75rem', justifyContent: 'center' }}>
            <Link href={getLink('/pdf-toolkit/tools/merge-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.mergePdfTitle}</Link>
            <Link href={getLink('/pdf-toolkit/tools/compress-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.compressPdfTitle}</Link>
            <Link href={getLink('/pdf-toolkit/tools/split-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.splitPdfTitle}</Link>
            <Link href={getLink('/pdf-toolkit/tools/pdf-to-images')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.pdfToImagesTitle}</Link>
            <Link href={getLink('/pdf-toolkit/tools/redact-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.redactPdfTitle}</Link>
            <Link href={getLink('/pdf-toolkit/tools/sign-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.pdfToolkit.signature1Title}</Link>
            <Link href={getLink('/pdf-toolkit/tools/ocr-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.pdfToolkit.signature3Title}</Link>
            <Link href={getLink('/pdf-toolkit/tools/protect-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.pdfToolkit.security1Title}</Link>
            <Link href={getLink('/pdf-toolkit/tools/images-to-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.pdfToolkit.conversion3Title}</Link>
            <Link href={getLink('/pdf-toolkit/tools/scan-to-pdf')} className="badge" style={{ textDecoration: 'none' }}>{d.pdfToolkit.signature2Title}</Link>
            <Link href={getLink('/image-compressor')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.imageCompressTitle}</Link>
            <Link href={getLink('/image-converter')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.imageConvertTitle}</Link>
            <Link href={getLink('/image-redactor')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.imageRedactTitle}</Link>
            <Link href={getLink('/exif-stripper')} className="badge" style={{ textDecoration: 'none' }}>{d.nav.exifStripperTitle}</Link>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>{t.ctaTitle || t.whyTitle}</h2>
          <p>{t.ctaDesc || t.whySubtitle}</p>
          <div className="hero-actions">
            <Link href={getLink('/pdf-toolkit')} className="btn btn-primary">Open NexPDF Toolkit</Link>
            <Link href={getLink('/data-recovery')} className="btn btn-outline">Download NexData Recovery</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
