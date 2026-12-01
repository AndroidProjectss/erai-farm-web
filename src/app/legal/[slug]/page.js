import LegalDocumentView from '@/components/LegalDocumentView';
import { getLegalDocument } from '@/content/legal';
import { legalNav } from '@/content/legalNav';
import { cookies } from 'next/headers';
import { notFound } from 'next/navigation';

export function generateStaticParams() {
  return legalNav.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) return {};

  const cookieStore = await cookies();
  const locale = cookieStore.get('locale')?.value === 'kg' ? 'kg' : 'ru';

  return {
    title: doc.nav[locale],
    description: doc.description[locale],
    alternates: { canonical: doc.href },
    openGraph: {
      title: doc.nav[locale],
      description: doc.description[locale],
      url: doc.href,
      locale: locale === 'kg' ? 'ky_KG' : 'ru_RU',
    },
  };
}

export default async function LegalDocumentPage({ params }) {
  const { slug } = await params;
  const doc = getLegalDocument(slug);
  if (!doc) notFound();

  return <LegalDocumentView doc={doc} />;
}
