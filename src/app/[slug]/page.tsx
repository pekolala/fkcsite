import fs from 'fs';
import path from 'path';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const { slug } = params;
  const cleanSlug = slug.endsWith('.html') ? slug.slice(0, -5) : slug;
  const filePath = path.join(process.cwd(), 'src', 'app', `${cleanSlug}.source.html`);

  if (!fs.existsSync(filePath)) {
    return { title: 'ページが見つかりません | フジタ家庭教師センター' };
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
  const rawTitle = titleMatch ? titleMatch[1].trim() : 'フジタ家庭教師センター';
  const fullTitle = rawTitle.includes('フジタ家庭教師センター')
    ? rawTitle
    : `${rawTitle} | フジタ家庭教師センター`;

  const descMatch = content.match(/<meta name="description" content="([^"]*)"/i);
  const description = descMatch
    ? descMatch[1]
    : '燕市・三条市・加茂市専門のプロ家庭教師、フジタ家庭教師センターの案内ページです。';

  return {
    title: fullTitle,
    description,
    alternates: {
      canonical: `https://www.fujita-kc.com/${cleanSlug}`,
    },
    icons: {
      icon: '/favicon.png',
      shortcut: '/favicon.png',
      apple: '/apple-touch-icon.png',
    },
    openGraph: {
      title: fullTitle,
      description,
      url: `https://www.fujita-kc.com/${cleanSlug}`,
      siteName: 'フジタ家庭教師センター',
      images: [
        {
          url: 'https://www.fujita-kc.com/ogp.webp',
          width: 1200,
          height: 630,
        },
      ],
      locale: 'ja_JP',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: ['https://www.fujita-kc.com/ogp.webp'],
    },
  };
}

export async function generateStaticParams() {
  const dir = path.join(process.cwd(), 'src', 'app');
  const files = fs.readdirSync(dir);

  return files
    .filter(f => f.endsWith('.source.html') && f !== 'source_index.source.html')
    .map(f => ({
      slug: f.replace('.source.html', ''),
    }));
}

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = params;
  const cleanSlug = slug.endsWith('.html') ? slug.slice(0, -5) : slug;
  const filePath = path.join(process.cwd(), 'src', 'app', `${cleanSlug}.source.html`);

  if (!fs.existsSync(filePath)) {
    return <div>Page not found</div>;
  }

  const content = fs.readFileSync(filePath, 'utf-8');
  const titleMatch = content.match(/<title>([\s\S]*?)<\/title>/i);
  const pageTitle = titleMatch ? titleMatch[1].trim() : cleanSlug;
  const descMatch = content.match(/<meta name="description" content="([^"]*)"/i);
  const description = descMatch ? descMatch[1] : '';

  const bodyMatch = content.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const bodyHtml = bodyMatch ? bodyMatch[1] : content;

  const isColumnArticle = cleanSlug.startsWith('column_');
  const breadcrumbItems = [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'トップページ',
      item: 'https://www.fujita-kc.com',
    },
    ...(isColumnArticle
      ? [
          {
            '@type': 'ListItem',
            position: 2,
            name: '勉強法コラム一覧',
            item: 'https://www.fujita-kc.com/column',
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: pageTitle,
            item: `https://www.fujita-kc.com/${cleanSlug}`,
          },
        ]
      : [
          {
            '@type': 'ListItem',
            position: 2,
            name: pageTitle,
            item: `https://www.fujita-kc.com/${cleanSlug}`,
          },
        ]),
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: breadcrumbItems,
      },
      ...(isColumnArticle
        ? [
            {
              '@type': 'Article',
              headline: pageTitle,
              description,
              author: {
                '@type': 'Organization',
                name: 'フジタ家庭教師センター',
              },
              publisher: {
                '@type': 'Organization',
                name: 'フジタ家庭教師センター',
                logo: {
                  '@type': 'ImageObject',
                  url: 'https://www.fujita-kc.com/logo.webp',
                },
              },
              mainEntityOfPage: `https://www.fujita-kc.com/${cleanSlug}`,
            },
          ]
        : []),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="column-container" dangerouslySetInnerHTML={{ __html: bodyHtml }} />
    </>
  );
}
