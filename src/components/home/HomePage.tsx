import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../../features/auth/useAuth'
import './HomePage.css'

const slides = [
  {
    eyebrow: 'A clearer view of your world',
    title: 'Make location data work for you.',
    description:
      'Bring maps, field data, and spatial analysis together in one place. Start with a clearer picture, then make your next move.',
    tag: 'MAP YOUR WORLD',
    pin: 'Field site 04',
    route: '12.8 km',
  },
  {
    eyebrow: 'From scattered data to shared insight',
    title: 'See the patterns hidden in your data.',
    description:
      'Explore your locations, compare layers, and give your team a shared view of the places that matter.',
    tag: 'FIND THE SIGNAL',
    pin: 'Study area B',
    route: '3 layers',
  },
  {
    eyebrow: 'Built for people doing real work',
    title: 'Take better decisions into the field.',
    description:
      'Plan field work around the map, capture what you find, and bring new observations back to your workspace.',
    tag: 'PLAN YOUR NEXT MOVE',
    pin: 'Survey point 18',
    route: 'Live project',
  },
]

const products = [
  {
    number: '01',
    title: 'Interactive maps',
    description:
      'Bring basemaps and your own geographic data into a map your team can explore.',
    icon: 'map',
  },
  {
    number: '02',
    title: 'Spatial insights',
    description:
      'Compare locations, reveal spatial relationships, and understand what is nearby.',
    icon: 'layers',
  },
  {
    number: '03',
    title: 'Field operations',
    description:
      'Connect field observations with the maps and projects your team already uses.',
    icon: 'pin',
  },
]

const services = [
  {
    title: 'GIS implementation',
    text: 'Design a practical mapping workflow around your team, data, and goals.',
  },
  {
    title: 'Data preparation',
    text: 'Get spatial datasets organized and ready to use in your applications.',
  },
  {
    title: 'Team enablement',
    text: 'Help your people build confidence working with maps and location data.',
  },
]

const plans = [
  {
    name: 'Explore',
    description: 'For learning the basics and trying out a mapping workflow.',
    features: ['One workspace', 'Core map tools', 'Sample datasets'],
  },
  {
    name: 'Build',
    description: 'For teams working with their own spatial data.',
    features: ['Shared projects', 'Custom data layers', 'Team collaboration'],
    featured: true,
  },
  {
    name: 'Scale',
    description: 'For organizations with advanced GIS requirements.',
    features: ['Tailored workflows', 'Data integration', 'Dedicated guidance'],
  },
]

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="GeoAI home">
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
      <span>GeoAI</span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { session } = useAuth()

  return (
    <header className="site-header">
      <div className="header-inner">
        <Brand />
        <nav
          className={`main-nav${menuOpen ? ' is-open' : ''}`}
          id="main-navigation"
          aria-label="Main navigation"
        >
          <a href="#products" onClick={() => setMenuOpen(false)}>Products</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#team" onClick={() => setMenuOpen(false)}>Team</a>
          <a href="#plans" onClick={() => setMenuOpen(false)}>Subscriptions</a>
          {session ? (
            <span className="signed-in-label" title={session.user.email}>
              Signed in
            </span>
          ) : (
            <Link to="/login" onClick={() => setMenuOpen(false)}>Log in</Link>
          )}
        </nav>
        <button
          className="menu-toggle"
          type="button"
          aria-controls="main-navigation"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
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
          Let&apos;s talk <span aria-hidden="true">↗</span>
        </a>
      </div>
    </header>
  )
}

function MapArtwork({ slide }: { slide: (typeof slides)[number] }) {
  return (
    <div className="map-artwork" aria-hidden="true">
      <div className="map-art-topline">
        <span className="map-live-dot" />
        <span>GEOAI / SPATIAL VIEW</span>
        <span className="map-art-coordinates">40°43&apos; N&nbsp; 73°59&apos; W</span>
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
          <strong>{slide.pin}</strong>
          <small>Location selected</small>
        </span>
      </div>
      <div className="map-distance">{slide.route}</div>
      <div className="map-art-caption">{slide.tag}</div>
      <div className="map-scale"><span /> 2 km</div>
    </div>
  )
}

