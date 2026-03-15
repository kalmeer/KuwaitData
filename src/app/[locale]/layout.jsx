import {NextIntlClientProvider} from 'next-intl';
import {getMessages} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {ThemeProvider} from 'next-themes';
import {Inter, Tajawal} from 'next/font/google';
import {routing} from '@/i18n/routing';
import '../globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['200', '300', '400', '500', '700', '800'],
  variable: '--font-tajawal',
  display: 'swap',
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export const metadata = {
  title: 'KuwaitData — Kuwait Statistics Portal',
  description: 'Explore Kuwait\'s data: population, housing, areas, markets, restaurants, and more.',
};

export default async function LocaleLayout({children, params}) {
  const {locale} = await params;

  if (!routing.locales.includes(locale)) {
    notFound();
  }

  const messages = await getMessages();

  const fontClass = locale === 'ar'
    ? `${tajawal.variable} ${inter.variable}`
    : `${inter.variable} ${tajawal.variable}`;

  const fontFamily = locale === 'ar' ? 'font-tajawal' : 'font-inter';

  return (
    <html lang={locale} dir={locale === 'ar' ? 'rtl' : 'ltr'} suppressHydrationWarning>
      <body className={`${fontClass} ${fontFamily} antialiased bg-white dark:bg-dark-navy text-gray-900 dark:text-gray-100`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <NextIntlClientProvider messages={messages}>
            {children}
          </NextIntlClientProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
