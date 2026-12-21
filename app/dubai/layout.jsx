import '@/app/globals.css';
import '@fontsource/aref-ruqaa/arabic-400.css';
import '@fontsource/aref-ruqaa/arabic-700.css';
import '@fontsource/cormorant-garamond/latin-400.css';
import '@fontsource/cormorant-garamond/latin-600.css';
import { SITE_FONT_STYLES, SITE_STYLES } from '@/lib/siteChrome';

const SITE_CHROME_CSS = [...new Set([...SITE_FONT_STYLES.filter((h) => h.startsWith('/')), ...SITE_STYLES])];

export default function DubaiLayout({ children }) {
  return (
    <div className="dx-font-root">
      {SITE_CHROME_CSS.map((href) => (
        <link key={href} rel="stylesheet" href={href} precedence="default" />
      ))}
      <link rel="stylesheet" href="/css/dubai-retreat.css" precedence="default" />
      <link rel="stylesheet" href="/css/dubai-closing-register.css" precedence="default" />
      <link
        rel="preload"
        as="image"
        href="/media/dubai/luxeglamp-umm-al-quwain-luxa-terra-16x9-2400.avif"
        type="image/avif"
      />
      {children}
    </div>
  );
}