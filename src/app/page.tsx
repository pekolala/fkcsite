import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'フジタ家庭教師センター | 燕市・三条市・加茂市のプロ家庭教師（営業なし・無料体験）',
  description:
    '新潟県燕市・三条市・加茂市（県央エリア）専門のプロ家庭教師。小学生・中学生・高校生・既卒生・不登校まで1対1で丁寧に指導。営業マン同行なし、高額教材の販売なし、入会金・交通費0円。実際の先生が伺う無料体験授業から始められます。',
  keywords: [
    '燕市 家庭教師',
    '三条市 家庭教師',
    '加茂市 家庭教師',
    '県央 家庭教師',
    '新潟 プロ家庭教師',
    '不登校 家庭教師 燕 三条',
    '高校受験 定期テスト対策',
    'フジタ家庭教師センター',
  ],
  alternates: {
    canonical: 'https://www.fujita-kc.com',
  },
  icons: {
    icon: '/favicon.png',
    shortcut: '/favicon.png',
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'フジタ家庭教師センター | 燕市・三条市・加茂市のプロ家庭教師',
    description:
      '燕・三条・加茂エリア専門のプロ家庭教師。営業マン同行なし・高額教材販売なし・入会金0円。実際の先生が伺う無料体験授業で相性を確認できます。',
    url: 'https://www.fujita-kc.com',
    siteName: 'フジタ家庭教師センター',
    images: [
      {
        url: 'https://www.fujita-kc.com/ogp.webp',
        width: 1200,
        height: 630,
        alt: 'フジタ家庭教師センター（燕・三条・加茂エリア専門プロ家庭教師）',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'フジタ家庭教師センター | 燕市・三条市・加茂市のプロ家庭教師',
    description:
      '営業マン同行なし・高額教材販売なし。燕・三条・加茂エリアで小学生から高校生・不登校まで丁寧に指導するプロ家庭教師。',
    images: ['https://www.fujita-kc.com/ogp.webp'],
  },
  verification: {
    google: 'xnIKK9RpddKv4GTgciPJwkPjyIlMyYcIKXmT2ntu8V4',
  },
};

export default function Page() {
  const filePath = path.join(process.cwd(), 'src', 'app', 'source_index.source.html');
  const content = fs.readFileSync(filePath, 'utf-8');

  const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : content;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'EducationalOrganization'],
        '@id': 'https://www.fujita-kc.com/#organization',
        name: 'フジタ家庭教師センター',
        description:
          '新潟県燕市・三条市・加茂市（県央エリア）専門のプロ家庭教師。小学生・中学生・高校生・既卒生・不登校まで対応。営業マン同行なし・高額教材販売なし・入会金・交通費0円。',
        image: 'https://www.fujita-kc.com/ogp.webp',
        logo: 'https://www.fujita-kc.com/logo.webp',
        url: 'https://www.fujita-kc.com',
        telephone: '0120-77-8635',
        email: 'fujita.kc@gmail.com',
        priceRange: '¥¥',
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
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: '家庭教師指導コース',
          itemListElement: [
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '小学生向けプロ家庭教師指導' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '中学生向け定期テスト・高校受験指導' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '高校生向け評定・留年対策・大学受験指導' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '既卒生向け大学受験個別指導' } },
            { '@type': 'Offer', itemOffered: { '@type': 'Service', name: '不登校生向け在宅学習サポート' } },
          ],
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: '体験授業は本当に無料ですか？あとから勧誘されませんか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい、完全無料です。体験授業が終わりましたら先生はそのまま失礼いたします。後日あらためてご意向をお伺いしますが、お断りいただいてもまったく問題ありません。',
            },
          },
          {
            '@type': 'Question',
            name: '交通費や教材費など、月謝以外にかかる費用はありますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '入会金・交通費・年会費・高額教材費などは一切いただいておりません。学校の教科書やワークなど、今お使いの教材を中心に指導いたします。',
            },
          },
          {
            '@type': 'Question',
            name: '不登校で学校に行けていないのですが、指導してもらえますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい、対応しております。不登校のお子さまを多く担当してきた先生が在籍していますので、お子さまの体調や気持ちのペースに合わせて無理なく進めます。',
            },
          },
          {
            '@type': 'Question',
            name: 'もし先生との相性が合わなかった場合、交代はできますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい、無料で交代できます。家庭教師は先生との相性が一番大切ですので、気になることがあれば遠慮なくお知らせください。',
            },
          },
          {
            '@type': 'Question',
            name: 'テスト前や受験直前だけ、授業回数を増やすことはできますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい、可能です。定期テスト前や長期休み、受験前など、ご希望に合わせて回数や日程を柔軟に調整できます。',
            },
          },
          {
            '@type': 'Question',
            name: '共働きで親が仕事で不在の時間帯でもお願いできますか？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'はい、大丈夫です。保護者様がご不在の時間帯でも対応可能ですので、ご希望の曜日・時間をお気軽にご相談ください。',
            },
          },
        ],
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
