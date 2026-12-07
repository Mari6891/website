import { useEffect, useState } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`

const menuItems = [
  ['Do we fit?', 'fit'],
  ['About me', 'about'],
  ['Blog', 'blog'],
  ['My stories & work', 'stories'],
  ['How I work', 'approach'],
  ['What I offer', 'offer'],
  ['Contact & booking', 'contact'],
]

const fitCards = [
  {
    symbol: '◎',
    title: 'You are ready to look honestly.',
    text: 'You do not need to know the answer. Curiosity and a willingness to notice what is really happening are enough.',
    color: '#ffce70',
  },
  {
    symbol: '↗',
    title: 'You want your own way forward.',
    text: 'You are not looking for a formula, but for a thoughtful process that respects your experience and your pace.',
    color: '#57a437',
  },
  {
    symbol: '✦',
    title: 'You want insight to become action.',
    text: 'Reflection matters — and so do small, concrete experiments that create movement in everyday life.',
    color: '#d9d5ff',
  },
]

const posts = [
  {
    number: '01',
    date: 'May 08, 2025',
    title: 'You do not need the whole plan.',
    text: 'A note on moving forward when certainty is unavailable — and why clarity often follows action.',
  },
  {
    number: '02',
    date: 'April 04, 2025',
    title: 'What becomes possible when we stop performing?',
    text: 'On quiet confidence, borrowed expectations and defining success in your own words.',
  },
  {
    number: '03',
    date: 'March 12, 2025',
    title: 'A pause is not the opposite of progress.',
    text: 'Three questions for the moments when doing more is no longer the most useful answer.',
  },
]

const stories = [
  {
    type: 'Leadership',
    title: 'From proving herself to leading with presence.',
    text: 'A story about separating pressure from purpose and finding a way of leading that felt both clear and genuinely her own.',
  },
  {
    type: 'Transition',
    title: 'Making space for the work that wanted to emerge.',
    text: 'A story about staying with uncertainty long enough for a grounded, step-by-step direction to become visible.',
  },
  {
    type: 'Team work',
    title: 'From polite alignment to honest conversation.',
    text: 'A team learned to name what was getting in the way — and built a more useful way of working together.',
  },
]

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  return (
    <svg aria-hidden="true" className={diagonal ? '-rotate-45' : ''} fill="none" height="18" viewBox="0 0 24 24" width="18">
      <path d="M5 12h14M14 7l5 5-5 5" stroke="currentColor" strokeLinecap="round" strokeWidth="1.6" />
    </svg>
  )
}

function SocialLinks({ dark = false }: { dark?: boolean }) {
  const className = `social-link ${dark ? 'social-link-dark' : ''}`
  return (
    <div className="flex items-center gap-3" aria-label="Social media">
      <a className={className} href="https://www.instagram.com/" rel="noreferrer" target="_blank" aria-label="Instagram">
        ig
      </a>
      <a className={className} href="https://www.linkedin.com/" rel="noreferrer" target="_blank" aria-label="LinkedIn">
        in
      </a>
      <a className={className} href="https://www.facebook.com/" rel="noreferrer" target="_blank" aria-label="Facebook">
        f
      </a>
    </div>
  )
}

function HomePage() {
  return (
    <main className="home-shell">
      <img className="home-image" src={asset('teal-desk-hero.png')} alt="" />
      <div className="home-shade" />
      <section className="home-panel" aria-label="Welcome and navigation">
        <div className="home-intro">
          <p className="home-kicker">Welcome to my blog and personal homepage</p>
          <div className="mt-auto">
            <h1 className="home-name">
              Mari
              <span>Mar</span>
            </h1>
            <p className="home-role">Coach · Advisor · Thinking partner</p>
            <SocialLinks dark />
          </div>
        </div>
        <nav className="home-menu" aria-label="Main navigation">
          {menuItems.map(([label, id]) => (
            <a href={`#inside/${id}`} key={id}>
              <span>{label}</span>
              <Arrow diagonal />
            </a>
          ))}
        </nav>
      </section>
      <p className="home-scroll">Explore my world <span>↓</span></p>
    </main>
  )
}

function InsideHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="inside-header">
      <a className="inside-logo" href="./">Mari Mar</a>
      <nav className="inside-nav" aria-label="Content navigation">
        {menuItems.map(([label, id]) => (
          <a href={`#inside/${id}`} key={id}>{label}</a>
        ))}
      </nav>
      <button
        aria-expanded={open}
        aria-label={open ? 'Close menu' : 'Open menu'}
        className="inside-menu-button"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close' : 'Menu'}
      </button>
      {open && (
        <nav className="inside-mobile-nav" aria-label="Mobile navigation">
          {menuItems.map(([label, id]) => (
            <a href={`#inside/${id}`} key={id} onClick={() => setOpen(false)}>{label}</a>
          ))}
          <a href="./" onClick={() => setOpen(false)}>Back home</a>
        </nav>
      )}
    </header>
  )
}

function InsidePage() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText('hello@marimar.com')
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <main className="inside-page">
      <InsideHeader />

      <section className="fit-section content-section" id="fit">
        <div className="section-heading centered-heading">
          <p>First things first</p>
          <h1>We will fit together if…</h1>
        </div>
        <div className="fit-grid">
          {fitCards.map((card, index) => (
            <article className="fit-card" key={card.title}>
              <span className="fit-icon" style={{ background: card.color }}>{card.symbol}</span>
              <span className="card-number">0{index + 1}</span>
              <h2>{card.title}</h2>
              <p>{card.text}</p>
            </article>
          ))}
        </div>
        <p className="fit-note">You do not need a perfectly defined goal. A sense that something needs to change is a good place to begin.</p>
      </section>

      <section className="about-section content-section" id="about">
        <div className="about-photo-wrap">
          <img src={asset('mara-portrait.png')} alt="Mari Mar, coach and advisor" />
          <div className="about-quote">
            <span>I am…</span>
            <p>curious about the moment uncertainty turns into possibility.</p>
          </div>
        </div>
        <div className="about-copy">
          <p className="eyebrow">A little about me</p>
          <h2>Holding space for what wants to become clear.</h2>
          <div className="about-body">
            <p>
              I’m Mari, a coach and advisor based in Berlin. I work with people navigating responsibility, change and new
              beginnings — moments when the old answers no longer fit and the new ones are not yet fully formed.
            </p>
            <p>
              My approach brings together systemic coaching, strategic thinking and a deep respect for the knowledge you
              already carry. I listen closely, ask honest questions and help turn understanding into movement.
            </p>
          </div>
          <a className="text-link" href="#inside/contact">Write to me <Arrow diagonal /></a>
        </div>
      </section>

      <section className="blog-section content-section" id="blog">
        <div className="section-heading">
          <p>My monthly notes</p>
          <h2>Ideas to carry with you.</h2>
        </div>
        <div className="blog-grid">
          {posts.map((post) => (
            <article className="blog-card" key={post.number}>
              <div className="blog-meta"><span>{post.number}</span><span>{post.date}</span></div>
              <h3>{post.title}</h3>
              <p>{post.text}</p>
              <a href={`mailto:hello@marimar.com?subject=${encodeURIComponent(post.title)}`}>Read & share <Arrow /></a>
            </article>
          ))}
        </div>
        <div className="blog-footer">
          <span>New notes approximately once a month. No comments, no noise.</span>
          <a href="https://www.linkedin.com/" rel="noreferrer" target="_blank">Continue on LinkedIn ↗</a>
        </div>
      </section>

      <section className="stories-section content-section" id="stories">
        <div className="stories-title">
          <p>Stories from the work</p>
          <h2>Change, in real life.</h2>
        </div>
        <div className="story-collage">
          {stories.map((story, index) => (
            <article className={`collage-card collage-card-${index + 1}`} key={story.title}>
              <span>{story.type}</span>
              <h3>{story.title}</h3>
              <p>{story.text}</p>
              <a href="#inside/contact" aria-label={`Ask about ${story.title}`}><span>+</span></a>
            </article>
          ))}
          <a className="collage-more" href="#inside/blog">
            <span>More stories</span>
            <Arrow diagonal />
          </a>
        </div>
      </section>

      <section className="approach-section content-section" id="approach">
        <div className="approach-grid">
          <div className="approach-title tile-cut">
            <span className="approach-dot" />
            <p>How I work</p>
          </div>
          <div className="approach-image tile-cut">
            <img src={asset('teal-desk-hero.png')} alt="" />
            <span>Listen</span>
          </div>
          <div className="approach-tile tile-cut pale">
            <span>01</span>
            <h3>Attentive</h3>
            <p>Space for what is said — and what sits between the lines.</p>
          </div>
          <div className="approach-tile tile-cut orange">
            <span>02</span>
            <h3>Clear</h3>
            <p>We name what matters and gently challenge what no longer serves.</p>
          </div>
          <div className="approach-image tile-cut">
            <img src={asset('mara-portrait.png')} alt="" />
            <span>Notice</span>
          </div>
          <div className="approach-tile tile-cut green">
            <span>03</span>
            <h3>Practical</h3>
            <p>We translate understanding into actions that fit your real life.</p>
          </div>
        </div>
      </section>

      <section className="offer-section content-section" id="offer">
        <div className="section-heading centered-heading">
          <p>Ways to work together</p>
          <h2>Choose the space you need.</h2>
        </div>
        <div className="offer-grid">
          {[
            ['1:1 Coaching', 'For transitions, decisions and the questions that keep returning.', '60–75 minute sessions'],
            ['Advisory', 'A strategic thinking partnership for leaders, founders and independent professionals.', 'Flexible engagement'],
            ['Team Sessions', 'Facilitated spaces for alignment, honest dialogue and meaningful movement.', 'Half or full day'],
          ].map(([title, text, meta], index) => (
            <article className="offer-card" key={title}>
              <span>0{index + 1}</span>
              <h3>{title}</h3>
              <p>{text}</p>
              <div><b>{meta}</b><Arrow diagonal /></div>
            </article>
          ))}
        </div>
      </section>

      <section className="contact-section content-section" id="contact">
        <div className="contact-intro">
          <p>Contact me</p>
          <h2>Perhaps this is a good moment to talk.</h2>
          <p className="contact-copy">
            Choose a free introduction if we have not met yet, or book a regular session if we already work together.
          </p>
          <button onClick={copyEmail}>{copied ? 'Email copied' : 'hello@marimar.com'} <Arrow /></button>
        </div>
        <div className="booking-panel">
          <p className="booking-label">Book a conversation</p>
          <a href="https://cal.com/mari-mar/intro" rel="noreferrer" target="_blank">
            <span><small>New here?</small>Free introduction</span>
            <b>30 min</b>
            <Arrow diagonal />
          </a>
          <a href="https://cal.com/mari-mar/session" rel="noreferrer" target="_blank">
            <span><small>Existing clients</small>Coaching session</span>
            <b>60 min</b>
            <Arrow diagonal />
          </a>
          <p className="booking-note">Online via video call · Times shown in your local timezone</p>
        </div>
      </section>

      <footer className="inside-footer">
        <a href="./">Mari Mar</a>
        <span>© 2025 · Coach & advisor</span>
        <SocialLinks dark />
        <div><a href="#inside/contact">Contact</a><a href="#inside/imprint">Imprint</a><a href="#inside/privacy">Privacy</a></div>
      </footer>
    </main>
  )
}

export default function App() {
  const isInsideRoute = () => window.location.hash.startsWith('#inside/')
  const [inside, setInside] = useState(isInsideRoute)

  useEffect(() => {
    const syncRoute = () => {
      const nextInside = isInsideRoute()
      setInside(nextInside)

      if (nextInside) {
        const sectionId = window.location.hash.split('/')[1]
        window.setTimeout(() => document.getElementById(sectionId)?.scrollIntoView(), 0)
      } else {
        window.scrollTo(0, 0)
      }
    }

    syncRoute()
    window.addEventListener('hashchange', syncRoute)
    return () => window.removeEventListener('hashchange', syncRoute)
  }, [])

  return inside ? <InsidePage /> : <HomePage />
}
