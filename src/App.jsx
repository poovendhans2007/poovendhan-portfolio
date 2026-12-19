import { useState, useEffect } from 'react'

const D = import.meta.env.BASE_URL + 'docs/'

const levels = [
  { id: 'about', n: 'Level 1', title: 'About me', glow: 'violet' },
  { id: 'skills', n: 'Level 2', title: 'Inventory', glow: 'blue' },
  { id: 'work', n: 'Level 3', title: 'Quests', glow: 'amber' },
  { id: 'loot', n: 'Level 4', title: 'Loot & badges', glow: 'green' },
  { id: 'contact', n: 'Final level', title: "Let's connect", glow: 'blue' },
]

const inventory = [
  ['Languages', ['Python', 'Java', 'C']],
  ['Frontend', ['HTML', 'CSS', 'JavaScript', 'React']],
  ['Tools', ['Git', 'GitHub', 'VS Code', 'Python IDLE']],
  ['Core', ['Data Structures & Algorithms']],
]

const quests = [
  { name: 'SplitPay.ai', tag: 'Live demo', demo: 'https://codewithpoovendhan.github.io/splitpay.ai/',
    text: 'A live web app I built and deployed on GitHub Pages. Open it and try it yourself.' },
  { name: 'Harbor Container Detector', tag: '1st place, Ship-Up Hackathon', demo: 'https://poovendhans2007.github.io/harbour-project/',
    text: 'Built in 6 hours as the frontend developer. It identifies and tracks harbor containers by their unique Container IDs, with no physical sensors.',
    stack: 'HTML, CSS, JavaScript' },
  { name: 'AI-Based Traffic Signal Simulation', tag: '4th place, Yutsava’26 Project Expo',
    text: 'Team project that uses YOLO to detect and count vehicles in real time and manage traffic signals.',
    stack: 'Python, YOLO' },
]

const loot = [
  { t: 'Best Innovation, Project Expo', s: 'SREC Utsava’26, 30–31 Jan 2026', f: 'utsava26-best-innovation.pdf' },
  { t: '1st place, Ship-Up Hackathon', s: 'K.S.R. College of Engineering, 29 Apr 2026', f: 'shipup-hackathon-1st-place.pdf' },
  { t: 'GenAI Powered Data Analytics', s: 'TATA x Forage job simulation, 10 Dec 2026', f: 'forage-tata-genai-analytics.pdf' },
]
const more = ['National level paper presentation at PSGTech', 'Y-Hack (IEEE) 24-hour hackathon at KPRIET',
  'Computer Vision Onramp (MathWorks)', 'Learn Fusion for CAD in 90 minutes (Autodesk)']

export default function App() {
  const [resume, setResume] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const k = (e) => e.key === 'Escape' && (setResume(false), setMenuOpen(false))
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <header className="top">
        <a className="logo" href="#home" aria-label="Poovendhan home">PS</a>
        <button className="menu-toggle" type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span /><span />
        </button>
        <nav className={menuOpen ? 'nav-open' : ''} aria-label="Main navigation">
          {levels.map(l => <a key={l.id} href={'#' + l.id} onClick={closeMenu}>{l.title}</a>)}
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="stars" />
        <img className="profile-photo" src={import.meta.env.BASE_URL + 'images/profile-photo.png'} alt="Portrait of Poovendhan S" />
        <p className="hi">Hi, I'm</p>
        <h1>Poovendhan S</h1>
        <p className="role">Frontend developer, CS undergrad</p>
        <p className="tag">I build web apps that feel good to use, and I like winning hackathons while I'm at it.</p>
        <div className="ridge" />
      </section>

      <main className="trail">
        <Level l={levels[0]} side="r">
          <p>I'm a B.E. Computer Science student at K.S.R. College of Engineering, Tiruchengode, with a 9.1 CGPA. I started with Java and DSA, then fell for the frontend: turning an idea into something you can click.</p>
          <p>Most of what I know comes from hackathons and project expos, where there's a deadline and a team counting on you.</p>
          <button className="btn" onClick={() => setResume(true)}>Open my resume</button>
          <a className="btn ghost" href={D + 'Poovendhan_S_Resume.pdf'} download>Download PDF</a>
        </Level>

        <Level l={levels[1]} side="l">
          <div className="inv">
            {inventory.map(([g, items]) => (
              <div key={g}><h4>{g}</h4>{items.map(i => <span className="chip" key={i}>{i}</span>)}</div>
            ))}
          </div>
        </Level>

        <Level l={levels[2]} side="r">
          {quests.map(q => (
            <article className="quest" key={q.name}>
              <h4>{q.name}</h4><small>{q.tag}</small>
              <p>{q.text}</p>
              {q.stack && <p className="stack">Built with {q.stack}</p>}
              {q.demo && <a className="btn sm" href={q.demo} target="_blank" rel="noreferrer">Play the live demo</a>}
            </article>
          ))}
        </Level>

        <Level l={levels[3]} side="l">
          {loot.map(c => (
            <a className="cert" key={c.f} href={D + c.f} target="_blank" rel="noreferrer">
              <span className="medal" aria-hidden>★</span>
              <span><b>{c.t}</b><br /><small>{c.s}</small></span>
            </a>
          ))}
          <ul className="more">{more.map(m => <li key={m}>{m}</li>)}</ul>
        </Level>

        <Level l={levels[4]} side="r">
          <p>Got a project, an internship, or a hackathon team that needs a frontend dev? Message me.</p>
          <ul className="links">
            <li><a href="mailto:poovendhans468@gmail.com">poovendhans468@gmail.com</a></li>
            <li><a href="tel:+917708587311">+91 77085 87311</a></li>
            <li><a href="https://github.com/poovendhans2007" target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="https://www.linkedin.com/in/poovendhan-s-21a907380" target="_blank" rel="noreferrer">LinkedIn</a></li>
          </ul>
        </Level>
      </main>

      <footer>Made by Poovendhan S. Tiruppur, Tamil Nadu.</footer>

      {resume && (
        <div className="modal" onClick={() => setResume(false)} role="dialog" aria-label="Resume">
          <div onClick={e => e.stopPropagation()}>
            <button className="x" onClick={() => setResume(false)} aria-label="Close">Close</button>
            <img src={D + 'resume.png'} alt="Poovendhan S resume" />
          </div>
        </div>
      )}
    </>
  )
}

function Level({ l, side, children }) {
  return (
    <section id={l.id} className={'level ' + side}>
      <div className={'cave ' + l.glow}><span className="sign">{l.n}</span></div>
      <div className="card"><h2>{l.title}</h2>{children}</div>
    </section>
  )
}
