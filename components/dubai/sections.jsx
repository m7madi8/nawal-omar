import { DUBAI_CONTENT as c } from '@/lib/dubai/content';
import { DUBAI_IMAGES } from '@/lib/dubai/images';
import DubaiImage from '@/components/dubai/DubaiImage';
import DubaiGallery from '@/components/dubai/DubaiGallery';
import DubaiReels from '@/components/dubai/DubaiReels';
import DubaiClosingForm from '@/components/dubai/DubaiClosingForm';

function InstagramGlyph() {
  return (
    <svg className="dx-host__ig-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M7.2 3h9.6A4.2 4.2 0 0 1 21 7.2v9.6a4.2 4.2 0 0 1-4.2 4.2H7.2A4.2 4.2 0 0 1 3 16.8V7.2A4.2 4.2 0 0 1 7.2 3zm0 1.6A2.6 2.6 0 0 0 4.6 7.2v9.6a2.6 2.6 0 0 0 2.6 2.6h9.6a2.6 2.6 0 0 0 2.6-2.6V7.2a2.6 2.6 0 0 0-2.6-2.6H7.2zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8zm0 1.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8zM17.15 6.35a1.05 1.05 0 1 1 0 2.1 1.05 1.05 0 0 1 0-2.1z"
      />
    </svg>
  );
}

