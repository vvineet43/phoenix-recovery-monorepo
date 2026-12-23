import Link from 'next/link';
import { TOOLS_METADATA } from '../../../../lib/pdf-tools-metadata';
import { notFound } from 'next/navigation';
import { 
  ShieldCheck, Lock, Zap, ChevronLeft, ArrowRight,
  Minimize2, Scissors, Type, ShieldAlert, FileSearch, Download, Plus, ImageIcon, FileCode, FileText, Camera,
  RefreshCw, Layers, Save
} from 'lucide-react';
import { LaunchSection } from './LaunchSection';
import { getDictionary } from '@/dictionaries';
import { locales } from '@/lib/i18n-config';
import { PDF_TOOL_GUIDES } from '@/lib/pdf-tool-guides';

const ICON_MAP = {
  'compress': Minimize2,
  'split': Scissors,
  'watermark': Type,
  'protect': Lock,
  'ocr': FileSearch,
  'redact': ShieldAlert,
  'merge': Plus,
  'images': ImageIcon,
  'html': FileCode,
  'text': FileText,
  'scan': Camera,
  'batch-upload': ImageIcon,
  'rotate': RefreshCw,
  'rearrange': Layers,
  'sign': Save,
  'page-numbers': FileText
};

export async function generateMetadata({ params }) {
  const resolvedParams = await params;
  const { lang, slug } = resolvedParams || {};
  const locale = lang || 'en';
  
  const d = await getDictionary(locale);
  const tool = d.pdfTools?.tools?.[slug];
  
  if (!tool) return {};

  return {
    title: tool.title,
    description: tool.description,
    alternates: {
      canonical: locale === 'en' ? `/pdf-toolkit/tools/${slug}` : `/${locale}/pdf-toolkit/tools/${slug}`,
      languages: {
        ...locales.reduce((acc, l) => {
          acc[l] = l === 'en' ? `/pdf-toolkit/tools/${slug}` : `/${l}/pdf-toolkit/tools/${slug}`;
          return acc;
        }, {}),
        'x-default': `/pdf-toolkit/tools/${slug}`,
      }
    },
    openGraph: {
      title: tool.title,
      description: tool.description,
      type: 'website',
      siteName: 'TheNexTools',
      locale: d.meta.layout.ogLocale,
      url: locale === 'en' ? `https://thenextools.com/pdf-toolkit/tools/${slug}` : `https://thenextools.com/${locale}/pdf-toolkit/tools/${slug}`,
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
      title: tool.title,
      description: tool.description,
      images: ['https://thenextools.com/thenextools-com-og-image.png'],
    }
  };
}

export const dynamicParams = false;

export async function generateStaticParams() {
  return Object.keys(TOOLS_METADATA).map((slug) => ({
    slug,
  }));
}

