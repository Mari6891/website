import { useEffect, useState } from 'react'

const asset = (name: string) => `${import.meta.env.BASE_URL}${name}`

const menuItems = [
  ['О тебе', 'fit'],
  ['About me', 'about'],
  ['Blog', 'blog'],
  ['My stories & work', 'stories'],
  ['How I work', 'approach'],
  ['What I offer', 'offer'],
  ['Contact & booking', 'contact'],
]

const fitCardSlots = ['01', '02', '03', '04', '05']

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
      <img className="home-image" src={asset('mentifexa-bg.png')} alt="" />
      <div className="home-shade" />
      <section className="home-panel" aria-label="Welcome and navigation">
        <div className="home-intro">
          <div className="home-brand">
            <p className="home-kicker">Добро пожаловать в пространство осознанных перемен</p>
            <h1 className="home-name">MENTI FEXA</h1>
            <p className="home-role">КОУЧ <span>✦</span> ТРЕНЕР МЫШЛЕНИЯ <span>✦</span> МОЗГОВПРАВ</p>
            <div className="home-message">
              <h2>Иногда пора перестать ждать знака свыше.</h2>
              <p className="home-message-italic">И наконец-то сделать тот самый шаг.</p>
              <p className="home-message-description">Коучинг, психологическое консультирование и немного волшебного пенделя для тех, кто готов менять свою жизнь, а не только красиво об этом размышлять.</p>
            </div>
          </div>
          <SocialLinks dark />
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
      <a className="inside-logo" href="./">Menti Fexa</a>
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

      <section className="fit-section content-section" id="fit" aria-labelledby="fit-title">
        <div className="fit-inner">
          <div className="section-heading centered-heading fit-heading">
            <p>First things first</p>
            <h1 className="fit-title" id="fit-title">Тебе ко мне, если</h1>
          </div>

          <div className="fit-layout">
            <article className="fit-panel fit-panel-one">
              <img
                src={asset('fit-card-01.webp')}
                alt="Вроде бы всё есть, всё хорошо… А душа мается, рвётся, мечется. И сама не очень понимает, чего ей, собственно, надо."
              />
            </article>

            <article className="fit-panel fit-panel-two" aria-label="Карточка 02, место для будущих материалов">
              <span className="fit-card-number">02</span>
            </article>

            <article className="fit-panel fit-panel-three" aria-label="Карточка 03, место для будущих материалов">
              <span className="fit-card-number">03</span>
            </article>

            <article className="fit-panel fit-panel-four">
              <img src={asset('picture_about you 4.png')} alt="Иллюстрация для четвёртой карточки." />
            </article>

            <article className="fit-panel fit-panel-five">
              <img src={asset('pictute_aboutyou5.png')} alt="Почти догоревший костёр в горах; дым складывается в вопросительный знак." />
            </article>

            <div className="fit-invitation">
              <p className="fit-test-eyebrow">Немного любопытства к себе</p>
              <h2>А может, пройдёшь тест?</h2>
              <p className="fit-test-lead">Как же без теста у психолога! 😉</p>
              <p className="fit-test-copy">Несколько вопросов — и немного любопытства к себе.</p>
              <a className="fit-test-link" href="#test">Пройти тест <Arrow diagonal /></a>
              <div className="fit-test-contact">
                <h3>Хочешь обсудить свою ситуацию?</h3>
                <p>Тогда давай знакомиться.</p>
                <a href="#inside/contact">Написать мне <Arrow diagonal /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about-section content-section" id="about">
        <div className="about-photo-wrap">
          <img src={asset('Mari face.jpeg')} alt="Mari Mar, coach and advisor" />
          <div className="about-quote">
            <p>Исследователь по натуре, реформатор по духу. Сначала проверяю на себе, потом предлагаю другим.</p>
          </div>
        </div>
        <div className="about-copy interview-copy">
          <p className="eyebrow">Обо мне</p>
          <h2>Интервью с Menti Fexa</h2>
          <div className="about-body interview-body">
            <div className="interview-column">
              <article className="interview-item">
                <h3>Расскажите о себе.</h3>
                <p>Родилась и выросла на просторах бывшего Советского Союза. Уехала на Запад за большой мечтой, а в итоге осталась здесь, потому что обзавелась семьёй.</p>
                <p>Мой профессиональный интерес начался с психологии, а позже привёл меня и к социологии. И чем глубже я погружалась в эти науки, тем яснее понимала: человек редко бывает просто самим собой. Мы ведь даже наедине с собой редко бываем по-настоящему одни: в голове продолжаются разговоры, звучат чужие голоса, живут ожидания и оценки. А большую часть жизни мы проживаем себя в обществе, в отношениях внутри больших и малых групп. Поэтому работать с человеком в отрыве от его социальной системы — всё равно что выращивать растение в парнике.</p>
              </article>
              <article className="interview-item">
                <h3>Поведайте о своём опыте работы.</h3>
                <p>Уже более 12 лет я работаю с людьми индивидуально в сфере психосоциального консультирования, а также провожу групповые занятия в самых разных форматах: от личностного роста до тренинга профессиональных навыков.</p>
                <p>Сейчас мне особенно интересно направление развития профессиональных команд: как выстраивать взаимодействие по-новому, создавать пространство для сотрудничества и раскрывать потенциал людей внутри организаций. Провожу тренинги и воркшопы. Также я разрабатываю индивидуальные программы работы над собой по собственным методикам. Разумеется, испробованным прежде всего на себе.</p>
              </article>
              <article className="interview-item">
                <h3>У вас есть мечта?</h3>
                <p>У меня их много! Я вообще мечтательница. И некоторые из них даже сбываются.</p>
              </article>
            </div>
            <div className="interview-column">
              <article className="interview-item">
                <h3>Ваши сильные стороны?</h3>
                <p>Умение быть слабой и уязвимой. И, конечно же, гибкость.</p>
              </article>
              <article className="interview-item">
                <h3>Самый большой провал?</h3>
                <p>Развод. Он же оказался моей самой большой взлётной полосой.</p>
              </article>
              <article className="interview-item">
                <h3>Какой жизненный урок оказался действительно важным?</h3>
                <p>Научиться смирению и принять тёмные стороны — свои и этого мира.</p>
              </article>
              <article className="interview-item">
                <h3>А вы сами тоже работаете над собой или уже идеальная?</h3>
                <p>Конечно! Хотя сейчас я скорее дисциплинирую себя. И рада, что не идеальная, а очень даже живая. Всё ещё порой удивляю саму себя. Пусть не всегда позитивно, зато какой сюрприз!</p>
              </article>
              <article className="interview-item">
                <h3>Да? Тогда расскажите о своих недостатках.</h3>
                <p>Не хочу. Просто поверьте на слово — у меня они тоже есть. Хотя, пожалуй, один всё-таки поведаю: непунктуальность.</p>
              </article>
              <article className="interview-item">
                <h3>Хобби?</h3>
                <p>Писать! Метафорические сказки — некоторые из них я публикую здесь. Ещё веду блог и готовлю к публикации книгу.</p>
                <p>А ещё люблю креативить, танцевать, учиться и пробовать что-то новое. В общем, сидеть на месте — не мой конёк.</p>
              </article>
            </div>
          </div>
          <a className="text-link" href="#inside/contact">Написать мне <Arrow diagonal /></a>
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
            <img src={asset('Mari face.jpeg')} alt="" />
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
        <a href="./">Menti Fexa</a>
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
