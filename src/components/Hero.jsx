import React, { useRef, useEffect } from 'react'
import * as THREE from 'three'
import { Github, Mail, MapPin, ArrowRight } from 'lucide-react'

const HERO_CONFIG = {
  name: 'Jai',
  role: 'Product Designer & Frontend Developer',
  intro: 'hello, my name is',
  tagline: 'Building digital products that are simple, useful, and beautiful.',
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
  const canvasRef = useRef(null)

  useEffect(() => {
    if (!canvasRef.current) return

    const canvas = canvasRef.current
    const scene = new THREE.Scene()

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
    renderer.setClearColor(0xffffff, 0)

    // ---- Lights ----
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
    scene.add(ambientLight)

    const pointLight = new THREE.PointLight(0xffffff, 0.8)
    pointLight.position.set(5, 5, 10)
    scene.add(pointLight)

    // ---- Abstract 3D Shape - professional floating geometry ----
    const group = new THREE.Group()

    // Icosahedron (clean, modern)
    const geo1 = new THREE.IcosahedronGeometry(1.2, 0)
    const mat1 = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      roughness: 0.3,
      metalness: 0.4,
      transparent: true,
      opacity: 0.9,
    })
    const mesh1 = new THREE.Mesh(geo1, mat1)
    mesh1.position.set(-1.5, 0.5, -2)
    group.add(mesh1)

    // Octahedron
    const geo2 = new THREE.OctahedronGeometry(0.9, 0)
    const mat2 = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.4,
      metalness: 0.3,
      transparent: true,
      opacity: 0.8,
    })
    const mesh2 = new THREE.Mesh(geo2, mat2)
    mesh2.position.set(1.5, -0.5, -3)
    group.add(mesh2)

    // Torus (small accent)
    const geo3 = new THREE.TorusGeometry(0.5, 0.12, 16, 32)
    const mat3 = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.3,
      metalness: 0.5,
      transparent: true,
      opacity: 0.7,
    })
    const mesh3 = new THREE.Mesh(geo3, mat3)
    mesh3.position.set(0, 1.5, -4)
    group.add(mesh3)

    group.position.set(0, 0, -1)
    scene.add(group)

    // ---- Soft gradient particles ----
    const particleCount = 150
    const particleGeo = new THREE.BufferGeometry()
    const particlePos = new Float32Array(particleCount * 3)
    const particleColors = new Float32Array(particleCount * 3)
    const colors = [0x2563eb, 0x10b981, 0xf59e0b]
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 20
      particlePos[i + 1] = (Math.random() - 0.5) * 20
      particlePos[i + 2] = (Math.random() - 0.5) * 10
      const c = new THREE.Color(colors[Math.floor(Math.random() * colors.length)])
      particleColors[i] = c.r
      particleColors[i + 1] = c.g
      particleColors[i + 2] = c.b
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3))
    particleGeo.setAttribute('color', new THREE.BufferAttribute(particleColors, 3))
    const particleMat = new THREE.PointsMaterial({
      size: 0.02,
      vertexColors: true,
      transparent: true,
      opacity: 0.5,
    })
    const particles = new THREE.Points(particleGeo, particleMat)
    scene.add(particles)

    // ---- Animation loop ----
    let frameId
    function animate() {
      frameId = requestAnimationFrame(animate)
      const time = Date.now() * 0.001

      mesh1.rotation.y += 0.005
      mesh1.rotation.x += 0.003
      mesh1.position.y = Math.sin(time * 0.5) * 0.1

      mesh2.rotation.y -= 0.004
      mesh2.rotation.z += 0.002
      mesh2.position.y = Math.cos(time * 0.4) * 0.08

      mesh3.rotation.x += 0.006
      mesh3.position.y = Math.sin(time * 0.3) * 0.05

      particles.rotation.y += 0.0005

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
      {/* Three.js canvas - abstract 3D background */}
      <div className="hero-canvas-wrap">
        <canvas ref={canvasRef} className="hero-canvas" />
      </div>

      {/* Decorative gradient orbs */}
      <div className="hero-orb orb-1" />
      <div className="hero-orb orb-2" />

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