export default async function ToolSeoPage({ params }) {
  const resolvedParams = await params;
  const { lang, slug } = resolvedParams || {};
  const locale = lang || 'en';
  
  const d = await getDictionary(locale);
  const tool = d.pdfTools?.tools?.[slug];
  const s = d.pdfTools?.seoPage;

  if (!tool || !s) {
    notFound();
  }

  const originalTool = TOOLS_METADATA[slug];
  if (!originalTool) {
    notFound();
  }

  const ToolIcon = ICON_MAP[originalTool.toolParam] || FileText;
  const localizedLabel = tool.h1.toLowerCase().replace(/[.।。]+$/g, '');
  const guide = locale === 'en' ? PDF_TOOL_GUIDES[slug] : null;
  const displayName = guide?.shortName || tool.h1.replace(/[.।。]+$/g, '');

  // Helper to replace templates like {tool} and {steps}
  const t = (str, replacements = {}) => {
    let res = str;
    for (const key in replacements) {
      res = res.replace(`{${key}}`, replacements[key]);
    }
    return res;
  };

  const stepsDescStr = tool.steps ? tool.steps.map(step => `${step.title}: ${step.desc}`).join(' ') : '';

  const faqItems = guide?.faqs || [
    { q: t(s.faqQ1, { tool: localizedLabel }), a: t(s.faqA1, { steps: stepsDescStr }) },
    { q: s.faqQ2, a: s.faqA2 },
    { q: t(s.faqQ3, { tool: localizedLabel }), a: s.faqA3 },
    { q: s.faqQ4, a: s.faqA4 },
  ];

  const homeHref = locale === 'en' ? '/' : `/${locale}`;
  const toolkitHref = locale === 'en' ? '/pdf-toolkit' : `/${locale}/pdf-toolkit`;

  const allSlugs = Object.keys(TOOLS_METADATA);
  const currentIdx = allSlugs.indexOf(slug);
  const relatedSlugs = [];
  for (let offset = 1; offset <= allSlugs.length && relatedSlugs.length < 6; offset++) {
    const candidate = allSlugs[(currentIdx + offset) % allSlugs.length];
    if (candidate !== slug && d.pdfTools?.tools?.[candidate]) {
      relatedSlugs.push(candidate);
    }
  }
  const getToolHref = (targetSlug) =>
    locale === 'en' ? `/pdf-toolkit/tools/${targetSlug}` : `/${locale}/pdf-toolkit/tools/${targetSlug}`;

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": faqItems.map((item) => ({
                "@type": "Question",
                "name": item.q,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": item.a
                }
              }))
            },
            {
              "@context": "https://schema.org",
              "@type": "WebApplication",
              "name": `NexPDF ${displayName}`,
              "url": `https://thenextools.com${locale === 'en' ? '' : `/${locale}`}/pdf-toolkit/tools/${slug}`,
              "inLanguage": locale,
              "applicationCategory": "UtilityApplication",
              "operatingSystem": "All",
              "browserRequirements": "Requires HTML5 and modern JS support",
              "description": tool.description,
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
            ...(tool.steps ? [{
              "@context": "https://schema.org",
              "@type": "HowTo",
              "name": tool.howToTitle || (s.howToPrefix + localizedLabel),
              "description": tool.description,
              "inLanguage": locale,
              "step": tool.steps.map((step, idx) => ({
                "@type": "HowToStep",
                "position": idx + 1,
                "name": step.title,
                "text": step.desc
              }))
            }] : []),
            {
              "@context": "https://schema.org",
              "@type": "BreadcrumbList",
              "itemListElement": [
                {
                  "@type": "ListItem",
                  "position": 1,
                  "name": d.meta.pdfToolkit.breadcrumbHome,
                  "item": locale === 'en' ? 'https://thenextools.com/' : `https://thenextools.com/${locale}`
                },
                {
                  "@type": "ListItem",
                  "position": 2,
                  "name": "PDF Toolkit",
                  "item": `https://thenextools.com${locale === 'en' ? '' : `/${locale}`}/pdf-toolkit`
                },
                {
                  "@type": "ListItem",
                  "position": 3,
                  "name": displayName,
                  "item": `https://thenextools.com${locale === 'en' ? '' : `/${locale}`}/pdf-toolkit/tools/${slug}`
                }
              ]
            }
          ])
        }}
      />

      <div className="hero-surface">
        <header className="hero container" style={{ textAlign: 'left', alignItems: 'flex-start', display: 'flex', flexDirection: 'column', paddingBottom: '3.5rem' }}>
          <nav className="breadcrumb-nav" aria-label="Breadcrumb">
            <Link href={homeHref}>{d.meta.pdfToolkit.breadcrumbHome}</Link>
            <span aria-hidden="true">/</span>
            <Link href={toolkitHref}>PDF Toolkit</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{displayName}</span>
          </nav>
          <div className="badge" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', width: 'fit-content' }}>
            <ToolIcon size={14} /> NexPDF Toolkit
          </div>
          <h1 style={{ margin: '0 0 1.5rem 0' }}>{tool.h1}</h1>
          <p style={{ margin: '0 0 3rem 0', maxWidth: '700px', textAlign: 'left' }}>{tool.p}</p>

          <div id="tool" style={{ width: '100%', textAlign: 'left' }}>
            <LaunchSection
              toolParam={originalTool.toolParam}
              label={localizedLabel}
              translations={{
                uploadSelect: s.uploadSelect,
                uploadDrop: s.uploadDrop,
                uploadLoading: s.uploadLoading
              }}
              locale={locale}
            />
          </div>
        </header>
      </div>

      <section className="divider" style={{ padding: '5rem 0' }}>
        <div className="container">
          <div className="grid-2">
            <div className="feature-card">
              <h2 style={{ fontSize: '1.25rem', marginBottom: '1.5rem' }}>{s.keyBenefits}</h2>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {tool.features.map((feature, i) => (
                  <li key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem' }}>
                    <div style={{ color: 'var(--primary)', marginTop: '0.2rem' }}><Zap size={18} /></div>
                    <span style={{ fontSize: '0.95rem' }}>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="feature-card" style={{ background: 'var(--bg-2)' }}>
              <h2 style={{ fontSize: '1.25rem' }}>{s.localPrivate}</h2>
              <p>
                {t(s.localPrivateDesc, { tool: localizedLabel })}
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', marginTop: '1.5rem' }}>
                <div className="badge"><ShieldCheck size={14} /> {s.privateBadge}</div>
                <div className="badge"><Lock size={14} /> {s.secureBadge}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {tool.steps && (
        <section className="divider" style={{ background: 'var(--bg-2)' }}>
          <div className="container">
            <h2 style={{ textAlign: 'center', marginBottom: '2.5rem' }}>{tool.howToTitle || (s.howToPrefix + localizedLabel)}</h2>
            <div className="premium-steps-grid">
              {tool.steps.map((step, index) => (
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
      )}

      {guide && (
        <section className="divider" style={{ padding: '4.5rem 0' }}>
          <div className="container">
            <div className="grid-2">
              <div className="feature-card">
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{guide.howItWorksTitle}</h2>
                {guide.howItWorks.map((para, i) => (
                  <p key={i} style={{ marginTop: i === 0 ? 0 : '0.9rem', lineHeight: 1.7 }}>{para}</p>
                ))}
              </div>
              <div className="feature-card" style={{ background: 'var(--bg-2)' }}>
                <h2 style={{ fontSize: '1.25rem', marginBottom: '1rem' }}>{guide.useCasesTitle}</h2>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, display: 'flex', flexDirection: 'column', gap: '0.7rem', lineHeight: 1.6 }}>
                  {guide.useCases.map((item, i) => (
                    <li key={i} style={{ fontSize: '0.95rem', color: 'var(--text-muted)' }}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      )}

      <section className="divider" style={{ background: 'var(--bg-body)' }}>
        <div className="container" style={{ maxWidth: '800px' }}>
          <div className="section-header">
            <h2>{s.faqTitle}</h2>
            <p>{t(s.faqSubtitle, { tool: localizedLabel })}</p>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {faqItems.map((item, idx) => (
              <details key={idx} style={{ background: 'var(--bg-2)', padding: '1.2rem 1.5rem', borderRadius: '12px', border: '1px solid var(--border)' }}>
                <summary style={{ fontWeight: '600', cursor: 'pointer', outline: 'none', userSelect: 'none' }}>
                  {item.q}
                </summary>
                <p style={{ marginTop: '0.75rem', color: 'var(--text-muted)', lineHeight: '1.6', fontSize: '0.95rem' }}>
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="divider" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="section-header" style={{ marginBottom: '2rem' }}>
            <h2>{d.pdfToolkit?.utilitiesTitle || 'More PDF Tools'}</h2>
          </div>
          <div className="dashboard-grid">
            {relatedSlugs.map((relSlug) => {
              const relTool = d.pdfTools.tools[relSlug];
              return (
                <Link key={relSlug} href={getToolHref(relSlug)} className="dashboard-card" style={{ textDecoration: 'none' }}>
                  <div className="dashboard-card-header">
                    <div className="dashboard-card-arrow"><ArrowRight size={16} /></div>
                  </div>
                  <h3>{relTool.h1.replace(/[.।。]+$/g, '')}</h3>
                  <p>{relTool.description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <h2>{s.readyTitle}</h2>
          <p>{s.readyDesc}</p>
          <a href="#tool" className="btn btn-primary">{s.backToTool}</a>
        </div>
      </section>
    </main>
  );
}
