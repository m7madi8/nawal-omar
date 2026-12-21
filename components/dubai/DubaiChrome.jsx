'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { renderSiteFooter, renderSiteHeader, SITE_BOOT_SCRIPT, SITE_FONT_STYLES, SITE_STYLES } from '@/lib/siteChrome';

export default function DubaiChrome({ children }) {
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;
    root.lang = 'ar';
    root.dir = 'rtl';
    body.classList.add('dx-page');
    root.classList.add('dx-no-scroll-rail');

    SITE_FONT_STYLES.concat(SITE_STYLES).forEach((href) => {
      if (document.querySelector(`link[href="${href}"]`)) return;
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = href;
      document.head.appendChild(link);
    });

    markDubaiFontsReady();

    return () => {
      body.classList.remove('dx-page', 'dx-has-header');
      root.classList.remove('dx-no-scroll-rail');
    };
  }, []);

  return (
    <>
      <header className="dx-site-header-wrap">
        <div dangerouslySetInnerHTML={{ __html: renderSiteHeader('retreats') }} />
      </header>
      {children}
      <div dangerouslySetInnerHTML={{ __html: renderSiteFooter() }} />
      <Script id="dubai-site-boot" strategy="afterInteractive">
        {`${SITE_BOOT_SCRIPT}
(function(){
  try {
    var lang = 'ar';
    document.documentElement.setAttribute('lang', lang);
    document.documentElement.setAttribute('dir', 'rtl');
    localStorage.setItem('nawal-lang', lang);
  } catch (e) {}
})();`}
      </Script>
    </>
  );
}

function markDubaiFontsReady() {
  document.body.classList.add('dx-fonts-ready');
}