function Hero() {
  const [activeSlide, setActiveSlide] = useState(0)
  const slide = slides[activeSlide]

  function showSlide(direction: number) {
    setActiveSlide((current) => (current + direction + slides.length) % slides.length)
  }

  return (
    <section className="hero-section" id="home">
      <div className="hero-inner">
        <div className="hero-copy" key={activeSlide}>
          <p className="eyebrow"><span /> GEOGRAPHY, MADE USEFUL</p>
          <p className="hero-kicker">{slide.eyebrow}</p>
          <h1>{slide.title}</h1>
          <p className="hero-description">{slide.description}</p>
          <div className="hero-actions">
            <a className="button button-light" href="#products">
              Explore the platform <span aria-hidden="true">↘</span>
            </a>
            <a className="text-link text-link-light" href="#services">
              What we do <span aria-hidden="true">→</span>
            </a>
          </div>
          <div className="slider-controls" aria-label="Featured slides">
            <button
              className="slider-arrow"
              type="button"
              onClick={() => showSlide(-1)}
              aria-label="Previous slide"
            >
              ←
            </button>
            <div className="slider-dots">
              {slides.map((item, index) => (
                <button
                  className={`slider-dot${index === activeSlide ? ' is-active' : ''}`}
                  key={item.tag}
                  type="button"
                  aria-label={`Show slide ${index + 1}: ${item.eyebrow}`}
                  aria-pressed={index === activeSlide}
                  onClick={() => setActiveSlide(index)}
                />
              ))}
            </div>
            <button
              className="slider-arrow"
              type="button"
              onClick={() => showSlide(1)}
              aria-label="Next slide"
            >
              →
            </button>
            <span className="slide-count">0{activeSlide + 1} <i>/</i> 0{slides.length}</span>
          </div>
        </div>
        <div className="hero-visual" key={`visual-${activeSlide}`}>
          <MapArtwork slide={slide} />
          <div className="visual-note">
            <span className="visual-note-icon">✳</span>
            <span><strong>Every place has a story.</strong><small>Let&apos;s map yours.</small></span>
          </div>
        </div>
      </div>
      <div className="hero-bottom">
        <span>SPATIAL TOOLS FOR A CHANGING WORLD</span>
        <span className="scroll-cue">SCROLL TO EXPLORE <b aria-hidden="true">↓</b></span>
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
  return (
    <section className="section products-section" id="products">
      <div className="section-inner">
        <SectionHeading
          label="THE PLATFORM"
          title="A good map is just the beginning."
          text="Tools to help you bring location data to life, understand what it means, and put it to work."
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
              <h3>{product.title}</h3>
              <p>{product.description}</p>
              <a href="#contact" aria-label={`Ask about ${product.title}`}>
                Learn more <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-inner services-layout">
        <div className="services-intro">
          <p className="eyebrow">HOW WE CAN HELP</p>
          <h2>Good geography takes good groundwork.</h2>
          <p>
            Whether you&apos;re starting from scratch or improving an existing
            workflow, we help turn GIS goals into practical next steps.
          </p>
          <a className="text-link" href="#contact">
            Talk through your project <span aria-hidden="true">→</span>
          </a>
        </div>
        <div className="service-list">
          {services.map((service, index) => (
            <article className="service-row" key={service.title}>
              <span className="service-index">0{index + 1}</span>
              <div><h3>{service.title}</h3><p>{service.text}</p></div>
              <span className="service-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Team() {
  return (
    <section className="section team-section" id="team">
      <div className="section-inner team-layout">
        <div className="team-orbit" aria-hidden="true">
          <div className="orbit-ring orbit-ring-one" />
          <div className="orbit-ring orbit-ring-two" />
          <div className="orbit-center">G</div>
          <span className="orbit-point point-one">GIS</span>
          <span className="orbit-point point-two">DATA</span>
          <span className="orbit-point point-three">PEOPLE</span>
        </div>
        <div className="team-copy">
          <SectionHeading
            label="PEOPLE & PLACE"
            title="Different perspectives. Shared coordinates."
            text="Useful geospatial work brings together technical craft, local knowledge, and the people who will use the result."
          />
          <div className="team-disciplines">
            <span>GIS engineering</span><span>Spatial analysis</span><span>Product design</span>
          </div>
        </div>
      </div>
    </section>
  )
}

function Plans() {
  return (
    <section className="section plans-section" id="plans">
      <div className="section-inner">
        <SectionHeading
          label="SUBSCRIPTION OPTIONS · SAMPLE"
          title="Start small. Find your footing."
          text="Example subscription levels for different stages of a GIS project. Pricing and billing are not configured in this demo."
        />
        <div className="plans-grid">
          {plans.map((plan) => (
            <article className={`plan-card${plan.featured ? ' plan-featured' : ''}`} key={plan.name}>
              {plan.featured && <span className="plan-tag">A GOOD PLACE TO START</span>}
              <p className="plan-name">{plan.name}</p>
              <p className="plan-description">{plan.description}</p>
              <div className="plan-divider" />
              <ul>
                {plan.features.map((feature) => <li key={feature}><span>+</span>{feature}</li>)}
              </ul>
              <a className={plan.featured ? 'button button-dark' : 'button button-outline'} href="#contact">
                Discuss this path <span aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
        <p className="plans-note">Illustrative options only — no subscription or billing is set up in this demo.</p>
      </div>
    </section>
  )
}

function Contact() {
  const [submitted, setSubmitted] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitted(true)
  }

  return (
    <section className="contact-section" id="contact">
      <div className="section-inner contact-layout">
        <div className="contact-copy">
          <p className="eyebrow">LET&apos;S FIND YOUR NEXT STEP</p>
          <h2>Have a place in mind?</h2>
          <p>Tell us what you&apos;re exploring. This sample form is not connected to a service yet.</p>
          <div className="contact-coordinate" aria-hidden="true">37°46&apos;49.8&quot;N&nbsp; 122°25&apos;09.6&quot;W</div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input name="name" autoComplete="name" placeholder="How should we address you?" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
          </label>
          <label>
            What are you working on?
            <textarea name="message" rows={3} placeholder="A little about your GIS project..." required />
          </label>
          <button className="button button-light" type="submit">
            Send a note <span aria-hidden="true">↗</span>
          </button>
          {submitted && (
            <p className="form-notice" role="status">
              Demo only: your note was not sent. Connect this form to an API to enable submissions.
            </p>
          )}
        </form>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand">
          <Brand />
          <p>Better maps. More meaningful decisions.</p>
        </div>
        <nav className="footer-nav" aria-label="Footer navigation">
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#team">Team</a>
          <a href="#plans">Subscriptions</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="back-top" href="#home">Back to top ↑</a>
      </div>
      <div className="footer-bottom">
        <span>GeoAI · Sample content for this learning project</span>
        <span>Made for people curious about place.</span>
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
