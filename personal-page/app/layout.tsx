import type { Metadata } from 'next';
import './globals.css';
import './theme.css';
import { initializeTheme } from './theme';

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Mingfei Guo',
  url: 'https://guoriyue.github.io/',
  image: 'https://guoriyue.github.io/portrait.jpg',
  jobTitle: 'Software Engineer',
  worksFor: { '@type': 'Organization', name: 'NVIDIA' },
  alumniOf: [
    { '@type': 'CollegeOrUniversity', name: 'Stanford University' },
    { '@type': 'CollegeOrUniversity', name: 'Peking University' },
  ],
  sameAs: [
    'https://github.com/guoriyue',
    'https://www.linkedin.com/in/mingfeiguo',
    'https://x.com/MingfeiGuo',
    'https://scholar.google.com/citations?user=I6LEm6YAAAAJ',
  ],
};

const siteDescription =
  'I build 3D reconstruction tools at NVIDIA. These are my projects and notes on video generation, GPU kernels, and small apps.';

export const metadata: Metadata = {
  metadataBase: new URL('https://guoriyue.github.io'),
  alternates: { canonical: '/' },
  icons: {
    icon: [
      {
        url: '/favicon-border-collie-32.png',
        sizes: '32x32',
        type: 'image/png',
      },
      {
        url: '/favicon-border-collie.svg',
        sizes: 'any',
        type: 'image/svg+xml',
      },
    ],
    shortcut: '/favicon-border-collie.svg',
    apple: { url: '/apple-touch-icon.png', sizes: '180x180' },
  },
  manifest: '/site.webmanifest',
  openGraph: {
    type: 'website',
    title: 'Mingfei Guo',
    description: siteDescription,
    url: 'https://guoriyue.github.io',
    images: [
      {
        url: 'https://guoriyue.github.io/og.png',
        width: 1730,
        height: 909,
        alt: 'Mingfei Guo — Software Engineer at NVIDIA.',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    creator: '@MingfeiGuo',
    title: 'Mingfei Guo',
    description: siteDescription,
    images: ['https://guoriyue.github.io/og.png'],
  },
  title: 'Mingfei Guo — Software Engineer at NVIDIA',
  description: siteDescription,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <head>
        <meta name="renderer" content="webkit" />
        <meta name="color-scheme" content="dark light" />
        <script
          id="site-theme"
          dangerouslySetInnerHTML={{ __html: `(${initializeTheme.toString()})();` }}
        />
        <script
          id="browser-compat"
          dangerouslySetInnerHTML={{
            // The router calls this before React mounts. Keep the fallback
            // synchronous so older Chromium does not discard the rendered page.
            __html: `if (!Object.hasOwn) {
  Object.defineProperty(Object, 'hasOwn', {
    configurable: true,
    writable: true,
    value: function (object, key) {
      return Object.prototype.hasOwnProperty.call(object, key);
    }
  });
}`,
          }}
        />
      </head>
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
        />
      </body>
    </html>
  );
}