export function HeroSection() {
  const h = c.hero;
  return (
    <section className="dx-scene dx-hero" id="dx-hero" aria-labelledby="dx-hero-ar" data-dx-section>
      <div className="dx-hero__stage">
        <div className="dx-hero__media dx-img-grade">
          <DubaiImage
            slot={DUBAI_IMAGES.heroAerialDomes}
            alt=""
            priority
            layout="fill"
            fit="cover"
            sizes="100vw"
            className="dx-hero__img"
            objectPosition="50% 40%"
          />
        </div>
        <div className="dx-hero__vignette" aria-hidden="true" />
        <div className="dx-hero__fade" aria-hidden="true" />
      </div>
      <div className="dx-hero__copy">
        <div className="dx-hero__plinth">
          <div className="dx-hero__titles">
            <p className="dx-display-latin dx-hero__latin" lang="en">
              {h.latinTitle}
            </p>
            <h1 id="dx-hero-ar" className="dx-display-ar dx-hero__ar">
              {h.arabicTitle}
            </h1>
          </div>
          <div className="dx-hero__intro">
            <p className="dx-hero__sub">{h.subtitle}</p>
            <p className="dx-hero__keywords">{h.keywords}</p>
          </div>
          <div className="dx-hero__details">
            <div className="dx-hairline dx-hero-hairline" aria-hidden="true" />
            <div className="dx-hero__meta-group">
              <p className="dx-hero__meta">{h.dates}</p>
              <p className="dx-hero__meta" lang="en" dir="ltr">
                {h.location}
              </p>
              <p className="dx-hero__meta dx-hero__meta--hosts">{h.hostsLine}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function InvitationSection() {
  const v = c.invitation;
  return (
    <section className="dx-scene dx-scene--cream dx-invite" id="dx-invite" aria-labelledby="dx-invite-head">
      <div className="dx-scene__inner dx-invite__inner">
        <figure className="dx-invite__figure" data-dx-invite-stage>
          <div className="dx-invite__media dx-media-frame dx-media-frame--lift" data-dx-invite-media>
            <DubaiImage
              slot={DUBAI_IMAGES.deckPoolDaybed}
              alt=""
              sizes="(max-width: 767px) 94vw, 44vw"
              className="dx-invite__img"
            />
          </div>
          <p className="dx-invite__shutter dx-invite__shutter--top" aria-hidden="true" data-dx-invite-shutter="top" />
          <p className="dx-invite__shutter dx-invite__shutter--bottom" aria-hidden="true" data-dx-invite-shutter="bottom" />
        </figure>
        <div className="dx-invite__copy">
          <h2 id="dx-invite-head" className="dx-invite__head dx-invite-reveal">
            {v.headline}
          </h2>
          <p className="dx-invite__questions dx-invite-reveal">{v.questions}</p>
          <p className="dx-invite__body dx-invite-reveal">{v.bodyP1}</p>
          <blockquote className="dx-invite__quote dx-invite-reveal">
            <span className="dx-hairline" aria-hidden="true" />
            {v.bodyP2}
          </blockquote>
        </div>
      </div>
    </section>
  );
}

export function PlaceSection() {
  const p = c.place;
  const s = c.slowDown;
  return (
    <>
      <section className="dx-scene dx-scene--dark dx-place-dark" id="dx-venue" aria-labelledby="dx-venue-latin">
        <div className="dx-scene__inner">
          <h2 id="dx-venue-latin" className="dx-display-latin dx-place-dark__latin dx-reveal" lang="en">
            {p.latinVenue}
          </h2>
          <div className="dx-place-dark__media dx-media-frame dx-reveal">
            <DubaiImage slot={DUBAI_IMAGES.domeSunset} alt="" sizes="(max-width:900px) 92vw, 1000px" />
          </div>
          <h3 className="dx-place-dark__head dx-reveal">{p.venueHeadline}</h3>
          <p className="dx-reveal">{p.venueBody}</p>
          <p className="dx-reveal">{p.venueClosing}</p>
        </div>
      </section>
      <section className="dx-scene dx-scene--cream" id="dx-gallery" aria-labelledby="dx-slow-head">
        <div className="dx-scene__inner">
          <h2 id="dx-slow-head" className="dx-slow__head dx-reveal">
            {s.headline}
          </h2>
          <p className="dx-body dx-reveal">{s.body}</p>
        </div>
        <div className="dx-gallery-wrap">
          <DubaiGallery />
        </div>
      </section>
    </>
  );
}

export function ReelsSection() {
  const r = c.reels;
  return (
    <section className="dx-scene dx-scene--dark dx-reels" id="dx-reels" aria-labelledby="dx-reels-title">
      <div className="dx-scene__inner dx-reels__inner">
        <header className="dx-reels__header">
          <p className="dx-reels__kicker dx-reveal">{r.kicker}</p>
          <h2 id="dx-reels-title" className="dx-reels__title dx-reveal">
            {r.title}
          </h2>
          <p className="dx-reels__hint dx-reveal">{r.hint}</p>
        </header>
        <DubaiReels />
      </div>
    </section>
  );
}

export function HostsSection() {
  const h = c.hosts;
  return (
    <section className="dx-scene dx-scene--dark" id="dx-hosts" aria-labelledby="dx-hosts-head">
      <div className="dx-scene__inner">
        <h2 id="dx-hosts-head" className="dx-hosts__head dx-reveal">
          {h.headline}
        </h2>
        <div className="dx-hosts__grid">
          <article className="dx-host dx-reveal">
            <div className="dx-host__portrait">
              <DubaiImage
                slot={DUBAI_IMAGES.batoul}
                alt={h.batoul.name}
                layout="fill"
                fit="cover"
                sizes="(max-width: 899px) 72vw, 280px"
                objectPosition="50% 12%"
              />
            </div>
            <h3 className="dx-host__name">{h.batoul.name}</h3>
            <p className="dx-host__bio">{h.batoul.bio}</p>
            <p className="dx-host__role">{h.batoul.role}</p>
            <a
              className="dx-host__ig"
              href={h.batoul.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.a11y.hostInstagram} — ${h.batoul.name}`}
            >
              <InstagramGlyph />
              <span className="dx-host__ig-label" lang="en">
                Instagram
              </span>
            </a>
          </article>
          <article className="dx-host dx-reveal">
            <div className="dx-host__portrait">
              <DubaiImage
                slot={DUBAI_IMAGES.nawal}
                alt={h.nawal.name}
                layout="fill"
                fit="cover"
                sizes="(max-width: 899px) 72vw, 280px"
                objectPosition="50% 10%"
              />
            </div>
            <h3 className="dx-host__name">{h.nawal.name}</h3>
            <p className="dx-host__bio">{h.nawal.bio}</p>
            <p className="dx-host__role">{h.nawal.role}</p>
            <a
              className="dx-host__ig"
              href={h.nawal.instagramHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${c.a11y.hostInstagram} — ${h.nawal.name}`}
            >
              <InstagramGlyph />
              <span className="dx-host__ig-label" lang="en">
                Instagram
              </span>
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}

export function PillarsSection() {
  const p = c.pillars;
  return (
    <section className="dx-scene dx-scene--cream" id="dx-pillars" aria-labelledby="dx-pillars-head">
      <div className="dx-scene__inner">
        <h2 id="dx-pillars-head" className="dx-pillars__head dx-reveal">
          {p.headline}
        </h2>
        <div className="dx-pillars__grid">
          {p.items.map((item) => (
            <article key={item.title} className="dx-pillar dx-reveal" data-dx-pillar tabIndex={0}>
              <div className="dx-hairline" aria-hidden="true" />
              <h3 className="dx-pillar__title">{item.title}</h3>
              <p className="dx-pillar__body">{item.body}</p>
            </article>
          ))}
        </div>
        <p className="dx-pillars__closing dx-reveal">{p.closingLine}</p>
        <p className="dx-pillars__note dx-reveal">{p.disclaimer}</p>
      </div>
    </section>
  );
}

export function KeynoteSection() {
  const k = c.keynote;
  return (
    <section className="dx-scene dx-scene--dark" id="dx-keynote" aria-labelledby="dx-keynote-title">
      <div className="dx-scene__inner dx-keynote">
        <div className="dx-keynote__frame dx-reveal">
          <DubaiImage
            slot={DUBAI_IMAGES.bookCoffee}
            alt=""
            layout="fill"
            fit="cover"
            sizes="(max-width:899px) 88vw, 520px"
            objectPosition="50% 42%"
          />
        </div>
        <div>
          <p className="dx-keynote__kicker dx-reveal">{k.kicker}</p>
          <h2 id="dx-keynote-title" className="dx-keynote__title dx-reveal">
            {k.title}
          </h2>
          <p className="dx-keynote__sub dx-reveal">{k.subtitle}</p>
          <p className="dx-reveal">{k.intro}</p>
          <p className="dx-reveal">{k.journeyLine}</p>
          <ul className="dx-keynote__list">
            {k.topics.map((topic) => (
              <li key={topic} className="dx-keynote__row dx-reveal">
                {topic}
              </li>
            ))}
          </ul>
          <p className="dx-keynote__close dx-reveal">{k.closing}</p>
        </div>
      </div>
    </section>
  );
}

export function MomentSection() {
  const m = c.moment;
  return (
    <section className="dx-scene dx-scene--cream" id="dx-moment" aria-labelledby="dx-moment-title">
      <div className="dx-scene__inner dx-moment">
        <div className="dx-moment__media dx-media-frame dx-media-frame--lift dx-reveal">
          <DubaiImage
            slot={DUBAI_IMAGES.momentFeatured}
            alt={m.headline}
            sizes="(max-width: 899px) 96vw, (max-width: 1199px) 52vw, 640px"
            priority={false}
          />
        </div>
        <div>
          <h2 id="dx-moment-title" className="dx-moment__title dx-reveal">
            {m.title}
          </h2>
          <p className="dx-reveal">{m.headline}</p>
          <p className="dx-reveal">{m.when}</p>
          <p className="dx-reveal">{m.packingHeading}</p>
          <ul className="dx-moment__list">
            {m.packing.map((item) => (
              <li key={item} className="dx-reveal">
                {item}
              </li>
            ))}
          </ul>
          <p className="dx-moment__close1 dx-reveal">{m.closing1}</p>
          <p className="dx-moment__close2 dx-reveal">{m.closing2}</p>
        </div>
      </div>
    </section>
  );
}

export function IncludedSection() {
  const i = c.included;
  return (
    <section className="dx-scene dx-scene--dark dx-included" id="dx-included" aria-labelledby="dx-included-head">
      <div className="dx-scene__inner dx-included__inner">
        <header className="dx-included__header dx-reveal">
          <h2 id="dx-included-head" className="dx-included__head">
            {i.heading}
          </h2>
        </header>
        <ul className="dx-included__list">
          {i.items.map((item) => (
            <li key={item} className="dx-included__row dx-reveal">
              {item}
            </li>
          ))}
        </ul>
        <aside className="dx-price-plinth dx-reveal" data-dx-price-block aria-label={i.price}>
          <p className="dx-price-plinth__label">{i.perPerson}</p>
          <p className="dx-price-plinth__amount" data-dx-price>
            <span className="dx-price-plinth__value">{i.price}</span>
            <span className="dx-price-plinth__usd" lang="en">
              USD
            </span>
          </p>
          <p className="dx-price-plinth__early">{i.earlyBird}</p>
          <p className="dx-price-plinth__hint">{i.beforeRegistration}</p>
        </aside>
        <p className="dx-included__footnote dx-reveal">{i.registrationNote}</p>
      </div>
    </section>
  );
}

export function ClosingSection() {
  const cl = c.closing;
  return (
    <section className="dx-scene dx-closing" id="dx-closing" aria-labelledby="dx-closing-title">
      <div className="dx-closing__backdrop" aria-hidden="true">
        <DubaiImage slot={DUBAI_IMAGES.domeNight} alt="" layout="fill" fit="cover" sizes="100vw" />
        <div className="dx-closing__veil" />
        <div className="dx-closing__glow dx-closing__glow--top" />
        <div className="dx-closing__glow dx-closing__glow--bottom" />
      </div>
      <div className="dx-scene__inner dx-closing__inner">
        <div className="dx-closing__split">
          <div className="dx-closing__copy dx-closing-reveal">
            <h2 id="dx-closing-title" className="dx-closing__title">
              {cl.body}
            </h2>
            <p className="dx-closing__lead">{cl.paragraph}</p>
            <p className="dx-closing__gold" data-dx-gold-line>
              {cl.goldLine}
            </p>
            <hr className="dx-closing__rule" aria-hidden="true" />
            <p className="dx-closing__when dx-tabnums">{cl.dateLocation}</p>
          </div>
          <DubaiClosingForm />
        </div>
      </div>
    </section>
  );
}