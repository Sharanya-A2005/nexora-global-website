import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import './style.css'

const navItems = [
  ['/', 'Home'],
  ['/about', 'About Us'],
  ['/services', 'Services'],
  ['/industries', 'Industries'],
  ['/network', 'Global Network'],
  ['/blog', 'News / Blog'],
  ['/careers', 'Careers'],
  ['/contact', 'Contact'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  return (
    <header className="site-header">
      <div className="container nav-wrap">
        <Link className="brand" to="/" onClick={close}>
          <span className="brand-mark">N</span>
          <span>NEXORA<span className="brand-light">GLOBAL</span></span>
        </Link>
        <button className="menu-toggle" aria-label="Toggle menu" onClick={() => setOpen(v => !v)}>☰</button>
        <nav className={`nav ${open ? 'open' : ''}`}>
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to} end={to === '/'} onClick={close}>{label}</NavLink>
          ))}
        </nav>
        <Link className="nav-cta" to="/contact" onClick={close}>Get a Quote <span>↗</span></Link>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link className="brand footer-brand" to="/"><span className="brand-mark">N</span><span>NEXORA<span className="brand-light">GLOBAL</span></span></Link>
          <p>Global logistics and trade solutions built for a moving world.</p>
        </div>
        <div><h4>Explore</h4><Link to="/about">About Us</Link><Link to="/services">Services</Link><Link to="/industries">Industries</Link><Link to="/network">Global Network</Link></div>
        <div><h4>Company</h4><Link to="/blog">News / Blog</Link><Link to="/careers">Careers</Link><Link to="/contact">Contact Us</Link></div>
        <div><h4>Contact</h4><p>hello@nexoraglobal.com</p><p>+91 80 4567 8900</p><p>Bengaluru · Mumbai · Dubai</p></div>
      </div>
      <div className="container footer-bottom"><span>© 2026 Nexora Global. All rights reserved.</span><span>Built for global business.</span></div>
    </footer>
  )
}

function Layout({ children }) {
  const location = useLocation()
  React.useEffect(() => window.scrollTo(0, 0), [location.pathname])
  return <><Header />{children}<Footer /></>
}

function Home() {
  return <main>
    <section className="hero">
      <div className="hero-art"><div className="ocean-line one"/><div className="ocean-line two"/><div className="ship"><div className="bow"/><div className="containers">{Array.from({length:24},(_,i)=><i key={i}/>)}</div><div className="deck"/></div></div>
      <div className="hero-content"><div className="eyebrow">GLOBAL LOGISTICS · FREIGHT · TRADE</div><h1>Moving business<br/><span>without borders.</span></h1><p>End-to-end import, export and supply chain solutions that connect your business to the world.</p><div className="hero-actions"><Link className="btn btn-primary" to="/services">Explore our services <span>↗</span></Link><Link className="text-link" to="/contact">Talk to an expert <span>→</span></Link></div></div>
      <div className="hero-badge"><strong>24/7</strong><span>Global support</span></div>
    </section>
    <section className="trust"><div className="container trust-row"><span>TRUSTED FOR</span><b>SEA FREIGHT</b><b>AIR CARGO</b><b>ROAD LINK</b><b>WAREHOUSING</b><b>CUSTOMS</b><b>TRADE</b></div></section>
    <section className="intro section"><div className="container intro-grid"><div><div className="eyebrow dark">WHO WE ARE</div><h2>One partner for your <em>entire</em> supply chain.</h2></div><div><p className="lead">Nexora Global helps manufacturers, exporters and growing brands move goods with confidence. From origin to destination, we coordinate freight, customs, warehousing and last-mile delivery through one connected network.</p><Link className="arrow-link" to="/about">Discover Nexora <span>↗</span></Link></div></div></section>
    <section className="services-preview section"><div className="container"><div className="section-head"><div><div className="eyebrow dark">WHAT WE DO</div><h2>Logistics built around <em>your</em> business.</h2></div><Link className="arrow-link" to="/services">View all services <span>↗</span></Link></div><div className="service-grid">
      {[
        ['01','▰','Ocean Freight','Reliable FCL & LCL shipping with global port-to-port visibility.',true],
        ['02','✈','Air Freight','Time-critical cargo delivered quickly across continents.',false],
        ['03','▣','Customs & Trade','Documentation, compliance and clearance made simple.',false],
        ['04','⌂','Warehousing','Flexible storage, fulfillment and inventory support.',false],
      ].map(([num,icon,title,text,featured])=><Link className={`service-card ${featured?'featured':''}`} to="/services" key={num}><div className="number">{num}</div><div className="icon">{icon}</div><h3>{title}</h3><p>{text}</p><span className="card-arrow">↗</span></Link>)}
    </div></div></section>
    <section className="stats"><div className="container stats-grid"><div><strong>42+</strong><span>Countries connected</span></div><div><strong>18k+</strong><span>Shipments delivered</span></div><div><strong>96%</strong><span>On-time performance</span></div><div><strong>24/7</strong><span>Control & support</span></div></div></section>
    <section className="network section"><div className="container network-grid"><div className="map-card"><div className="map-title"><span>GLOBAL NETWORK</span><b>Connecting 5 continents</b></div><div className="map"><span className="pin p1"/><span className="pin p2"/><span className="pin p3"/><span className="pin p4"/><span className="pin p5"/><div className="route r1"/><div className="route r2"/><div className="route r3"/></div></div><div className="network-copy"><div className="eyebrow dark">WHERE WE GO</div><h2>Local knowledge.<br/><em>Global reach.</em></h2><p>Our network of trusted carriers, agents and logistics partners gives you dependable routes into the world's key commercial hubs.</p><Link className="btn btn-dark" to="/network">Explore our network <span>↗</span></Link></div></div></section>
    <section className="cta"><div className="container cta-inner"><div><div className="eyebrow">READY TO MOVE?</div><h2>Let's take your business<br/><em>further.</em></h2></div><Link className="btn btn-light" to="/contact">Request a quote <span>↗</span></Link></div></section>
  </main>
}

