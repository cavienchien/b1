import { useEffect, useId, useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

const THEMES = [
  {
    id: 'obsidian',
    label: 'Đen Tuyền',
    swatch: '#161422',
    accent: '#ffd86b',
    pillBg: 'rgba(24, 21, 34, 0.92)',
    pillText: '#fff5d6',
    pillBorder: 'rgba(255, 216, 107, 0.68)',
    pillGlow: 'rgba(255, 216, 107, 0.42)',
  },
  {
    id: 'burgundy',
    label: 'Đỏ Rượu',
    swatch: '#9c1132',
    accent: '#ffe28c',
    pillBg: 'rgba(128, 14, 42, 0.88)',
    pillText: '#fff2e6',
    pillBorder: 'rgba(255, 110, 144, 0.82)',
    pillGlow: 'rgba(224, 42, 88, 0.48)',
  },
  {
    id: 'forest',
    label: 'Xanh Rêu',
    swatch: '#0f6b47',
    accent: '#ffe082',
    pillBg: 'rgba(12, 86, 56, 0.88)',
    pillText: '#eefcf4',
    pillBorder: 'rgba(64, 216, 152, 0.78)',
    pillGlow: 'rgba(34, 190, 128, 0.44)',
  },
  {
    id: 'ivory',
    label: 'Kem Ngà',
    swatch: '#fff5dc',
    accent: '#d49a2a',
    pillBg: 'rgba(252, 241, 214, 0.94)',
    pillText: '#23170b',
    pillBorder: 'rgba(196, 142, 36, 0.88)',
    pillGlow: 'rgba(246, 212, 134, 0.5)',
  },
]

function StudentInfoItem() {
  return (
    <div className="student-info-line">
      <span className="student-stt">STT 29</span>
      <span className="student-sep" aria-hidden="true">✦</span>
      <span className="student-name">Châu Ngọc Minh Thư</span>
      <span className="student-sep" aria-hidden="true">✦</span>
      <span className="student-class">CD25CT4</span>
      <span className="student-sep" aria-hidden="true">✦</span>
      <span className="student-major">Ngành Công nghệ thông tin</span>
    </div>
  )
}

function App() {
  const [vaultState, setVaultState] = useState('locked') // 'locked' | 'unlocking' | 'open'
  const [theme, setTheme] = useState('obsidian')
  const [marqueePaused, setMarqueePaused] = useState(false)

  const sealPathId = useId()
  const unlockTimerRef = useRef(null)
  const bentoGridRef = useRef(null)
  const sealStageRef = useRef(null)
  const heroStageRef = useRef(null)
  const cursorAuraRef = useRef(null)
  const rafSpotlightRef = useRef(null)
  const rafTiltRef = useRef(null)
  const rafCursorRef = useRef(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  useEffect(() => {
    return () => {
      if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current)
      if (rafSpotlightRef.current) window.cancelAnimationFrame(rafSpotlightRef.current)
      if (rafTiltRef.current) window.cancelAnimationFrame(rafTiltRef.current)
      if (rafCursorRef.current) window.cancelAnimationFrame(rafCursorRef.current)
    }
  }, [])

  const handleAppPointerMove = (event) => {
    const aura = cursorAuraRef.current
    if (!aura) return
    const { clientX, clientY } = event
    if (rafCursorRef.current) window.cancelAnimationFrame(rafCursorRef.current)
    rafCursorRef.current = window.requestAnimationFrame(() => {
      aura.style.opacity = '1'
      aura.style.transform = `translate3d(${clientX}px, ${clientY}px, 0)`
    })
  }

  const handleAppPointerLeave = () => {
    const aura = cursorAuraRef.current
    if (!aura) return
    aura.style.opacity = '0'
  }

  const handleOpenVault = () => {
    if (vaultState !== 'locked') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      setVaultState('open')
      return
    }
    setVaultState('unlocking')
    unlockTimerRef.current = window.setTimeout(() => {
      setVaultState('open')
    }, 460)
  }

  const handleLockVault = () => {
    if (unlockTimerRef.current) window.clearTimeout(unlockTimerRef.current)
    setVaultState('locked')
  }

  const handleVaultPointerMove = (event) => {
    const el = sealStageRef.current
    if (!el || vaultState !== 'locked') return
    const { clientX, clientY } = event
    if (rafTiltRef.current) window.cancelAnimationFrame(rafTiltRef.current)
    rafTiltRef.current = window.requestAnimationFrame(() => {
      const rect = el.getBoundingClientRect()
      const nx = (clientX - rect.left) / rect.width - 0.5
      const ny = (clientY - rect.top) / rect.height - 0.5
      el.style.setProperty('--tilt-y', `${(nx * 14).toFixed(2)}deg`)
      el.style.setProperty('--tilt-x', `${(-ny * 14).toFixed(2)}deg`)
      el.style.setProperty('--light-x', `${((nx + 0.5) * 100).toFixed(1)}%`)
      el.style.setProperty('--light-y', `${((ny + 0.5) * 100).toFixed(1)}%`)
    })
  }

  const handleVaultPointerLeave = () => {
    const el = sealStageRef.current
    if (!el) return
    el.style.setProperty('--tilt-x', '0deg')
    el.style.setProperty('--tilt-y', '0deg')
  }

  const handleBentoPointerMove = (event) => {
    const grid = bentoGridRef.current
    if (!grid) return
    const { clientX, clientY } = event
    if (rafSpotlightRef.current) window.cancelAnimationFrame(rafSpotlightRef.current)
    rafSpotlightRef.current = window.requestAnimationFrame(() => {
      const cards = grid.querySelectorAll('.bento-card')
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect()
        card.style.setProperty('--mx', `${(clientX - rect.left).toFixed(1)}px`)
        card.style.setProperty('--my', `${(clientY - rect.top).toFixed(1)}px`)
      })

      const hero = heroStageRef.current
      if (hero) {
        const rect = hero.getBoundingClientRect()
        const nx = Math.max(-0.5, Math.min(0.5, (clientX - rect.left) / rect.width - 0.5))
        const ny = Math.max(-0.5, Math.min(0.5, (clientY - rect.top) / rect.height - 0.5))
        hero.style.setProperty('--hero-ry', `${(nx * 18).toFixed(2)}deg`)
        hero.style.setProperty('--hero-rx', `${(-ny * 14).toFixed(2)}deg`)
      }
    })
  }

  const isOpen = vaultState === 'open'

  return (
    <div
      className={`vault-app vault-app--${vaultState}`}
      data-theme={theme}
      onPointerMove={handleAppPointerMove}
      onPointerLeave={handleAppPointerLeave}
    >
      {/* Global Golden Cursor Aura */}
      <div className="cursor-aura" ref={cursorAuraRef} aria-hidden="true">
        <span className="cursor-aura-glow" />
        <span className="cursor-aura-ring" />
      </div>

      {/* Ambient luxury glow backdrop */}
      <div className="ambient-backdrop" aria-hidden="true">
        <div className="ambient-orb ambient-orb--gold" />
        <div className="ambient-orb ambient-orb--accent" />
        <div className="ambient-grid" />
      </div>

      {/* PHASE 2: Illuminated Royal Bento Interior */}
      <main
        className={`vault-interior${isOpen ? ' is-revealed' : ''}`}
        aria-hidden={!isOpen}
        inert={!isOpen ? '' : undefined}
        onPointerMove={handleBentoPointerMove}
      >
        <header className="royal-topbar">
          <div className="royal-brand">
            <span className="brand-crest" aria-hidden="true">29</span>
            <div className="brand-meta">
              <span className="brand-eyebrow">Royal Vault Edition</span>
              <span className="brand-owner">Châu Ngọc Minh Thư • CD25CT4</span>
            </div>
          </div>

          <div className="topbar-controls">
            <div className="theme-switcher" role="group" aria-label="Chọn bảng màu">
              {THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={`theme-pill${theme === item.id ? ' is-active' : ''}`}
                  aria-pressed={theme === item.id}
                  style={{
                    '--pill-bg': item.pillBg,
                    '--pill-text': item.pillText,
                    '--pill-border': item.pillBorder,
                    '--pill-glow': item.pillGlow,
                  }}
                  onClick={() => setTheme(item.id)}
                >
                  <span
                    className="theme-swatch"
                    aria-hidden="true"
                    style={{
                      background: `radial-gradient(circle at 30% 28%, ${item.accent} 0%, ${item.swatch} 62%)`,
                      boxShadow: `0 0 10px ${item.pillGlow}`,
                    }}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="lock-button"
              onClick={handleLockVault}
            >
              <span className="lock-icon" aria-hidden="true">❖</span>
              <span>Khóa kho báu</span>
            </button>
          </div>
        </header>

        <div className="bento-grid" ref={bentoGridRef}>
          {/* Hero Centerpiece Card */}
          <section className="bento-card bento-card--hero" aria-labelledby="hero-title">
            <div className="card-spotlight" aria-hidden="true" />
            <div className="card-border-glow" aria-hidden="true" />
            <div className="hero-layout">
              <div className="hero-visual" ref={heroStageRef}>
                <div className="hero-3d-stage">
                  <div className="orbit-ring orbit-ring--outer" aria-hidden="true" />
                  <div className="orbit-ring orbit-ring--middle" aria-hidden="true" />
                  <div className="orbit-ring orbit-ring--inner" aria-hidden="true" />
                  <div className="hero-core">
                    <img src={reactLogo} className="core-react" alt="React logo" />
                    <img src={viteLogo} className="core-vite" alt="Vite logo" />
                  </div>
                </div>
              </div>

              <div className="hero-copy">
                <span className="royal-tag">STT 29 • Ngành Công nghệ thông tin</span>
                <h1 id="hero-title" className="gold-foil-text">
                  Châu Ngọc Minh Thư
                </h1>
                <p className="hero-subtitle">
                  Không gian ứng dụng web React &amp; Vite phong cách <strong>Royal Vault</strong>.
                  Chỉnh sửa <code>src/App.jsx</code> và lưu để trải nghiệm <code>HMR</code> tức thì.
                </p>
              </div>
            </div>
          </section>

          {/* Documentation Card */}
          <section className="bento-card" id="docs" aria-labelledby="docs-title">
            <div className="card-spotlight" aria-hidden="true" />
            <div className="card-border-glow" aria-hidden="true" />
            <div className="card-header">
              <div className="card-icon-badge" aria-hidden="true">
                <svg className="icon" role="presentation" aria-hidden="true">
                  <use href="./icons.svg#documentation-icon"></use>
                </svg>
              </div>
              <div>
                <h2 id="docs-title">Documentation</h2>
                <p className="card-desc">Your questions, answered</p>
              </div>
            </div>
            <ul className="link-grid">
              <li>
                <a className="gold-link" href="https://vite.dev/" target="_blank" rel="noreferrer">
                  <img className="link-logo" src={viteLogo} alt="" />
                  <span>Explore Vite</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a className="gold-link" href="https://react.dev/" target="_blank" rel="noreferrer">
                  <img className="link-logo" src={reactLogo} alt="" />
                  <span>Learn more</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </section>

          {/* Social / Community Card */}
          <section className="bento-card" id="social" aria-labelledby="social-title">
            <div className="card-spotlight" aria-hidden="true" />
            <div className="card-border-glow" aria-hidden="true" />
            <div className="card-header">
              <div className="card-icon-badge" aria-hidden="true">
                <svg className="icon" role="presentation" aria-hidden="true">
                  <use href="./icons.svg#social-icon"></use>
                </svg>
              </div>
              <div>
                <h2 id="social-title">Connect with us</h2>
                <p className="card-desc">Join the Vite community</p>
              </div>
            </div>
            <ul className="link-grid link-grid--two">
              <li>
                <a
                  className="gold-link"
                  href="https://github.com/vitejs/vite"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="./icons.svg#github-icon"></use>
                  </svg>
                  <span>GitHub</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  className="gold-link"
                  href="https://chat.vite.dev/"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="./icons.svg#discord-icon"></use>
                  </svg>
                  <span>Discord</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  className="gold-link"
                  href="https://x.com/vite_js"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="./icons.svg#x-icon"></use>
                  </svg>
                  <span>X.com</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
              <li>
                <a
                  className="gold-link"
                  href="https://bsky.app/profile/vite.dev"
                  target="_blank"
                  rel="noreferrer"
                >
                  <svg className="button-icon" role="presentation" aria-hidden="true">
                    <use href="./icons.svg#bluesky-icon"></use>
                  </svg>
                  <span>Bluesky</span>
                  <span className="link-arrow" aria-hidden="true">↗</span>
                </a>
              </li>
            </ul>
          </section>
        </div>

        {/* Bottom Royal Ribbon Marquee */}
        <footer
          id="student-info"
          className={`royal-ribbon${marqueePaused ? ' is-paused' : ''}`}
          aria-label="Thông tin sinh viên"
        >
          <div className="marquee-viewport">
            <div className="marquee-track">
              <div className="marquee-group">
                <StudentInfoItem />
              </div>
              <div className="marquee-group marquee-clone" aria-hidden="true">
                <StudentInfoItem />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="marquee-toggle"
            onClick={() => setMarqueePaused((paused) => !paused)}
          >
            {marqueePaused ? 'Chạy chữ' : 'Tạm dừng'}
          </button>
        </footer>
      </main>

      {/* PHASE 1: Locked Royal Vault Doors & 3D Golden Seal */}
      <div
        className={`vault-overlay vault-overlay--${vaultState}`}
        aria-hidden={isOpen}
        inert={isOpen ? '' : undefined}
        ref={sealStageRef}
        onPointerMove={handleVaultPointerMove}
        onPointerLeave={handleVaultPointerLeave}
      >
        {/* Left & Right 3D Metallic Doors */}
        <div className="vault-door vault-door--left" aria-hidden="true">
          <div className="door-panel-frame" />
          <div className="door-seam-highlight" />
        </div>
        <div className="vault-door vault-door--right" aria-hidden="true">
          <div className="door-panel-frame" />
          <div className="door-seam-highlight" />
        </div>

        {/* Golden seam light beam during unlock */}
        <div className="vault-seam-beam" aria-hidden="true" />

        {/* Center 3D Golden Seal Interactive Trigger */}
        <div className="seal-container">
          <div className="seal-kicker">ROYAL VAULT • B1 REACT ATELIER</div>

          <button
            type="button"
            className="golden-seal"
            onClick={handleOpenVault}
            aria-label="Mở kho báu Royal Vault của Châu Ngọc Minh Thư"
          >
            <span className="seal-halo" aria-hidden="true" />

            {/* Outer Engraved Compass Ring */}
            <svg
              className="seal-svg seal-svg--outer"
              viewBox="0 0 260 260"
              aria-hidden="true"
            >
              <defs>
                <path
                  id={sealPathId}
                  d="M 130, 130 m -98, 0 a 98,98 0 1,1 196,0 a 98,98 0 1,1 -196,0"
                />
              </defs>
              <circle cx="130" cy="130" r="122" className="seal-stroke-thin" />
              <circle cx="130" cy="130" r="114" className="seal-stroke-dashed" />
              <circle cx="130" cy="130" r="82" className="seal-stroke-thin" />
              <text className="seal-circular-text">
                <textPath href={`#${sealPathId}`} startOffset="0%">
                  ✦ STT 29 ✦ CHÂU NGỌC MINH THƯ ✦ CD25CT4 ✦ CÔNG NGHỆ THÔNG TIN
                </textPath>
              </text>
            </svg>

            {/* Counter-rotating Beveled Inner Ring */}
            <span className="seal-ring-mid" aria-hidden="true" />

            {/* Raised 3D Gold Medallion Core */}
            <span className="seal-core">
              <span className="seal-sheen" aria-hidden="true" />
              <span className="seal-monogram">29</span>
              <span className="seal-sub">OPEN</span>
            </span>
          </button>

          <p className="seal-prompt">
            Chạm ấn triện vàng để mở kho báu
          </p>
        </div>
      </div>
    </div>
  )
}

export default App
