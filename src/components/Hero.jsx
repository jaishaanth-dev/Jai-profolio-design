import React, { useRef, useEffect, useState } from 'react'
import * as THREE from 'three'

const HERO_CONFIG = {
  name: 'Jai',
  intro: 'hello, my name is',
  subtitle: 'Side A · 07 records',
  categories: ['Branding', 'Packaging', 'UI/UX', 'Illustration', 'Publication & Editorial'],
  location: 'India',
  email: '',
  github: 'jaishaanth-dev',
  instagram: null,
  linkedin: null,

  navLinks: [
    { label: 'Home', href: '#top' },
    { label: 'Work', href: '#work' },
    { label: 'About', href: '#about' },
    { label: 'Say hi', href: '#say' },
  ],
}

export default function Hero() {
  const canvasRef = useRef(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0xf6f2e9, 0.02)

    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight || 1,
      0.1,
      100
    )
    camera.position.set(0, 0, 7)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0xf6f2e9, 0)

    // ---- Lights ----
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.4)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xffffff, 0.6)
    pointLight.position.set(5, 5, 10)
    scene.add(pointLight)

    // ---- Vinyl Record 3D (cream themed) ----
    const recordGroup = new THREE.Group()

    // Outer disc - cream paper color
    const outerDiscGeo = new THREE.CircleGeometry(2.4, 64)
    const outerDiscMat = new THREE.MeshStandardMaterial({
      color: 0xf6f2e9,
      roughness: 0.8,
      metalness: 0.1,
    })
    const outerDisc = new THREE.Mesh(outerDiscGeo, outerDiscMat)
    recordGroup.add(outerDisc)

    // Inner label - dark ink
    const innerLabelGeo = new THREE.CircleGeometry(0.85, 32)
    const innerLabelMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.9,
      metalness: 0.1,
    })
    const innerLabel = new THREE.Mesh(innerLabelGeo, innerLabelMat)
    recordGroup.add(innerLabel)

    // Center hole - pink accent
    const centerHoleGeo = new THREE.RingGeometry(0.2, 0.35, 32)
    const centerHoleMat = new THREE.MeshStandardMaterial({
      color: 0xf7a8f2,
      roughness: 0.4,
      metalness: 0.6,
    })
    const centerHole = new THREE.Mesh(centerHoleGeo, centerHoleMat)
    recordGroup.add(centerHole)

    // Grooves - concentric rings
    const grooveGroup = new THREE.Group()
    const grooveMat = new THREE.MeshStandardMaterial({
      color: 0xe8e4da,
      roughness: 1,
      metalness: 0,
      side: THREE.DoubleSide,
    })
    for (let r = 0.45; r < 2.3; r += 0.04) {
      const grooveGeo = new THREE.RingGeometry(r, r + 0.006, 128)
      const groove = new THREE.Mesh(grooveGeo, grooveMat)
      grooveGroup.add(groove)
    }
    recordGroup.add(grooveGroup)

    // Inner spindle - dark
    const spindleGeo = new THREE.CylinderGeometry(0.1, 0.1, 0.12, 32)
    const spindleMat = new THREE.MeshStandardMaterial({
      color: 0x333333,
      metalness: 0.8,
      roughness: 0.3,
    })
    const spindle = new THREE.Mesh(spindleGeo, spindleMat)
    spindle.rotation.x = Math.PI / 2
    recordGroup.add(spindle)

    recordGroup.position.set(0, 0, -1.5)
    recordGroup.rotation.x = -0.25
    recordGroup.rotation.z = 0.15
    scene.add(recordGroup)

    // ---- Soft starfield particles ----
    const particleCount = 200
    const particleGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i++) {
      particlePos[i] = (Math.random() - 0.5) * 25
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0x5ee38a,
      size: 0.015,
      transparent: true,
      opacity: 0.3,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ---- Animation loop ----
    let frameId
    function animate() {
      frameId = requestAnimationFrame(animate)

      const time = Date.now() * 0.001

      recordGroup.rotation.y += 0.003
      recordGroup.rotation.z += 0.001
      recordGroup.position.y = Math.sin(time * 0.4) * 0.05

      particles.rotation.y += 0.0003

      renderer.render(scene, camera)
    }
    animate()

    // ---- Handle resize ----
    function onResize() {
      const width = canvas.clientWidth
      const height = canvas.clientHeight
      camera.aspect = width / height || 1
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }
    window.addEventListener('resize', onResize)

    // Mark ready after mount for animations
    setReady(true)

    // ---- Cleanup ----
    return () => {
      cancelAnimationFrame(frameId)
      window.removeEventListener('resize', onResize)
      renderer.dispose()
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose()
        if (obj.material) obj.material.dispose()
      })
    }
  }, [])

  return (
    <section className={`hero ${ready ? 'ready' : ''}`} id="top">
      {/* Custom crosshair cursor */}
      <div className="hero-cursor" />

      {/* Three.js canvas - vinyl record background */}
      <div className="hero-canvas-wrap">
        <canvas ref={canvasRef} className="hero-canvas" />
      </div>

      {/* Noise overlay texture */}
      <div className="hero-noise" />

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
            github.com/{HERO_CONFIG.github}
          </a>
        </div>
      </nav>

      {/* Categories at top center */}
      <div className="hero-categories">
        {HERO_CONFIG.categories.map((cat) => (
          <span key={cat} className="category-tag">{cat}</span>
        ))}
      </div>

      {/* Name with animated underline (like reference .hi) */}
      <div className="hero-name-wrap">
        <span className="hero-name-label">{HERO_CONFIG.intro}</span>
        <h1 className="hero-name">
          <span className="hero-name-text">{HERO_CONFIG.name}</span>
          <svg
            className="hero-name-underline"
            width="100%"
            height="44"
            viewBox="0 0 1000 44"
            fill="none"
          >
            <path
              className="hero-name-underline-path"
              d="M10 38 Q500 38 990 38"
              stroke="#f7a8f2"
              strokeWidth="10"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="1000"
              strokeDashoffset="1000"
            />
            <path
              className="hero-name-underline-path-2"
              d="M10 38 Q500 38 990 38"
              stroke="#f7a8f2"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.5"
              strokeDasharray="1000"
              strokeDashoffset="1000"
            />
          </svg>
          <span className="hero-name-record">
            {/* small record icon */}
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" fill="#0a0a0a" stroke="#0a0a0a" strokeWidth="1" />
              <circle cx="10" cy="10" r="3" fill="#f7a8f2" stroke="#0a0a0a" strokeWidth="1" />
              <circle cx="10" cy="10" r="0.7" fill="#0a0a0a" />
            </svg>
          </span>
        </h1>
        <p className="hero-subtitle">{HERO_CONFIG.subtitle}</p>
      </div>

      {/* Bio on left */}
      <div className="hero-bio">
        <p className="hero-bio-lead">{HERO_CONFIG.name}</p>
        <p className="hero-bio-text">
          Designer based in {HERO_CONFIG.location}. Working across{' '}
          <mark className="hero-bio-mark">Branding</mark>,{' '}
          <mark className="hero-bio-mark">Packaging</mark>,{' '}
          <mark className="hero-bio-mark">UI/UX</mark>,{' '}
          <mark className="hero-bio-mark">Illustration</mark>, and{' '}
          <mark className="hero-bio-mark">Publication & Editorial</mark>.
        </p>
      </div>

      {/* Contact on left bottom */}
      <div className="hero-contact">
        {HERO_CONFIG.github && (
          <a
            href={`https://github.com/${HERO_CONFIG.github}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-item contact-github"
          >
            github.com/{HERO_CONFIG.github}
          </a>
        )}
        {HERO_CONFIG.location && (
          <div className="contact-item contact-location">
            {HERO_CONFIG.location}
          </div>
        )}
      </div>

      <div className="hero-content-overlay" />
    </section>
  )
}
