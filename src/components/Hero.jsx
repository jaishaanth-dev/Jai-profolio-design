import React, { useRef, useEffect } from 'react'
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

export default function Hero() {
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0x000000, 0.02)

    const camera = new THREE.PerspectiveCamera(
      45,
      canvas.clientWidth / canvas.clientHeight || 1,
      0.1,
      100
    )
    camera.position.set(0, 0, 6)

    const renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      preserveDrawingBuffer: true,
    })
    renderer.setSize(canvas.clientWidth, canvas.clientHeight)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setClearColor(0x000000, 0)

    // ---- Lights ----
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.3)
    scene.add(ambientLight)

    const pointLight1 = new THREE.PointLight(0xffffff, 0.5)
    pointLight1.position.set(10, 10, 10)
    scene.add(pointLight1)

    const pointLight2 = new THREE.PointLight(0x8888ff, 0.3)
    pointLight2.position.set(-10, -10, -10)
    scene.add(pointLight2)

    // ---- Vinyl Record 3D Element ----
    const recordGroup = new THREE.Group()

    // Outer disc
    const outerDiscGeo = new THREE.CircleGeometry(2.2, 64)
    const outerDiscMat = new THREE.MeshStandardMaterial({
      color: 0x111111,
      roughness: 0.8,
      metalness: 0.2,
    })
    const outerDisc = new THREE.Mesh(outerDiscGeo, outerDiscMat)
    recordGroup.add(outerDisc)

    // Inner label
    const innerLabelGeo = new THREE.CircleGeometry(0.7, 32)
    const innerLabelMat = new THREE.MeshStandardMaterial({
      color: 0x000000,
      roughness: 0.9,
      metalness: 0.1,
    })
    const innerLabel = new THREE.Mesh(innerLabelGeo, innerLabelMat)
    recordGroup.add(innerLabel)

    // Center hole (ring)
    const centerHoleGeo = new THREE.RingGeometry(0.15, 0.25, 32)
    const centerHoleMat = new THREE.MeshStandardMaterial({
      color: 0x333333,
      roughness: 0.5,
      metalness: 0.8,
    })
    const centerHole = new THREE.Mesh(centerHoleGeo, centerHoleMat)
    recordGroup.add(centerHole)

    // Grooves (concentric rings)
    const grooveGroup = new THREE.Group()
    const grooveMat = new THREE.MeshStandardMaterial({
      color: 0x222222,
      roughness: 1,
      metalness: 0,
      side: THREE.DoubleSide,
    })
    for (let r = 0.35; r < 2.1; r += 0.05) {
      const grooveGeo = new THREE.RingGeometry(r, r + 0.008, 128)
      const groove = new THREE.Mesh(grooveGeo, grooveMat)
      grooveGroup.add(groove)
    }
    recordGroup.add(grooveGroup)

    // Inner spindle
    const spindleGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.1, 32)
    const spindleMat = new THREE.MeshStandardMaterial({
      color: 0x555555,
      metalness: 0.8,
      roughness: 0.3,
    })
    const spindle = new THREE.Mesh(spindleGeo, spindleMat)
    spindle.rotation.x = Math.PI / 2
    recordGroup.add(spindle)

    recordGroup.position.set(0, 0, -1)
    recordGroup.rotation.x = -0.3
    recordGroup.rotation.z = 0.2
    scene.add(recordGroup)

    // ---- Starfield / Particles ----
    const particleCount = 300
    const particleGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)
    for (let i = 0; i < particleCount * 3; i++) {
      particlePos[i] = (Math.random() - 0.5) * 20
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    const particleMat = new THREE.PointsMaterial({
      color: 0xffffff,
      size: 0.02,
      transparent: true,
      opacity: 0.6,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ---- Animation loop ----
    let frameId
    function animate() {
      frameId = requestAnimationFrame(animate)

      const time = Date.now() * 0.001

      // Rotate record slowly
      recordGroup.rotation.y += 0.004
      recordGroup.rotation.z += 0.0015

      // Rotate particles slowly
      particles.rotation.y += 0.0005

      // Floating effect
      recordGroup.position.y = Math.sin(time * 0.5) * 0.1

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
    <section className="hero" id="top">
      {/* Three.js canvas - vinyl record background */}
      <div className="hero-canvas-wrap">
        <canvas ref={canvasRef} className="hero-canvas" />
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

      <div className="hero-content-overlay">
        <p className="hero-intro">{HERO_CONFIG.intro}</p>
        <h1 className="hero-name">{HERO_CONFIG.name}</h1>
        <p className="hero-subtitle">{HERO_CONFIG.subtitle}</p>

        <div className="hero-categories">
          {HERO_CONFIG.categories.map((cat) => (
            <span key={cat} className="category-tag">{cat}</span>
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
