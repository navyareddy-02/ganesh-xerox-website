import { useState } from 'react'
import {
  Menu, X, Printer, BookOpen, FileCheck2, BookCopy, ArrowUpRight,
  MapPin, Phone, Clock3, MessageCircle, Sparkles, CheckCircle2,
  Copy, ScanLine, Layers3, Package, Image, CreditCard
} from 'lucide-react'

const services = [
  { icon: Copy, title: 'Black & White Xerox', text: 'Clear black-and-white photocopies for documents and everyday needs.' },
  { icon: Copy, title: 'Colour Xerox', text: 'Colour photocopying for documents, notes and more.' },
  { icon: Printer, title: 'Colour Printing', text: 'Colour printouts for projects, assignments, posters and documents.' },
  { icon: ScanLine, title: 'Scanning', text: 'Scan documents and get digital copies.' },
  { icon: Layers3, title: 'Lamination', text: 'A3, A4 and Legal-size lamination to protect your documents.' },
  { icon: BookCopy, title: 'Binding', text: 'Spiral, soft, thermal and project black binding.' },
  { icon: BookOpen, title: 'Project Printing', text: 'Printing support for school, college and project work.' },
  { icon: Image, title: 'Poster Printing', text: 'Poster printing for your display and communication needs.' },
  { icon: CreditCard, title: 'PVC Cards', text: 'PVC card printing.' },
]

const products = [
  { icon: BookOpen, title: 'All Types of Books', text: 'Books and notebooks for school, college and everyday reading.' },
  { icon: Package, title: 'Stationery Items', text: 'Everyday stationery essentials for students, homes and offices.' },
  { icon: FileCheck2, title: 'School & Office Supplies', text: 'A variety of useful supplies for study, work and creative activities.' },
]