const pageData = {
  about: { eyebrow:'NEXORA GLOBAL', title:'A connected logistics partner for ambitious businesses.', intro:'We combine global freight expertise with local knowledge to make international trade simpler, more visible and more dependable.', cards:[['001','Experience','Built around practical trade expertise, transparent communication and measurable delivery.']] },
  services: { eyebrow:'NEXORA GLOBAL', title:'Every shipment. One connected solution.', intro:'From port-to-port freight to customs, storage and delivery, our specialists coordinate the details so your team can focus on growth.', cards:[['001','Ocean Freight','FCL and LCL services, carrier coordination, booking, documentation and milestone visibility.'],['002','Air Freight','Express and standard air cargo solutions for urgent, high-value and time-sensitive shipments.'],['003','Customs & Trade','Import/export documentation, classification, compliance support and customs coordination.'],['004','Warehousing','Storage, inventory handling, consolidation, fulfillment and distribution support.'],['005','Road & Last Mile','Regional trucking and dependable final-mile delivery for end-to-end movement.'],['006','Supply Chain','Planning, vendor coordination and shipment visibility across your network.']] },
  industries: { eyebrow:'NEXORA GLOBAL', title:'Logistics that understands your industry.', intro:'Different cargo needs different expertise. Our solutions adapt to the products, timelines and compliance requirements of your business.', cards:[['001','Manufacturing','Raw materials, components and finished goods across global production networks.'],['002','Retail & E-commerce','Inventory movement, consolidation, fulfillment and time-sensitive replenishment.'],['003','Technology','Secure, responsive movement for high-value equipment and critical components.'],['004','Automotive','Parts, components and finished vehicles with coordinated multimodal transport.'],['005','Food & Agriculture','Trade-ready logistics for products that depend on timing, documentation and care.'],['006','Energy & Engineering','Project cargo and specialized logistics for complex industrial supply chains.']] },
  network: { eyebrow:'NEXORA GLOBAL', title:'Five continents. One reliable network.', intro:'We connect major trade lanes through a trusted ecosystem of carriers, agents, ports, airports and regional delivery partners.', cards:[['001','Asia-Pacific','Strategic coverage across India, Southeast Asia, China, Korea and key Pacific trade lanes.'],['002','Middle East','Gateway connections through major Gulf hubs for Asia–Europe and regional trade.'],['003','Europe','Reliable access to major ports, distribution centers and inland transport corridors.'],['004','Americas','Coordinated ocean, air and road links across North and South American markets.'],['005','Africa','Growing partner coverage supporting emerging trade corridors and regional distribution.'],['006','Local Expertise','On-the-ground coordination that keeps international shipments moving.']] },
  blog: { eyebrow:'NEXORA GLOBAL', title:'Ideas for a faster-moving world.', intro:'Practical perspectives on international trade, freight, supply chains and the future of logistics.', cards:[['001','The new era of supply-chain visibility','Why shipment visibility is becoming a business advantage, not just a logistics feature.'],['002','Ocean freight: planning for resilience','Five practical ways importers can prepare for capacity shifts and changing lead times.'],['003','Making customs less complicated','A clear checklist for cleaner documentation and smoother international movement.']] },
}

