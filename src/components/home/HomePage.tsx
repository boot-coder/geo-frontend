import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { appConfig } from '../../config/appConfig'
import { useAuth } from '../../features/auth/useAuth'
import './HomePage.css'

const slides = [
  { key: 'view' },
  { key: 'insight' },
  { key: 'field' },
] as const

const products = [
  { number: '01', key: 'maps', icon: 'map' },
  { number: '02', key: 'insights', icon: 'layers' },
  { number: '03', key: 'field', icon: 'pin' },
] as const

const services = [
  { key: 'implementation' },
  { key: 'preparation' },
  { key: 'enablement' },
] as const

const plans = [
  { key: 'explore', featured: false },
  { key: 'build', featured: true },
  { key: 'scale', featured: false },
] as const

function Brand() {
  const { t } = useTranslation()

  return (
    <a
      className="brand"
      href="#home"
      aria-label={t('common.homeAriaLabel', { brand: t('common.brandName') })}
    >
      <span className="brand-mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <path
            d="M5 8.5 12.5 5l7 3.5L27 5v18.5L19.5 27l-7-3.5L5 27V8.5Z"
            stroke="currentColor"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path
            d="M12.5 5v18.5m7-15V27"
            stroke="currentColor"
            strokeWidth="1.7"
          />
          <circle cx="19.5" cy="14" r="2.1" fill="currentColor" />
        </svg>
      </span>
      <span>{t('common.brandName')}</span>
    </a>
  )
}

