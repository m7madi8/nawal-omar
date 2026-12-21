'use client';

import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { DUBAI_SECTION_NAV } from '@/lib/dubai/sectionNav';

export default function DubaiAccess() {
  const { skipToMain, sectionNav } = c.a11y;

  return (
    <>
      <a href="#dx-main" className="dx-skip" data-dx-skip aria-label={skipToMain}>
        <span className="dx-skip__icon" aria-hidden="true">
          ↓
        </span>
      </a>
      <div className="dx-progress" aria-hidden="true">
        <span className="dx-progress__fill" data-dx-progress />
      </div>
      <nav className="dx-dot-rail" aria-label={sectionNav}>
        <ul>
          {DUBAI_SECTION_NAV.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                className="dx-dot-rail__dot"
                data-dx-nav-dot={id}
                title={label}
              >
                <span className="visually-hidden">{label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}