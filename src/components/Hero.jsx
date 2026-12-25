import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'

const HERO_CONFIG = {
  name: 'Jai',
  intro: 'hello, my name is',
  subtitle: 'Side A · 07 records',
  categories: [
    'Branding',
    'Packaging',
    'UI/UX',
    'Illustration',
    'Publication & Editorial',
  ],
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

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const scene = new THREE.Scene()
    scene.fog = new THREE.FogExp2(0xf6f2e9, 0.015)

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

    // ---- Vinyl Record 3D ----
    const recordGroup = new THREE.Group()

    // Outer disc (cream/off-white like reference paper)
    const outerDiscGeo = new THREE.CircleGeometry(2.4, 64)
    const outerDiscMat = new THREE.MeshStandardMaterial({
      color: 0xf6f2e9,
      roughness: 0.7,
      metalness: 0.1,
    })
    const outerDisc = new THREE.Mesh(outerDiscGeo, outerDiscMat)
    recordGroup.add(outerDisc)

    // Inner label (dark ink)
    const innerLabelGeo = new THREE.CircleGeometry(0.8, 32)
    const innerLabelMat = new THREE.MeshStandardMaterial({
      color: 0x0a0a0a,
      roughness: 0.9,
      metalness: 0.1,
    })
    const innerLabel = new THREE.Mesh(innerLabelGeo, innerLabelMat)
    recordGroup.add(innerLabel)

    // Center hole (pink accent)
    const centerHoleGeo = new THREE.RingGeometry(0.2, 0.35, 32)
    const centerHoleMat = new THREE.MeshStandardMaterial({
      color: 0xf7a8f2,
      roughness: 0.4,
      metalness: 0.6,
    })
    const centerHole = new THREE.Mesh(centerHoleGeo, centerHoleMat)
    recordGroup.add(centerHole)

    // Grooves (concentric rings)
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

    // Inner spindle (dark)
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

    // ---- Starfield / Particles (soft) ----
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
      opacity: 0.4,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ---- Animation loop ----
    let frameId
    function animate() {
      frameId = requestAnimationFrame(animate)

      const time = Date.now() * 0.001

      // Rotate record slowly (like a vinyl playing)
      recordGroup.rotation.y += 0.003
      recordGroup.rotation.z += 0.001

      // Slow float
      recordGroup.position.y = Math.sin(time * 0.4) * 0.05

      // Slow particle drift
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
            github.com/{HERO_CONFIG.github}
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
      </div>
    </section>
  )
}
