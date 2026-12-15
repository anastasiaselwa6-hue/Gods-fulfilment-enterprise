import { useState } from 'react'

const pageUrl = (path = '') => `${import.meta.env.BASE_URL}${path}`

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 20 20" className="arrow-icon">
    <path d="M3.5 10h12m-5-5 5 5-5 5" />
  </svg>
)

function SoapIllustration() {
  return (
    <svg className="soap-art" viewBox="0 0 560 520" role="img" aria-labelledby="art-title art-desc">
      <title id="art-title">Liquid soap and bar soap</title>
      <desc id="art-desc">A dark green bottle and a golden bar of soap surrounded by soft bubbles.</desc>
      <circle cx="283" cy="258" r="218" fill="#e5efe9" />
      <ellipse cx="282" cy="449" rx="202" ry="18" fill="#234c40" opacity=".11" />
      <g fill="#fff" stroke="#c7dbd0" strokeWidth="2">
        <circle cx="98" cy="182" r="22" /><circle cx="392" cy="92" r="18" />
        <circle cx="455" cy="162" r="34" /><circle cx="486" cy="235" r="14" />
        <circle cx="71" cy="306" r="12" />
      </g>
      <circle cx="464" cy="153" r="8" fill="#e5efe9" />
      <g>
        <rect x="212" y="85" width="88" height="18" rx="9" fill="#cc9a27" />
        <path d="M254 102h23v29h-23z" fill="#cc9a27" />
        <path d="M236 130h58v27h-58z" fill="#2d7966" />
        <rect x="190" y="155" width="128" height="278" rx="29" fill="#205e50" />
        <rect x="209" y="257" width="91" height="128" rx="15" fill="#faf7f0" />
        <text x="254.5" y="309" textAnchor="middle" className="label-script">God's</text>
        <text x="254.5" y="333" textAnchor="middle" className="label-script">Fulfilment</text>
        <path d="M227 345h55" stroke="#c99421" strokeWidth="2" />
        <text x="254.5" y="367" textAnchor="middle" className="label-small">LIQUID SOAP</text>
      </g>
      <g transform="rotate(6 402 341)">
        <rect x="350" y="264" width="181" height="84" rx="27" fill="#fff" stroke="#c7dbd0" strokeWidth="2" />
        <text x="440" y="313" textAnchor="middle" className="soap-stamp">PURE &amp; GENTLE</text>
      </g>
      <g transform="rotate(-8 409 389)">
        <rect x="322" y="366" width="201" height="85" rx="28" fill="#cf9d2c" />
        <rect x="339" y="379" width="168" height="58" rx="19" fill="none" stroke="#fff7e6" strokeWidth="2" opacity=".85" />
        <text x="423" y="416" textAnchor="middle" className="soap-stamp light">BAR SOAP</text>
      </g>
    </svg>
  )
}

const productCards = [
  {
    id: 'liquid-soap',
    number: '01',
    title: 'Liquid soap',
    text: 'An everyday cleaning essential for homes, schools, restaurants, and other institutions.',
    tag: 'FOR EVERYDAY CLEANING',
    tone: 'green',
    icon: 'drop',
  },
  {
    id: 'bar-soap',
    number: '02',
    title: 'Bar soap',
    text: 'A practical, long-lasting soap for families and the places where people gather.',
    tag: 'A SIMPLE DAILY STAPLE',
    tone: 'gold',
    icon: 'bar',
  },
]

const customerGroups = ['Households & families', 'Schools & learning centres', 'Restaurants & hotels', 'Shops & supermarkets', 'Hospitals & institutions', 'Small businesses']

type PurposeKind = 'mission' | 'vision'
type Page = 'home' | 'about' | 'services'

function PurposePage({ kind }: { kind: PurposeKind }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const isMission = kind === 'mission'
  const heading = isMission ? 'About us' : 'Our vision'
  const statement = isMission
    ? "To make and sell affordable, good-quality bar soap and liquid soap to meet people's cleaning needs."
    : 'To become a trusted soap-making business in the community.'

  return (
    <>
      <header className="site-header purpose-header">
        <a className="brand" href={pageUrl()} aria-label="God's Fulfilment Enterprise home">God's Fulfilment Enterprise</a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="purpose-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>
        <nav id="purpose-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
          <a href={pageUrl()} onClick={closeMenu}>Home</a>
          <a href={pageUrl('about')} aria-current="page" onClick={closeMenu}>About Us</a>
          <a href={pageUrl('services')} onClick={closeMenu}>Services</a>
        </nav>
      </header>
      <main className={`purpose-page ${isMission ? 'mission-page' : 'vision-page'}`}>
        <div className="purpose-page-art" aria-hidden="true">
          <span className="purpose-orbit" />
          <span className="purpose-number">{isMission ? '01' : '02'}</span>
          <span className="purpose-monogram">{isMission ? 'M' : 'V'}</span>
          <span className="purpose-art-caption">GOD'S FULFILMENT ENTERPRISE</span>
        </div>
        <section className="purpose-page-copy">
          <p className="eyebrow"><span className="eyebrow-line" /> About our business</p>
          <h1>{heading}<span>.</span></h1>
          <p className="purpose-statement">{statement}</p>
          <p className="purpose-support">{isMission
            ? 'We serve everyday cleaning needs with bar soap and liquid soap for families, schools, shops, restaurants, and institutions.'
            : 'We aim to grow into a dependable local soap-making business, supporting cleanliness and opportunity in the community.'}</p>
          <div className="purpose-page-links">
          <a className="button button-primary" href={pageUrl('services')}>Explore our services <Arrow /></a>
          <a className="button button-secondary" href={pageUrl()}>Back to home</a>
          </div>
          <span className="purpose-page-index">GFE — {isMission ? 'MISSION' : 'VISION'}</span>
        </section>
      </main>
      <footer className="site-footer section-wrap purpose-footer">
        <a className="brand" href={pageUrl()}>God's Fulfilment Enterprise</a>
        <span>Affordable soap for everyday life.</span>
        <small>© {new Date().getFullYear()} God's Fulfilment Enterprise</small>
      </footer>
    </>
  )
}

