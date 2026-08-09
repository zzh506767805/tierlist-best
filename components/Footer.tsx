'use client';

import { useTranslations } from 'next-intl';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="border-t border-white/10 py-8 mt-16">
      <div className="max-w-6xl mx-auto px-4 text-center text-gray-500 text-sm">
        <p>{t('tagline')}</p>
        <p className="mt-2">
          <a
            href="https://englishspeakingapp.com"
            target="_blank"
            rel="noopener"
            className="text-gray-300 hover:text-white underline transition-colors"
          >
            Practice English with AI
          </a>
        </p>
        <p className="mt-2">
          &copy; {new Date().getFullYear()} TierListMaker. {t('builtWith')} Next.js
        </p>
      </div>
    </footer>
  );
}
