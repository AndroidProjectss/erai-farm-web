import LegalHub from '@/components/LegalHub';
import { getLegalDocuments } from '@/content/legal';
import { cookies } from 'next/headers';

const hubSeo = {
  ru: {
    title: 'Документы приложения ЭрайФарм',
    description:
      'Политика конфиденциальности, пользовательское соглашение, публичная оферта и согласия на обработку данных мобильного приложения ЭрайФарм.',
    ogLocale: 'ru_RU',
  },
  kg: {
    title: 'ЭрайФарм тиркемесинин документтери',
    description:
      'ЭрайФарм мобилдик тиркемесинин купуялуулук саясаты, колдонуучулук макулдашуусу, ачык офертасы жана маалыматты иштетүүгө макулдуктары.',
    ogLocale: 'ky_KG',
  },
};

export async function generateMetadata() {
  const cookieStore = await cookies();
  const locale = cookieStore.get('locale')?.value === 'kg' ? 'kg' : 'ru';
  const seo = hubSeo[locale];

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: '/legal' },
    openGraph: {
      title: seo.title,
      description: seo.description,
      locale: seo.ogLocale,
      url: '/legal',
    },
  };
}

export default function LegalPage() {
  const cards = getLegalDocuments().map(({ slug, href, nav, description }) => ({
    slug,
    href,
    nav,
    description,
  }));

  return <LegalHub cards={cards} />;
}