function ServicesPage() {
  return (
    <>
      <SiteHeader page="services" />
      <main>
        <section className="services-intro section-wrap">
          <p className="eyebrow"><span className="eyebrow-line" /> Our services</p>
          <h1>Everyday clean,<br /><em>made more accessible.</em></h1>
          <p>Affordable, good-quality soap for homes, schools, businesses, and community institutions.</p>
        </section>
        <section className="products section-wrap" id="products">
          <div className="section-heading"><div><p className="eyebrow"><span className="eyebrow-line" /> The essentials</p><h2>Two everyday<br /><em>cleaning essentials.</em></h2></div><p className="section-intro">We make and sell liquid soap and bar soap to meet people's everyday cleaning needs.</p></div>
          <div className="product-grid">
            {productCards.map((product) => (
              <article className={`product-card ${product.tone}`} id={product.id} key={product.id}>
                <div className="card-top"><span className="card-number">{product.number} / SOAP</span><span className="round-arrow"><Arrow /></span></div>
                <div className={`product-symbol ${product.icon}`} aria-hidden="true">{product.icon === 'drop' ? <svg viewBox="0 0 64 72"><path d="M32 4C24 19 11 32 11 45a21 21 0 0 0 42 0C53 32 40 19 32 4Z"/><path d="M22 46c0 6 4 10 10 11"/></svg> : <svg viewBox="0 0 72 56"><rect x="5" y="7" width="62" height="42" rx="14"/><path d="M17 18h38v20H17z"/></svg>}</div>
                <div><span className="product-tag">{product.tag}</span><h3>{product.title}</h3><p>{product.text}</p></div>
                <span className="text-link">Available for everyday cleaning <Arrow /></span>
              </article>
            ))}
          </div>
          <p className="product-footnote">Serving households, schools, shops, restaurants, and other institutions.</p>
        </section>
      </main>
      <footer className="site-footer section-wrap"><a className="brand" href="/">God's Fulfilment Enterprise</a><span>Affordable soap for everyday life.</span><a href="/" className="back-top">Back to home ↑</a><small>© {new Date().getFullYear()} God's Fulfilment Enterprise</small></footer>
    </>
  )
}

