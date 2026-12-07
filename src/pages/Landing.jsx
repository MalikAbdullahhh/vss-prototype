import { useNavigate } from 'react-router-dom'
import './Landing.css'

const features = [
  { icon: '🤖', title: 'AI Study Assistance', desc: 'Summarize notes, generate quizzes, and get instant help with your studies' },
  { icon: '👥', title: 'Live Collaboration', desc: 'Work together in real-time with text, audio, and video chat' },
  { icon: '📁', title: 'File Sharing', desc: 'Upload and organize study materials with your group instantly' },
  { icon: '🔍', title: 'Smart Detection', desc: 'AI-powered similarity check to avoid duplicate work across your team' },
]

const faqs = [
  { q: 'What is Virtual Study Space?', a: 'Virtual Study Space is an online virtual study room platform for university students. It brings group study rooms with video and chat, a Pomodoro timer, a study planner, notes, file sharing and an AI study assistant into one web app, so a study group does not have to juggle five different tools.' },
  { q: 'How do online study rooms work here?', a: 'You create or join a room for a subject, then study together with video, voice and text chat. Inside the room everyone can share files and notes, and each member can run a 25-minute Pomodoro focus timer and track tasks in the study planner.' },
  { q: 'What can the AI study assistant do?', a: 'The AI study assistant is designed to explain a concept, summarize a document, generate a quiz from a topic, paraphrase text and give study tips, so you can revise faster between group sessions.' },
  { q: 'Is this a study-with-me / online focus room?', a: 'Yes. Rooms work like a study-with-me session: students keep each other accountable on camera while focusing in Pomodoro blocks, and XP, streaks, a leaderboard and achievements reward consistent study time.' },
  { q: 'Is Virtual Study Space free? Do I need an account?', a: 'This site is a free, clickable frontend prototype. The login is simulated, so you can click "Log In" without real credentials and explore every screen. The full platform, with a real backend for accounts, live rooms and AI, is being built as the next stage of the project.' },
  { q: 'Who built Virtual Study Space?', a: 'It is a BSCS Final Year Project at the University of Central Punjab (Spring 2026) by Abdullah Malik, Aima Ajmal and Malik M. Farhan, advised by Dr. Saira Andleeb Gillani. The prototype is built with React, Vite, React Router and Recharts and is hosted by Fluxwright.' },
]

const team = [
  { name: 'Aima Ajmal', color: '#f9c5c5', emoji: '👩‍💻' },
  { name: 'Abdullah Malik', color: '#c5d9f9', emoji: '👨‍💻' },
  { name: 'Malik M. Farhan', color: '#c5f9d9', emoji: '👨‍🎓' },
]

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing">
      <nav className="landing-nav">
        <div className="landing-nav-logo">
          <span>🏠</span>
          <span>Virtual Study Space</span>
        </div>
        <div className="landing-nav-links">
          <a href="#features">Features</a>
          <a href="#faq">FAQ</a>
          <a href="#about">About</a>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/login')}>Log In</button>
        </div>
      </nav>

      {/* Hero */}
      <section className="landing-hero">
        <div className="landing-hero-text">
          <h1 className="landing-headline">
            <span className="landing-eyebrow">Virtual study room online</span>
            Study<br />
            <span className="text-red">Together</span><br />
            Smarter
          </h1>
          <p className="landing-sub">
            Virtual Study Space is an online study room platform for students: join a subject room, study together over video and chat, focus with a Pomodoro timer, share files and notes, and get help from an AI study assistant, all in one place. This is the clickable prototype of a University of Central Punjab final-year project.
          </p>
          <div className="landing-cta">
            <button className="btn btn-primary btn-lg" onClick={() => navigate('/signup')}>
              Get Started Free
            </button>
            <div className="landing-social-proof">
              <div className="landing-avatars">
                {['🧑','👩','👨','🧕'].map((e,i) => (
                  <div key={i} className="landing-avatar-chip">{e}</div>
                ))}
              </div>
              <span>Free demo, no account needed</span>
            </div>
          </div>
        </div>
        <div className="landing-hero-img">
          <div className="landing-hero-illustration">
            <div className="hero-blob hero-blob-1">📚</div>
            <div className="hero-blob hero-blob-2">💻</div>
            <div className="hero-blob hero-blob-3">🎯</div>
            <div className="hero-center-card">
              <div style={{ fontSize: 48, textAlign: 'center' }}>🎓</div>
              <div style={{ fontWeight: 700, marginTop: 8 }}>Study Together</div>
              <div style={{ color: 'var(--text-3)', fontSize: 12 }}>4 students online now</div>
            </div>
          </div>
        </div>
      </section>

      {/* Marquee */}
      <div className="landing-marquee">
        {[...Array(6)].map((_,i) => (
          <span key={i}>Virtual Study Space</span>
        ))}
      </div>

      {/* Features */}
      <section className="landing-features" id="features">
        <h2>What can you do in a virtual study room?</h2>
        <p>Stop switching between apps. Get AI tools, collaboration, and file management all together.</p>
        <div className="landing-features-grid">
          {features.map(f => (
            <div key={f.title} className="landing-feature-card">
              <div className="landing-feature-icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="landing-banner">
        <p className="landing-banner-eyebrow">Ready to Start?</p>
        <h2>Join Now</h2>
        <button className="btn btn-outline btn-lg" onClick={() => navigate('/signup')}>
          Create Your First Room
        </button>
        <p style={{ marginTop: 16, opacity: 0.7 }}>The login is simulated, so just click through and explore every screen.</p>
      </section>

      {/* FAQ */}
      <section className="landing-faq" id="faq">
        <h2>Frequently asked questions</h2>
        <div className="landing-faq-list">
          {faqs.map(f => (
            <details key={f.q} className="landing-faq-item">
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="landing-team" id="about">
        <h2>Meet the Team</h2>
        <div className="landing-team-grid">
          {team.map(m => (
            <div key={m.name} className="landing-team-card" style={{ borderTop: `4px solid ${m.color}` }}>
              <div className="landing-team-avatar" style={{ background: m.color }}>
                {m.emoji}
              </div>
              <div className="landing-team-name">{m.name}</div>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 32, textAlign: 'center' }}>
          <div style={{ fontWeight: 700, fontSize: 16 }}>Virtual Study Space</div>
          <div style={{ color: 'var(--text-3)', fontSize: 13 }}>University of Central Punjab</div>
          <div style={{ color: 'var(--text-3)', fontSize: 13 }}>BSCS Final Year Project | Spring 2026</div>
        </div>
      </section>

      <footer className="landing-footer">
        © 2026 Virtual Study Space. All rights reserved.
        <div className="landing-credit">
          Built by <a href="https://abdullahmalik.work" target="_blank" rel="noopener">Abdullah Malik</a> at <a href="https://www.fluxwright.co" target="_blank" rel="noopener">Fluxwright</a> · <a href="https://github.com/MalikAbdullahhh/vss-prototype" target="_blank" rel="noopener">Source on GitHub</a>
        </div>
      </footer>
    </div>
  )
}
