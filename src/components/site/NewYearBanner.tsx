// ─── NEW YEAR 2027 BANNER — TEMPORARY ────────────────────────────────────────
// Goes live 1 January 2027, comes down 1 February 2027.
//
// To remove it (one block, nothing else on the page changes):
//   1. delete this file: src/components/site/NewYearBanner.tsx
//   2. delete these two lines in src/pages/HomePage.tsx:
//        import { NewYearBanner } from '../components/site/NewYearBanner';
//        <NewYearBanner />
//   3. delete the two images:
//        src/assets/images/ny2027-white-palace-1080.webp
//        src/assets/images/ny2027-white-palace-720.webp
// No other page, component, stylesheet or data file uses it.
// ─────────────────────────────────────────────────────────────────────────────

import React from 'react';
import banner1080 from '../../assets/images/ny2027-white-palace-1080.webp';
import banner720 from '../../assets/images/ny2027-white-palace-720.webp';

const ALT = 'وايت بالاس للسياحة — سنة كلها سفر 2027: حج وعمرة وطيران وتأشيرات';

export const NewYearBanner: React.FC = () => (
  <section aria-label="رأس السنة 2027" className="bg-[#FBF6EE] pt-9 pb-1 lg:pt-12 lg:pb-2">
    <div className="mx-auto w-full max-w-[800px] sm:px-8">
      <img
        src={banner1080}
        srcSet={`${banner720} 720w, ${banner1080} 1080w`}
        sizes="(min-width: 800px) 736px, 100vw"
        width={1080}
        height={1080}
        alt={ALT}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full rounded-none sm:rounded-[18px]"
      />
    </div>
  </section>
);