function SiteHeader({ page }: { page: Page }) {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <header className="site-header">
      <a className="brand" href={pageUrl()} aria-label="God's Fulfilment Enterprise home">God's Fulfilment Enterprise</a>
      <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span></button>
      <nav id="main-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
        <a href={pageUrl()} aria-current={page === 'home' ? 'page' : undefined}>Home</a><a href={pageUrl('about')} aria-current={page === 'about' ? 'page' : undefined}>About Us</a><a href={pageUrl('services')} aria-current={page === 'services' ? 'page' : undefined}>Services</a>
      </nav>
    </header>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)
  const basePath = new URL(import.meta.env.BASE_URL, window.location.origin).pathname.replace(/\/+$/, '')
  const currentPath = window.location.pathname.slice(basePath.length).replace(/\/+$/, '') || '/'

  if (currentPath === '/about' || currentPath === '/mission') return <PurposePage kind="mission" />
  if (currentPath === '/vision') return <PurposePage kind="vision" />
  if (currentPath === '/services') return <ServicesPage />

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="God's Fulfilment Enterprise home">God's Fulfilment Enterprise</a>
        <button className="menu-toggle" type="button" aria-expanded={menuOpen} aria-controls="main-navigation" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? 'Close' : 'Menu'} <span aria-hidden="true">{menuOpen ? '−' : '+'}</span>
        </button>
        <nav id="main-navigation" className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href={pageUrl('about')} onClick={closeMenu}>About Us</a>
          <a href={pageUrl('services')} onClick={closeMenu}>Services</a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> Liquid soap &amp; bar soap</p>
            <h1>Clean hands.<br />Fulfilled homes.</h1>
            <p className="hero-lede">Affordable, good-quality soap for the everyday cleaning needs of homes and businesses.</p>
            <div className="hero-actions">
              <a className="button button-primary" href={pageUrl('services')}>Explore our services <Arrow /></a>
              <a className="button button-secondary" href={pageUrl('about')}>About our business</a>
            </div>
            <div className="hero-note"><span className="note-dot" /> Made for homes, schools &amp; businesses</div>
          </div>
          <div className="hero-visual"><SoapIllustration /></div>
          <div className="hero-index"><span>01</span><i /> EVERYDAY CLEANING</div>
        </section>

        <section className="promise-strip" aria-label="Our promise">
          <div className="promise-inner">
            <span>Good quality</span><b />
            <span>Made for every day</span><b />
            <span>For our community</span>
          </div>
        </section>

        <section className="products section-wrap" id="products">
          <div className="section-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> The essentials</p><h2>Everyday clean,<br /><em>made more accessible.</em></h2></div>
            <p className="section-intro">We make and sell bar soap and liquid soap with a simple purpose: dependable cleaning products at prices people can afford.</p>
          </div>
          <div className="product-grid">
            {productCards.map((product) => (
              <article className={`product-card ${product.tone}`} id={product.id} key={product.id}>
                <div className="card-top"><span className="card-number">{product.number} / SOAP</span><span className="round-arrow"><Arrow /></span></div>
                <div className={`product-symbol ${product.icon}`} aria-hidden="true">{product.icon === 'drop' ? <svg viewBox="0 0 64 72"><path d="M32 4C24 19 11 32 11 45a21 21 0 0 0 42 0C53 32 40 19 32 4Z"/><path d="M22 46c0 6 4 10 10 11"/></svg> : <svg viewBox="0 0 72 56"><rect x="5" y="7" width="62" height="42" rx="14"/><path d="M17 18h38v20H17z"/></svg>}</div>
                <div><span className="product-tag">{product.tag}</span><h3>{product.title}</h3><p>{product.text}</p></div>
                <a className="text-link" href="#contact">Ask about this product <Arrow /></a>
              </article>
            ))}
          </div>
          <p className="product-footnote">Available in different sizes to suit customer needs and budgets.</p>
        </section>

        <section className="community">
          <div className="community-inner section-wrap">
            <div className="community-copy">
              <p className="eyebrow light-eyebrow"><span className="eyebrow-line" /> Who we serve</p>
              <h2>Good soap belongs<br />in <em>every community.</em></h2>
              <p>From family homes to busy schools and local businesses, we want it to be easier to find good-quality cleaning products close to home.</p>
              <a href="#contact" className="community-link">Talk to us about supply <Arrow /></a>
            </div>
            <div className="customer-panel">
              <div className="customer-panel-head"><span>Our customers</span><span>01 — 06</span></div>
              <ul>{customerGroups.map((group, index) => <li key={group}><span className="customer-index">0{index + 1}</span>{group}<span className="customer-plus">+</span></li>)}</ul>
            </div>
          </div>
          <span className="community-orbit orbit-one" /><span className="community-orbit orbit-two" />
        </section>

        <section className="purpose-teasers section-wrap" aria-labelledby="purpose-title">
          <div className="purpose-teasers-heading">
            <p className="eyebrow"><span className="eyebrow-line" /> What guides us</p>
            <h2 id="purpose-title">A purpose rooted<br /><em>in our community.</em></h2>
          </div>
          <div className="purpose-teaser-grid">
            <a href={pageUrl('mission')} className="purpose-teaser mission-teaser">
              <span className="teaser-index">01 / MISSION</span><span className="teaser-icon">M</span>
              <h3>Our mission</h3><p>Affordable, good-quality soap to meet people's cleaning needs.</p><span className="teaser-link">Read our mission <Arrow /></span>
            </a>
            <a href={pageUrl('vision')} className="purpose-teaser vision-teaser">
              <span className="teaser-index">02 / VISION</span><span className="teaser-icon">V</span>
              <h3>Our vision</h3><p>To become a trusted soap-making business in the community.</p><span className="teaser-link">Read our vision <Arrow /></span>
            </a>
          </div>
        </section>

        <section className="contact section-wrap" id="contact">
          <div className="contact-box">
            <div><p className="eyebrow light-eyebrow"><span className="eyebrow-line" /> For homes &amp; businesses</p><h2>Everyday soap<br />for your community.</h2></div>
            <p className="contact-copy">Explore bar soap and liquid soap for homes, schools, shops, restaurants, and other institutions.</p>
            <a className="button button-light" href="#products">Explore our products <Arrow /></a>
            <span className="contact-flower flower-a">✳</span><span className="contact-flower flower-b">✳</span>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <a className="brand" href="#home">God's Fulfilment Enterprise</a>
        <span>Affordable soap for everyday life.</span>
        <a href="#home" className="back-top">Back to top ↑</a>
        <small>© {new Date().getFullYear()} God's Fulfilment Enterprise</small>
      </footer>
    </>
  )
}

export default App

