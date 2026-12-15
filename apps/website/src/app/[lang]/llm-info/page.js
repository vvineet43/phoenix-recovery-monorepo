import { locales, defaultLocale } from '@/lib/i18n-config';
import LlmInfoPage, { generateMetadata as sharedGenerateMetadata } from '@/app/llm-info/page';

export const dynamicParams = false;

export async function generateMetadata({ params }) {
  const base = await sharedGenerateMetadata({ params });
  return {
    ...base,
    alternates: {
      canonical: '/llm-info',
    },
    robots: {
      index: false,
      follow: true,
    },
  };
}

export async function generateStaticParams() {
  return locales
    .filter((l) => l !== defaultLocale)
    .map((lang) => ({ lang }));
}

export default LlmInfoPage;
