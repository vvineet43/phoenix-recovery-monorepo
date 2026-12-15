import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';
import { locales } from '@/lib/i18n-config';

export const metadata = {
  title: 'Refund Policy | TheNexTools',
  description: 'Our refund policy for NexData Recovery Pro and other paid software. Learn how to request a refund and what is covered.',
  alternates: {
    canonical: '/refund-policy',
    languages: {
      ...locales.reduce((acc, l) => {
        acc[l] = l === 'en' ? '/refund-policy' : `/${l}/refund-policy`;
        return acc;
      }, {}),
      'x-default': '/refund-policy',
    }
  },
  openGraph: {
    title: 'Refund Policy | TheNexTools',
    description: 'Our refund policy for NexData Recovery Pro and other paid software. Learn how to request a refund and what is covered.',
    type: 'website',
    siteName: 'TheNexTools',
    locale: 'en_US',
    url: 'https://thenextools.com/refund-policy',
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
    title: 'Refund Policy | TheNexTools',
    description: 'Our refund policy for NexData Recovery Pro and other paid software. Learn how to request a refund and what is covered.',
    images: ['https://thenextools.com/thenextools-com-og-image.png'],
  }
};

export default function RefundPolicyPage() {
  return (
    <>
      

      <main className="container" style={{ paddingTop: 'calc(var(--nav-h) + 4rem)', paddingBottom: '6rem', maxWidth: '800px' }}>
        <header style={{ marginBottom: '3rem' }}>
          <h1>Refund policy</h1>
          <p className="text-muted">Last Updated: May 20, 2026</p>
        </header>

        <section className="text-content" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Overview</h2>
            <p>If NexData Recovery Pro isn&apos;t working properly on your system, you can request a full refund when your purchase meets the conditions below.</p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Refund eligibility</h2>
            <p>All 3 conditions below must be met to qualify for a refund:</p>
            <ol style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
              <li>You submit the refund request within 10 days of the original purchase date.</li>
              <li>You include clear evidence showing the malfunction, such as a screenshot or screen recording of the error or crash.</li>
              <li>The failure stems from a reproducible software defect rather than an inherent hardware or data-recovery limit listed below.</li>
            </ol>
          </div>

          <div style={{ background: 'var(--bg-2)', border: '1px solid var(--border)', borderRadius: '12px', padding: '2rem' }}>
            <h2 style={{ fontSize: '1.25rem', color: 'var(--text)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <span className="mono-icon-box" style={{ width: '32px', height: '32px' }}><AlertTriangle size={16} /></span> What is not eligible for a refund
            </h2>
            <p style={{ marginBottom: '1rem' }}>Recovery depends on the physical state of your drive, so the scenarios below are hardware or media limits rather than software defects:</p>
            <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li>Overwritten sectors cannot be recovered by any software once new data has replaced the deleted blocks.</li>
              <li>Physically damaged storage devices with head crashes, water damage, or burned circuitry require cleanroom hardware recovery rather than software.</li>
              <li>Heavily fragmented large files such as videos may carve partially without full playback integrity due to non-contiguous storage.</li>
              <li>Encrypted drives locked by BitLocker, FileVault, or APFS cannot be decrypted without the original password or recovery key.</li>
              <li>Solid-state drives with TRIM enabled erase deleted blocks permanently at the controller level before scanning can read them.</li>
              <li>Rare or proprietary binary file formats outside supported signatures may not carve completely.</li>
              <li>Partial recovery of intact files alongside corrupted fragments is normal behavior on damaged drives rather than a bug.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>How to request a refund</h2>
            <p>Follow these 4 steps to submit your refund request:</p>
            <ol style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
              <li>Email <a href="mailto:contact@thenextools.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>contact@thenextools.com</a> with the subject line &quot;Refund Request: NexData Recovery Pro&quot;.</li>
              <li>Include your order confirmation email or license key for verification.</li>
              <li>Attach a screenshot or screen recording clearly showing the issue you experienced.</li>
              <li>Briefly describe the steps that led to the malfunction.</li>
            </ol>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Processing time</h2>
            <p>Our team reviews every refund request within 3 business days. Approved refunds return to your original payment method within 5–10 business days depending on your bank or payment provider.</p>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Important notes</h2>
            <p>Keep these policy rules in mind before purchasing a Pro license:</p>
            <ul style={{ paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', marginTop: '1rem' }}>
              <li>Refund requests sent more than 10 days after purchase cannot be honored.</li>
              <li>Use the free version first for unlimited scans and full file previews so you can confirm recoverability before buying.</li>
              <li>Your license key is deactivated automatically once a refund is approved.</li>
            </ul>
          </div>

          <div>
            <h2 style={{ fontSize: '1.25rem' }}>Contact</h2>
            <p>For any questions about this policy, reach out to us at <a href="mailto:contact@thenextools.com" style={{ color: 'var(--primary)', fontWeight: 600 }}>contact@thenextools.com</a>.</p>
          </div>

        </section>
      </main>
    </>
  );
}
