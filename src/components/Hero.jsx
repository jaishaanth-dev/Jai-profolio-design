import React, { useState, useEffect } from 'react'
import { Github, Mail, MapPin, ArrowRight, Sparkles } from 'lucide-react'

const HERO_CONFIG = {
  name: 'Jai',
  role: 'Product Designer & Frontend Developer',
  intro: 'hello, my name is',
  tagline:
    'I design and build digital products that are simple, useful, and beautiful — blending thoughtful UX with clean code.',
  categories: ['Product Design', 'Frontend Development', 'UI/UX', 'React', 'Node.js'],
  location: 'India',
  email: '',
  github: 'jaishaanth-dev',
  instagram: null,
  linkedin: null,

  navLinks: [
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
}

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <section className={`hero ${isVisible ? 'visible' : ''}`} id="top">
      {/* Background gradient mesh */}
      <div className="hero-bg">
        <div className="mesh-gradient">
          <div className="blob blob-1" />
          <div className="blob blob-2" />
          <div className="blob blob-3" />
        </div>
        <div className="hero-overlay" />
      </div>

      {/* Sparkles decoration */}
      <div className="sparkles">
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
        <span className="sparkle" />
      </div>

      <nav className="hero-nav">
        <div className="nav-brand">{HERO_CONFIG.name[0]}</div>
        <ul className="nav-links">
          {HERO_CONFIG.navLinks.map((link) => (
            <li key={link.label}>
              <a href={link.href}>{link.label}</a>
            </li>
          ))}
        </ul>
        <div className="nav-actions">
          <a
            href={`https://github.com/${HERO_CONFIG.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-github"
          >
            <Github size={16} />
            <span>GitHub</span>
          </a>
        </div>
      </nav>

      <div className="hero-content">
        <p className="hero-intro">{HERO_CONFIG.intro}</p>
        <h1 className="hero-name">{HERO_CONFIG.name}</h1>
        <p className="hero-role">{HERO_CONFIG.role}</p>
        <p className="hero-tagline">{HERO_CONFIG.tagline}</p>

        <div className="hero-categories">
          {HERO_CONFIG.categories.map((cat) => (
            <span key={cat} className="category-tag">{cat}</span>
          ))}
        </div>

        <div className="hero-actions">
          <a
            href={`https://github.com/${HERO_CONFIG.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
          >
            View my work <ArrowRight size={18} />
          </a>
          <a href="#contact" className="btn btn-outline">
            Contact me
          </a>
        </div>

        <div className="hero-contact">
          {HERO_CONFIG.email && (
            <a href={`mailto:${HERO_CONFIG.email}`} className="contact-item">
              <Mail size={14} />
              <span>{HERO_CONFIG.email}</span>
            </a>
          )}
          {HERO_CONFIG.github && (
            <a
              href={`https://github.com/${HERO_CONFIG.github}`}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-item contact-github"
            >
              <Github size={14} />
              <span>github.com/{HERO_CONFIG.github}</span>
            </a>
          )}
          {HERO_CONFIG.location && (
            <div className="contact-item contact-location">
              <MapPin size={14} />
              <span>{HERO_CONFIG.location}</span>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