function StandardPage({type}) {
  const data = pageData[type]
  return <main><section className="page-hero"><div className="container"><div className="eyebrow">{data.eyebrow}</div><h1>{data.title}</h1><p>{data.intro}</p></div></section><section className="content-section"><div className="container"><div className="cards-3">{data.cards.map(([n,title,text])=><article className="info-card" key={n}><div className="eyebrow dark">{n}</div><h3>{title}</h3><p>{text}</p></article>)}</div></div></section></main>
}

function Careers() {
  const cards=[['001','Operations & Freight','Coordinate shipments, carriers and customers across international trade lanes.'],['002','Commercial','Build relationships with exporters, importers and growing global brands.'],['003','Technology','Create digital tools that make logistics more visible, connected and intelligent.']]
  return <main><section className="page-hero"><div className="container"><div className="eyebrow">NEXORA GLOBAL</div><h1>Build the network behind global trade.</h1><p>Join a team that solves real-world logistics challenges, learns every day and helps businesses move further.</p></div></section><section className="content-section"><div className="container"><div className="cards-3">{cards.map(([n,t,p])=><article className="info-card" key={n}><div className="eyebrow dark">{n}</div><h3>{t}</h3><p>{p}</p></article>)}</div><section className="cta" style={{marginTop:70}}><div className="container cta-inner"><div><div className="eyebrow">JOIN NEXORA</div><h2>Bring your skills.<br/><em>Move the world.</em></h2></div><Link className="btn btn-light" to="/contact">Send your CV <span>↗</span></Link></div></section></div></section></main>
}

function Contact() {
  const [sent,setSent]=useState(false)
  const submit=e=>{e.preventDefault();setSent(true);e.currentTarget.reset()}
  return <main><section className="page-hero"><div className="container"><div className="eyebrow">LET'S CONNECT</div><h1>Tell us what<br/>you're moving.</h1><p>Share your shipment or trade requirement and our team will get back to you with the right solution.</p></div></section><section className="content-section"><div className="container contact-grid"><div><div className="eyebrow dark">CONTACT</div><h2>Start a conversation.</h2><p>Whether you are planning your first international shipment or optimizing an established supply chain, we're ready to help.</p><div className="info-card" style={{marginTop:30}}><h3>Bengaluru Office</h3><p>hello@nexoraglobal.com<br/>+91 80 4567 8900<br/>Mon–Sat · 9:00 AM–7:00 PM</p></div></div><form className="contact-form" onSubmit={submit}><input required placeholder="Full name"/><input required type="email" placeholder="Work email"/><input placeholder="Company name"/><select defaultValue=""><option value="" disabled>What can we help with?</option><option>Ocean Freight</option><option>Air Freight</option><option>Customs & Trade</option><option>Warehousing</option><option>Other</option></select><textarea required placeholder="Tell us about your shipment or requirement..."/><button className="btn btn-dark" type="submit">Send enquiry <span>↗</span></button>{sent && <div className="notice" style={{display:'block'}}>Thanks! Your enquiry has been received. Our team will contact you shortly.</div>}</form></div></section></main>
}

function App() {
  return <BrowserRouter><Layout><Routes><Route path="/" element={<Home/>}/><Route path="/about" element={<StandardPage type="about"/>}/><Route path="/services" element={<StandardPage type="services"/>}/><Route path="/industries" element={<StandardPage type="industries"/>}/><Route path="/network" element={<StandardPage type="network"/>}/><Route path="/blog" element={<StandardPage type="blog"/>}/><Route path="/careers" element={<Careers/>}/><Route path="/contact" element={<Contact/>}/><Route path="*" element={<Home/>}/></Routes></Layout></BrowserRouter>
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>)