function Header() {
  const { t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const { session } = useAuth()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label={t('navigation.main')}
        >
          <a href="#products" onClick={() => setMenuOpen(false)}>{t('navigation.products')}</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>{t('navigation.services')}</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>{t('navigation.team')}</a>
          <a href="#plans" onClick={() => setMenuOpen(false)}>{t('navigation.subscriptions')}</a>
          {session ? (
            <span className="signed-in-label" title={session.user.email} aria-label={t('navigation.signedInAs', { email: session.user.email })}>
              {t('navigation.signedIn')}
            </span>
          ) : appConfig.features.login ? (
            <Link to="/login" onClick={() => setMenuOpen(false)}>{t('navigation.login')}</Link>
          ) : null}
          {!session && appConfig.features.registration && (
            <Link to="/register" onClick={() => setMenuOpen(false)}>
              {t('navigation.register')}
            </Link>
          )}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? t('navigation.loginMenuClose') : t('navigation.loginMenuOpen')}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>
        <a
          className="button button-small button-dark header-cta"
          href="#contact"
          onClick={() => setMenuOpen(false)}
        >
          {t('navigation.letsTalk')} <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

function MapArtwork({ slideKey }: { slideKey: (typeof slides)[number]['key'] }) {
  const { t } = useTranslation()
  const slideTranslationKey = `home.hero.slides.${slideKey}`

  return (
    <div className="map-artwork" aria-hidden="true">
      <div className="map-art-topline">
        <span className="map-live-dot" />
        <span>{t('common.brandName').toUpperCase()} / {t('home.hero.mapView')}</span>
        <span className="map-art-coordinates">{t('home.hero.coordinates')}</span>
      </div>
      <svg className="contour-map" viewBox="0 0 640 500" fill="none">
        <path d="M-20 92C74 25 144 37 211 93c61 51 115 56 184 19 75-40 152-43 271 12" />
        <path d="M-22 119C71 56 145 63 206 115c64 54 126 62 197 27 76-37 156-37 265 13" />
        <path d="M-18 151C74 90 140 91 199 142c68 59 131 68 209 36 78-32 160-30 262 17" />
        <path d="M-16 185C66 128 135 123 193 174c73 65 144 78 224 48 78-29 160-23 255 20" />
        <path d="M-17 220C63 168 126 158 188 208c76 61 149 88 236 61 83-26 166-17 248 24" />
        <path d="M-16 258C58 210 116 194 182 242c78 58 154 99 245 75 86-23 169-10 247 28" />
        <path d="M-20 298C56 250 111 231 175 277c81 58 161 110 254 91 91-19 174-2 245 31" />
        <path d="M-23 338C52 290 106 269 169 313c84 58 166 119 262 103 93-15 177 5 246 35" />
        <path d="M-20 380C45 331 99 306 160 350c87 62 176 129 277 116 94-12 174 10 238 41" />
        <path d="M-21 420C42 371 89 345 151 386c91 61 186 137 291 127 95-9 169 16 236 47" />
        <path d="M66-20c17 76 10 142-10 208-20 67-22 142 6 214 20 53 24 97 6 140" />
        <path d="M115-20c14 71 8 142-10 211-17 69-17 143 9 210 20 51 25 96 10 142" />
        <path d="M166-20c10 70 3 143-11 211-14 68-11 142 17 207 22 51 29 97 18 142" />
        <path d="M218-20c6 72-2 145-13 212-11 68-5 142 24 205 23 51 32 98 27 143" />
        <path d="M272-20c2 73-7 146-15 213-8 67 1 141 31 204 24 51 35 99 35 143" />
        <path d="M326-20c-2 73-12 147-18 214-5 67 7 140 38 203 25 51 38 98 43 143" />
        <path d="M382-20c-6 73-17 147-20 214-3 66 13 140 45 201 27 51 41 98 51 143" />
        <path d="M439-20c-10 74-22 148-23 214-1 67 19 139 52 199 28 51 45 99 58 143" />
        <path d="M497-20c-14 75-27 148-26 214 2 67 25 138 60 197 30 51 49 98 66 143" />
        <path d="M555-20c-18 75-32 148-29 214 4 67 30 137 66 195 31 51 53 97 73 143" />
      </svg>
      <svg className="route-line" viewBox="0 0 420 300" fill="none">
        <path d="M54 246c58-41 71-104 134-110 48-5 58 40 104 22 38-15 37-68 82-97" />
        <circle cx="54" cy="246" r="7" />
        <circle cx="374" cy="61" r="7" />
      </svg>
      <div className="map-pin-card">
        <span className="pin-card-icon" aria-hidden="true">⌖</span>
        <span>
          <strong>{t(`${slideTranslationKey}.pin`)}</strong>
          <small>{t('home.hero.locationSelected')}</small>
        </span>
      </div>
      <div className="map-distance">{t(`${slideTranslationKey}.route`)}</div>
      <div className="map-art-caption">{t(`${slideTranslationKey}.tag`)}</div>
      <div className="map-scale"><span /> {t('home.hero.scale')}</div>
    </div>
  )
}

function Hero() {
  const { t } = useTranslation()
  const [activeSlide, setActiveSlide] = useState(0)
  const slideKey = slides[activeSlide].key
  const slideTranslationKey = `home.hero.slides.${slideKey}`

  function showSlide(direction: number) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <div className="hero-copy" key={activeSlide}>
          <p className="eyebrow"><span /> {t('home.hero.eyebrow')}</p>
          <p className="hero-kicker">{t(`${slideTranslationKey}.eyebrow`)}</p>
          <h1>{t(`${slideTranslationKey}.title`)}</h1>
          <p className="hero-description">{t(`${slideTranslationKey}.description`)}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#products">
              {t('home.hero.explore')} <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link text-link-light" href="#services">
              {t('home.hero.whatWeDo')} <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="slider-controls" aria-label={t('home.hero.featuredSlides')}>
            <button
              className="slider-arrow"
              type="button"
              onClick={() => showSlide(-1)}
              aria-label={t('home.hero.previousSlide')}
            >
              ←
            </button>
            <div className="slider-dots">
              {slides.map((item, index) => (
                <button
                  className={`slider-dot${index === activeSlide ? ' is-active' : ''}`}
                  key={item.key}
                  type="button"
                  aria-label={t('home.hero.slideLabel', {
                    number: index + 1,
                    title: t(`home.hero.slides.${item.key}.eyebrow`),
                  })}
                  aria-pressed={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <button
              className="slider-arrow"
              type="button"
              onClick={() => showSlide(1)}
              aria-label={t('home.hero.nextSlide')}
            >
              →
            </button>
            <span className="slide-count">
              0{activeSlide + 1} <i>/</i> 0{slides.length}
            </span>
          </div>
        </div>
        <div className="hero-visual" key={`visual-${activeSlide}`}>
          <MapArtwork slideKey={slideKey} />
          <div className="visual-note">
            <span className="visual-note-icon">✳</span>
            <span>
              <strong>{t('home.hero.visualNote')}</strong>
              <small>{t('home.hero.visualNoteCaption')}</small>
            </span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>{t('home.hero.footerLabel')}</span>
        <span className="scroll-cue">
          {t('home.hero.scrollCue')} <b aria-hidden="true">↓</b>
        </span>
      </div>
    </section>
  )
}

function SectionHeading({
  label,
  title,
  text,
}: {
  label: string
  title: string
  text: string
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  )
}

function Products() {
  const { t } = useTranslation()

  return (
    <section className="section products-section" id="products">
      <div className="section-inner">
        <SectionHeading
          label={t('home.products.label')}
          title={t('home.products.title')}
          text={t('home.products.description')}
        />
        <div className="product-grid">
          {products.map((product) => (
            <article className="product-card" key={product.number}>
              <div className={`product-icon icon-${product.icon}`} aria-hidden="true">
                {product.icon === 'map' && <span>⌑</span>}
                {product.icon === 'layers' && <span>▱</span>}
                {product.icon === 'pin' && <span>⌖</span>}
              </div>
              <span className="card-number">{product.number}</span>
              <h3>{t(`home.products.items.${product.key}.title`)}</h3>
              <p>{t(`home.products.items.${product.key}.description`)}</p>
              <a
                href="#contact"
                aria-label={t('home.products.askAbout', {
                  title: t(`home.products.items.${product.key}.title`),
                })}
              >
                {t('home.products.learnMore')} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  const { t } = useTranslation()

  return (
    <section className="section services-section" id="services">
      <div className="section-inner services-layout">
        <div className="services-intro">
          <p className="eyebrow">{t('home.services.label')}</p>
          <h2>{t('home.services.title')}</h2>
          <p>{t('home.services.description')}</p>
          <a className="text-link" href="#contact">
            {t('home.services.talk')} <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.key}>
              <span className="service-index">0{index + 1}</span>
              <div>
                <h3>{t(`home.services.items.${service.key}.title`)}</h3>
                <p>{t(`home.services.items.${service.key}.description`)}</p>
              </div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  const { t } = useTranslation()

  return (
    <section className="section team-section" id="team">
      <div className="section-inner team-layout">
        <div className="team-orbit" aria-hidden="true">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-center">G</div>
          <span className="orbit-point point-one">{t('home.team.orbitGis')}</span>
          <span className="orbit-point point-two">{t('home.team.orbitData')}</span>
          <span className="orbit-point point-three">{t('home.team.orbitPeople')}</span>
        </div>
        <div className="team-copy">
          <SectionHeading
            label={t('home.team.label')}
            title={t('home.team.title')}
            text={t('home.team.description')}
          />
          <div className="team-disciplines">
            <span>{t('home.team.disciplines.gis')}</span>
            <span>{t('home.team.disciplines.analysis')}</span>
            <span>{t('home.team.disciplines.design')}</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Plans() {
  const { t } = useTranslation()

  return (
    <section className="section plans-section" id="plans">
      <div className="section-inner">
        <SectionHeading
          label={t('home.plans.label')}
          title={t('home.plans.title')}
          text={t('home.plans.description')}
        />
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.key}>
              {plan.featured && <span className="plan-tag">{t('home.plans.featured')}</span>}
              <p className="plan-name">{t(`home.plans.items.${plan.key}.name`)}</p>
              <p className="plan-description">{t(`home.plans.items.${plan.key}.description`)}</p>
              <div className="plan-divider" />
              <ul>
                {(['featureOne', 'featureTwo', 'featureThree'] as const).map((featureKey) => (
                  <li key={featureKey}>
                    <span>+</span>
                    {t(`home.plans.items.${plan.key}.${featureKey}`)}
                  </li>
                ))}
              </ul>
              <a className={plan.featured ? 'button button-dark' : 'button button-outline'} href="#contact">
                {t('home.plans.discuss')} <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="plans-note">{t('home.plans.note')}</p>
      </div>
    </section>
  )
}

function Contact() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-inner contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">{t('home.contact.label')}</p>
          <h2>{t('home.contact.title')}</h2>
          <p>{t('home.contact.description')}</p>
          <div className="contact-coordinate" aria-hidden="true">
            {t('home.contact.coordinates')}
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            {t('home.contact.name')}
            <input
              name="name"
              autoComplete="name"
              placeholder={t('home.contact.namePlaceholder')}
              required
            />
          </label>
          <label>
            {t('home.contact.email')}
            <input
              name="email"
              type="email"
              autoComplete="email"
              placeholder={t('home.contact.emailPlaceholder')}
              required
            />
          </label>
          <label>
            {t('home.contact.message')}
            <textarea
              name="message"
              rows={3}
              placeholder={t('home.contact.messagePlaceholder')}
              required
            />
          </label>
          <button className="button button-light" type="submit">
            {t('home.contact.send')} <span aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-notice" role="status">
              {t('home.contact.notSent')}
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  const { t } = useTranslation()

  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>{t('home.footer.tagline')}</p>
        </div>
        <nav className="footer-nav" aria-label={t('navigation.footer')}>
          <a href="#products">{t('navigation.products')}</a>
          <a href="#services">{t('navigation.services')}</a>
          <a href="#team">{t('navigation.team')}</a>
          <a href="#plans">{t('navigation.subscriptions')}</a>
          <a href="#contact">{t('navigation.contact')}</a>
        </nav>
        <a className="back-top" href="#home">{t('navigation.backToTop')}</a>
      </div>
      <div className="footer-bottom">
        <span>{t('common.brandName')} · {t('home.footer.sample')}</span>
        <span>{t('home.footer.signoff')}</span>
      </div>
    </footer>
  )
}

function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Products />
        <Services />
        <Team />
        <Plans />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default HomePage