const address = 'GJ9H+J5R, Cheryaal, Secunderabad, Telangana 501303'
const mapsUrl = 'https://www.google.com/maps/search/?api=1&query=GJ9H%2BJ5R%2C%20Cheryaal%2C%20Secunderabad%2C%20Telangana%20501303'
const phoneNumbers = ['9492067590', '9505052589']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="top-strip">
        <span><Sparkles size={14} /> Your neighbourhood printing & stationery store</span>
        <span className="top-note">Helpful service. Everyday essentials.</span>
      </div>

      <header className="header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <img src="/logo.webp" alt="Ganesh Xerox & Stationery logo" />
          <span className="brand-copy">
            <strong>GANESH XEROX</strong>
            <small>& STATIONERY</small>
          </span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {['Home', 'About', 'Services', 'Stationery', 'Contact'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Visit our shop <ArrowUpRight size={16} /></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> WELCOME TO GANESH XEROX</div>
            <h1>Print, copy & get things <span>done.</span></h1>
            <p className="hero-lead">Your convenient stop for printing, photocopying, binding, books and stationery essentials.</p>
            <p className="hero-sub">From everyday photocopies to project printing, poster printing and PVC cards, we're here to make your work easier.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#services">Explore services <ArrowUpRight size={17} /></a>
              <a className="button button-secondary" href={mapsUrl} target="_blank" rel="noreferrer">Find our shop <MapPin size={17} /></a>
            </div>
            <div className="hero-trust"><CheckCircle2 size={17} /> A friendly local shop for your everyday needs</div>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="hero-logo-card">
              <img src="/logo.webp" alt="Ganesh Xerox logo" />
              <div className="logo-card-caption">YOUR LOCAL XEROX & STATIONERY STORE</div>
            </div>
            <div className="float-card float-print"><Printer size={21} /><span><b>Printing</b><small>Ready when you are</small></span></div>
            <div className="float-card float-books"><BookOpen size={21} /><span><b>Stationery</b><small>Everyday essentials</small></span></div>
          </div>
        </section>

        <section className="quick-highlights">
          <div><span className="highlight-icon yellow"><Copy /></span><span><b>Photocopy</b><small>Everyday document copies</small></span></div>
          <div><span className="highlight-icon pink"><Printer /></span><span><b>Printing</b><small>Documents & assignments</small></span></div>
          <div><span className="highlight-icon blue"><BookOpen /></span><span><b>Stationery</b><small>School, college & office</small></span></div>
          <div><span className="highlight-icon orange"><Layers3 /></span><span><b>Document care</b><small>Finishing & organisation</small></span></div>
        </section>

        <section className="section section-wrap" id="about">
          <div className="section-heading">
            <div className="eyebrow">A LITTLE ABOUT US</div>
            <h2>Small things made <span>simple.</span></h2>
            <p>Ganesh Xerox & Stationery is your local stop for printing, photocopying, binding, books and stationery essentials in Cheryaal.</p>
          </div>
          <div className="about-panel">
            <div className="about-mark"><img src="/logo.webp" alt="" /></div>
            <div>
              <h3>One convenient place for your everyday needs.</h3>
              <p>Whether you need document copies, colour printouts, project binding, poster printing, PVC cards or stationery, find helpful everyday services in one place.</p>
              <a href="#services" className="text-link">See what we offer <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="section-wrap">
            <div className="section-heading centered">
              <div className="eyebrow">WHAT WE CAN HELP WITH</div>
              <h2>Our <span>services</span></h2>
              <p>Everyday document and printing services, all in one place.</p>
            </div>
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text }, index) => (
                <article className="service-card" key={title}>
                  <div className={`service-icon service-${index}`}><Icon size={25} /></div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <a className="service-enquire" href={`tel:+${phoneNumbers[0]}`}><Phone size={13} /> Call to enquire</a>
                  <span className="card-arrow"><ArrowUpRight size={18} /></span>
                </article>
              ))}
            </div>
            
          </div>
        </section>

        <section className="section section-wrap" id="stationery">
          <div className="section-heading">
            <div className="eyebrow">FOR SCHOOL, COLLEGE & OFFICE</div>
            <h2>Stationery <span>essentials</span></h2>
            <p>Books and stationery for school, college, home and office.</p>
          </div>
          <div className="product-grid">
            {products.map(({ icon: Icon, title, text }, index) => (
              <article className="product-card" key={title}>
                <div className={`product-art product-${index}`}><Icon size={42} strokeWidth={1.5} /></div>
                <div className="product-info"><h3>{title}</h3><p>{text}</p></div>
              </article>
            ))}
          </div>
          
        </section>

        <section className="visit-section" id="contact">
          <div className="section-wrap visit-inner">
            <div className="visit-copy">
              <div className="eyebrow eyebrow-light">WE'D LOVE TO SEE YOU</div>
              <h2>Need a printout?<br /><span>Visit Ganesh Xerox.</span></h2>
              <p>Visit us in Cheryaal for printing, photocopying, binding and stationery.</p>
              <div className="visit-details">
                <div><MapPin /><span><b>Shop location</b><small>{address}</small></span></div>
                <div><Phone /><span><b>Contact numbers</b><small><a href="tel:+919492067590">94920 67590</a> · <a href="tel:+919505052589">95050 52589</a></small></span></div>
                <div><Clock3 /><span><b>Opening hours</b><small>Every day: 8:30 AM – 10:00 PM</small></span></div>
              </div>
            </div>
            <a className="map-placeholder" href={mapsUrl} target="_blank" rel="noreferrer">
              <div className="map-pin"><MapPin size={30} /></div>
              <h3>Get directions</h3>
              <p>Open our shop location in Google Maps.</p>
              <span className="map-label">CHERYAAL · TELANGANA</span>
            </a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-main">
          <a className="brand footer-brand" href="#home">
            <img src="/logo.webp" alt="Ganesh Xerox logo" />
            <span className="brand-copy"><strong>GANESH XEROX</strong><small>& STATIONERY</small></span>
          </a>
          <p>Your local stop for printing, photocopying and stationery essentials.</p>
          <a className="back-top" href="#home">Back to top ↑</a>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} Ganesh Xerox & Stationery</span><span>Made with care for your local community.</span></div>
      </footer>

      <div className="floating-contact-group">
        <a className="floating-contact" href={`tel:+${phoneNumbers[0]}`} aria-label="Call Ganesh Xerox"><Phone size={21} /></a>
      </div>
    </div>
  )
}

export default App
