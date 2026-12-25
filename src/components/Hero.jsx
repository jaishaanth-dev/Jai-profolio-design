import React, { useRef, useEffect } from 'react'
import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, Stars } from '@react-three/drei'
import * as THREE from 'three'
import { Github, Mail, MapPin } from 'lucide-react'

const HERO_CONFIG = {
  // ==================== CUSTOMIZE THESE ====================
  name: 'Jai',
  intro: 'hello, my name is',
  subtitle: 'Builder · Creator',
  categories: [
    'Frontend',
    'React',
    'UI/UX',
    'JavaScript',
    'Node.js',
    'Open Source',
  ],
  location: 'India',
  email: '',
  github: 'jaishaanth-dev',
  instagram: null,
  linkedin: null,
  // =========================================================

  navLinks: [
    { label: 'Sound', href: '#sound' },
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ],
}

// Three.js Background - subtle rotating torus knot (record-like geometry)
function RecordBackground() {
  const meshRef = useRef()

  useEffect(() => {
    const animate = () => {
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.005
        meshRef.current.rotation.z += 0.002
        meshRef.current.rotation.x += 0.003
        requestAnimationFrame(animate)
      }
    }
    animate()
  }, [])

  return (
    <mesh ref={meshRef} position={[0, 0, -5]}>
      <torusKnotGeometry args={[1, 0.3, 100, 16]} />
      <meshStandardMaterial
        color="#1a1a1a"
        wireframe
        transparent
        opacity={0.15}
      />
    </mesh>
  )
}

function CanvasBackground() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 45 }}
      shadows
      gl={{ antialias: true, alpha: true, preserveDrawingBuffer: true }}
    >
      <ambientLight intensity={0.3} />
      <pointLight position={[10, 10, 10]} intensity={0.5} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      <RecordBackground />
      <Stars radius={100} depth={50} count={150} factor={4} saturation={0} fade speed={1} />
      <OrbitControls makeDefault enableZoom={false} enableRotate={false} enablePan={false} />
    </Canvas>
  )
}

export default function Hero() {
  return (
    <section className="hero" id="top">
      {/* Three.js background canvas */}
      <div className="hero-canvas-wrap">
        <CanvasBackground />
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
            <span>github.com/{HERO_CONFIG.github}</span>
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
