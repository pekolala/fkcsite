import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'フジタ家庭教師センター | 三条・燕・加茂エリア専門 プロ家庭教師',
  description: '三条・燕・加茂エリア専門のプロ家庭教師。小学生から高校生、既卒、不登校まで対応。志望校合格と成績アップを全力サポート。',
  alternates: {
    canonical: 'https://www.fujita-kc.com',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'フジタ家庭教師センター | 三条・燕・加茂エリア専門 プロ家庭教師',
    description: '三条・燕・加茂エリア専門のプロ家庭教師。志望校合格と成績アップを全力サポート。',
    url: 'https://www.fujita-kc.com',
    siteName: 'フジタ家庭教師センター',
    images: [
      {
        url: 'https://www.fujita-kc.com/ogp.webp',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'フジタ家庭教師センター | 三条・燕・加茂エリア専門 プロ家庭教師',
    description: '三条・燕・加茂エリア専門のプロ家庭教師。志望校合格と成績アップを全力サポート。',
    images: ['https://www.fujita-kc.com/ogp.webp'],
  },
  verification: {
    google: 'xnIKK9RpddKv4GTgciPJwkPjyIlMyYcIKXmT2ntu8V4',
  },
};

export default function Page() {
  const filePath = path.join(process.cwd(), 'src', 'app', 'source_index.source.html');
  const content = fs.readFileSync(filePath, 'utf-8');

  // Extract body content
  const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : content;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'フジタ家庭教師センター',
    description: '三条・燕・加茂エリア専門のプロ家庭教師。小学生から高校生、既卒、不登校まで対応。志望校合格と成績アップを全力サポート。',
    image: 'https://www.fujita-kc.com/ogp.webp',
    logo: 'https://www.fujita-kc.com/logo.webp',
    '@id': 'https://www.fujita-kc.com',
    url: 'https://www.fujita-kc.com',
    telephone: '0120-77-8635',
    email: 'fujita.kc@gmail.com',
    address: {
      '@type': 'PostalAddress',
      postalCode: '959-1214',
      addressRegion: '新潟県',
      addressLocality: '燕市',
      streetAddress: '新生町102',
      addressCountry: 'JP',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: 37.689394,
      longitude: 138.957448,
    },
    areaServed: [
      { '@type': 'City', name: '燕市' },
      { '@type': 'City', name: '三条市' },
      { '@type': 'City', name: '加茂市' },
    ],
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '10:00',
      closes: '21:00',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
