import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function StudentInfoItem() {
  return (
    <div className="student-info-line">
      <span className="student-stt">STT 29</span>
      <span className="student-sep" aria-hidden="true">•</span>
      <span className="student-name">Châu Ngọc Minh Thư</span>
      <span className="student-sep" aria-hidden="true">•</span>
      <span className="student-class">CD25CT4</span>
      <span className="student-sep" aria-hidden="true">•</span>
      <span className="student-major">Ngành Công nghệ thông tin</span>
    </div>
  )
}

function App() {
  const [count, setCount] = useState(0)
  const [isElevated, setIsElevated] = useState(false)

  const handleFrameClick = (event) => {
    if (event.target.closest('a, button')) {
      return
    }
    setIsElevated((elevated) => !elevated)
  }

  return (
    <div
      className={`frame-shell${isElevated ? ' is-elevated' : ''}`}
      onClick={handleFrameClick}
    >
      <div className="led-glow" aria-hidden="true" />
      <div className="led-border" aria-hidden="true" />

      <div className="app-frame">
        <section id="center">
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>
          <div>
            <h1>Get started</h1>
            <p>
              Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
            </p>
          </div>
          <button
            type="button"
            className="counter"
            onClick={() => setCount((count) => count + 1)}
          >
            Count is {count}
          </button>
        </section>

        <div className="ticks"></div>

        <section id="next-steps">
          <div id="docs">
            <svg className="icon" role="presentation" aria-hidden="true">
              <use href="./icons.svg#documentation-icon"></use>
            </svg>
            <h2>Documentation</h2>
            <p>Your questions, answered</p>
            <ul>
              <li>
                <a href="https://vite.dev/" target="_blank" rel="noreferrer">
                  <img className="logo" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li>
                <a href="https://react.dev/" target="_blank" rel="noreferrer">
                  <img className="button-icon" src={reactLogo} alt="" />
                  Learn more
                </a>
              </li>
            </ul>
          </div>
          <div id="social">
            <svg className="icon" role="presentation" aria-hidden="true">
              <use href="./icons.svg#social-icon"></use>
            </svg>
            <h2>Connect with us</h2>
            <p>Join the Vite community</p>
            <ul>
              <li>
                <a href="https://github.com/vitejs/vite" target="_blank" rel="noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="./icons.svg#github-icon"></use>
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a href="https://chat.vite.dev/" target="_blank" rel="noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="./icons.svg#discord-icon"></use>
                  </svg>
                  Discord
                </a>
              </li>
              <li>
                <a href="https://x.com/vite_js" target="_blank" rel="noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="./icons.svg#x-icon"></use>
                  </svg>
                  X.com
                </a>
              </li>
              <li>
                <a href="https://bsky.app/profile/vite.dev" target="_blank" rel="noreferrer">
                  <svg
                    className="button-icon"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="./icons.svg#bluesky-icon"></use>
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </section>

        <div className="ticks"></div>

        <section id="student-info" aria-label="Thông tin sinh viên">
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
        </section>
      </div>
    </div>
  )
}

export default App
