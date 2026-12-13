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
        <nav className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-2" aria-label="More projects from the same maker">
          <a href="https://dragbikeguide.com/" target="_blank" rel="noopener" className="text-gray-300 hover:text-white underline transition-colors">Drag Bike Guide</a>
          <a href="https://sculta.org/" className="text-gray-300 hover:text-white underline transition-colors">Sculta Studio — browser 3D modeling</a>
          <a href="https://dirttown.net/" className="text-gray-300 hover:text-white underline transition-colors">Dirt Town — browser excavator game</a>
          <a href="https://picunblur.com/" target="_blank" rel="noopener" className="text-gray-300 hover:text-white underline transition-colors">PicUnblur</a>
        </nav>
        <p className="mt-2">
          &copy; {new Date().getFullYear()} TierListMaker. {t('builtWith')} Next.js
        </p>
      </div>
    </footer>
  );
}
