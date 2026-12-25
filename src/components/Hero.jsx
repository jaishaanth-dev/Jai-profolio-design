import React from 'react'
import { Github, Mail, Linkedin, Instagram, ArrowRight, MapPin } from 'lucide-react'

const HERO_CONFIG = {
  // ==================== CUSTOMIZE THESE ====================
  name: 'Jai',                       // your name
  intro: 'hello, my name is',         // small text above name
  subtitle: 'Builder · Creator',     // subtitle under name
  categories: [
    'Frontend',
    'React',
    'UI/UX',
    'JavaScript',
    'Node.js',
    'Open Source',
  ],
  location: 'India',                 // your location
  email: '',                         // add your email if you want a contact link
  github: 'jaishaanth-dev',          // your GitHub username
  instagram: null,                   // e.g., 'your_handle' or null
  linkedin: null,                    // e.g., 'your_handle' or null
  // =========================================================

  navLinks: [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      <nav className="hero-nav">
        <div className="nav-logo" aria-label="Logo">{HERO_CONFIG.name[0]}</div>
        <ul className="nav-links">
          {HERO_CONFIG.navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a href={`https://github.com/${HERO_CONFIG.github}`} target="_blank" rel="noopener noreferrer" className="nav-github">
            <Github size={18} />
            <span>GitHub</span>
          </a>
        </div>
      </nav>

      <div className="hero-content">
        <p className="hero-intro">{HERO_CONFIG.intro}</p>
        <h1 className="hero-name">{HERO_CONFIG.name}</h1>
        <p className="hero-subtitle">{HERO_CONFIG.subtitle}</p>

        <div className="hero-categories">
          {HERO_CONFIG.categories.map((cat) => (
            <span key={cat} className="category-tag">
              {cat}
            </span>
          ))}
        </div>

        <div className="hero-contact">
          {HERO_CONFIG.email && (
            <a href={`mailto:${HERO_CONFIG.email}`} className="contact-item">
              <Mail size={16} />
              <span>{HERO_CONFIG.email}</span>
            </a>
          )}
          {HERO_CONFIG.github && (
            <a href={`https://github.com/${HERO_CONFIG.github}`} target="_blank" rel="noopener noreferrer" className="contact-item contact-github">
              <Github size={16} />
              <span>github.com/{HERO_CONFIG.github}</span>
            </a>
          )}
          {HERO_CONFIG.instagram && (
            <a href={`https://instagram.com/${HERO_CONFIG.instagram}`} target="_blank" rel="noopener noreferrer" className="contact-item">
              <Instagram size={16} />
              <span>{HERO_CONFIG.instagram}</span>
            </a>
          )}
          {HERO_CONFIG.linkedin && (
            <a href={`https://linkedin.com/in/${HERO_CONFIG.linkedin}`} target="_blank" rel="noopener noreferrer" className="contact-item">
              <Linkedin size={16} />
              <span>{HERO_CONFIG.linkedin}</span>
            </a>
          )}
          {HERO_CONFIG.location && (
            <div className="contact-item contact-location">
              <MapPin size={16} />
              <span>{HERO_CONFIG.location}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
