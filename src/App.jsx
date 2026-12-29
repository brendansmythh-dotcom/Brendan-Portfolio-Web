import { useEffect, useState } from 'react'

export default function App() {
  const firstName = 'Brendan'
  const lastName = 'Smyth.'
  const subtitleLine = 'Writer. Screenwriter & Narrative Designer.'
  const sceneHeadingText = 'Screenwriting Portfolio'
  function shuffleArray(arr) {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }

  const scrollingScreenplayLines = [
    'INT. APARTMENT — NIGHT',
    'EXT. EMPTY ROAD — NIGHT',
    'INT. DINER — LATE NIGHT',
    'EXT. PARKING LOT — RAINING',
    'INT. BEDROOM — EARLY MORNING',
    'EXT. FIELD — SUNSET',
    'INT. HOSPITAL ROOM — DAY',
    'EXT. FOREST — DUSK',
    'INT. OFFICE — NIGHT',
    'EXT. CITY STREET — NIGHT',
    'INT. BASEMENT — NIGHT',
    'EXT. BEACH — DAY',
    'INT. CAR — MOVING — NIGHT',
    'EXT. ROOFTOP — NIGHT',
    'INT. HALLWAY — CONTINUOUS',
    'EXT. GAS STATION — MIDNIGHT',
    'INT. KITCHEN — MORNING',
    'EXT. ALLEYWAY — NIGHT',
    'INT. CLASSROOM — DAY',
    'EXT. HIGHWAY — SUNSET',
    'INT. MOTEL ROOM — NIGHT',
    'EXT. BACKYARD — NIGHT',
    'INT. TRAIN — MOVING — DAY',
    'EXT. DESERT — DAY',
    'INT. THEATER — EMPTY — NIGHT',
    'EXT. SUBURBAN STREET — EVENING',
    'INT. BATHROOM — NIGHT',
    'EXT. PARK — DAY',
    'INT. LIVING ROOM — NIGHT',
    'EXT. BRIDGE — NIGHT',
    'FADE IN:',
    'CUT TO:',
    'SMASH CUT:',
    'MATCH CUT:',
    'HARD CUT TO:',
    'FADE TO BLACK.',
    'HOLD ON:',
    'INSERT:',
    'CLOSE ON:',
    'WIDE SHOT:',
  ]

  // Randomize order per page load (keeps the motion feeling “alive” without requiring new content)
  const [scrollingScreenplayLinesShuffled] = useState(() =>
    shuffleArray(scrollingScreenplayLines),
  )

  const [typedFirst, setTypedFirst] = useState('')
  const [typedLast, setTypedLast] = useState('')
  const [typedDone, setTypedDone] = useState(false)
  const [typedSubtitle, setTypedSubtitle] = useState('')
  const [subtitleDone, setSubtitleDone] = useState(false)

  useEffect(() => {
    setTypedFirst('')
    setTypedLast('')
    setTypedDone(false)

    let i = 0
    let j = 0
    let firstTimer = null
    let secondTimer = null

    firstTimer = window.setInterval(() => {
      i += 1
      setTypedFirst(firstName.slice(0, i))

      if (i >= firstName.length) {
        if (firstTimer) window.clearInterval(firstTimer)

        window.setTimeout(() => {
          secondTimer = window.setInterval(() => {
            j += 1
            setTypedLast(lastName.slice(0, j))

            if (j >= lastName.length) {
              if (secondTimer) window.clearInterval(secondTimer)
              setTypedDone(true)
            }
          }, 65)
        }, 350)
      }
    }, 75)

    return () => {
      if (firstTimer) window.clearInterval(firstTimer)
      if (secondTimer) window.clearInterval(secondTimer)
    }
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.06 },
    )
    document.querySelectorAll('.fade-up').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    setTypedSubtitle('')
    setSubtitleDone(false)

    let i = 0
    let intervalId = null
    const startTimeoutId = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        i += 1
        setTypedSubtitle(subtitleLine.slice(0, i))

        if (i >= subtitleLine.length) {
          if (intervalId) window.clearInterval(intervalId)
          setSubtitleDone(true)
        }
      }, 28)
    }, 650)

    return () => {
      window.clearTimeout(startTimeoutId)
      if (intervalId) window.clearInterval(intervalId)
    }
  }, [])

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.target
    const btn = form.querySelector('.form-submit')
    const formData = new FormData(form)
    const fullName = String(formData.get('fullName') || '').trim()
    const email = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()

    if (!fullName || !email || !message) return

    btn.disabled = true
    btn.textContent = 'Sending...'

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName, email, message }),
      })

      if (!res.ok) {
        throw new Error('Request failed')
      }

      btn.textContent = 'Message Sent.'
      btn.style.background = '#00A651'
      form.reset()
    } catch (error) {
      btn.textContent = 'Unable to Send'
      btn.style.background = '#8b3a3a'
    } finally {
      window.setTimeout(() => {
        btn.disabled = false
        btn.textContent = 'Send Message →'
        btn.style.background = ''
      }, 3000)
    }
  }

  return (
    <>
      <nav>
        <a href="#hero" className="nav-logo">
          Brendan <span>Smyth</span>
        </a>
        <ul className="nav-links">
          <li><a href="#about">About</a></li>
          <li><a href="#reel">Reel</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#games">Games</a></li>
          <li><a href="#samples">Samples</a></li>
          <li><a href="#credits">Credits</a></li>
          <li><a href="#resume">Resume</a></li>
          <li><a href="#testimonials">Press</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <span className="page-num">1.</span>
      </nav>

      <section id="hero">
        <div className="scene-heading fade-up">{sceneHeadingText}</div>
        <h1 className="hero-name fade-up">
          <span>{typedFirst || '\u00A0'}</span>
          <br />
          <span className="ur">{typedLast || '\u00A0'}</span>
          {typedDone ? <span className="type-underline" aria-hidden="true" /> : null}
        </h1>
        <p className="hero-role hero-role--typed fade-up" aria-label={subtitleLine}>
          <span className="hero-role-text">{typedSubtitle || '\u00A0'}</span>
          <span
            className={`subtitle-caret${subtitleDone ? ' subtitle-caret--done' : ''}`}
            aria-hidden="true"
          />
        </p>
        <div className="hero-cta fade-up">
          <a href="#projects" className="btn-primary">View Credits</a>
          <a href="#contact" className="btn-ghost">Get in Touch</a>
        </div>

        <div className="scrolling-screenplay" aria-hidden="true">
          <div className="scrolling-screenplay__track">
            <div className="scrolling-screenplay__sequence">
              {scrollingScreenplayLinesShuffled.map((line, idx) => (
                <div className="scroll-line" key={`ss-a-${idx}`}>
                  <span className="scroll-scene">{line}</span>
                </div>
              ))}
            </div>
            <div className="scrolling-screenplay__sequence">
              {scrollingScreenplayLinesShuffled.map((line, idx) => (
                <div className="scroll-line" key={`ss-b-${idx}`}>
                  <span className="scroll-scene">{line}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="about">
        <div className="slugline slugline--about"><span className="si">INT.</span> About me</div>
        <div className="about-grid fade-up">
          <div>
            <div className="about-photo">
              <img src="/brendan-about.jpg" alt="Brendan Smyth" />
            </div>
          </div>
          <div className="about-text">
            <p>
              I am a writer and storyteller specializing in screenwriting and game writing / narrative design. A Sheridan College graduate of the Honours Bachelor of Film and Television (BFTV) program, my work is rooted in a strong understanding of narrative structure, character development, and the collaborative nature of production. In addition to writing, I bring hands-on experience in directing and location sound, giving me a well-rounded perspective from script to screen.
            </p>
            <p>
              Alongside my work in film, I write for games—primarily working in Twine—with two shipped titles where I handled story and dialogue.
            </p>
            <p>
              I recently completed an internship with the CILECT Film Jury, where I gained professional experience analyzing and evaluating films within a collaborative, industry-focused environment.
            </p>
            <p>
              As a screenwriter, I primarily work in Final Draft and consistently maintain an active slate of projects.
            </p>
            <div className="mini-skills" aria-label="Skills">
              <h3>Skills</h3>
              <div className="mini-skills-tags">
                <span className="mini-skill">Screenwriting</span>
                <span className="mini-skill">Game Writing</span>
                <span className="mini-skill">Narrative Design</span>
                <span className="mini-skill">Dialogue</span>
                <span className="mini-skill">Feature Development</span>
                <span className="mini-skill">Short Form Narrative</span>
                <span className="mini-skill">Story Development</span>
                <span className="mini-skill">Script Editing</span>
                <span className="mini-skill">Directing</span>
                <span className="mini-skill">Story Editing</span>
                <span className="mini-skill">Transmedia</span>
                <span className="mini-skill">Location Sound</span>
                <span className="mini-skill">Final Draft / Fade In</span>
                <span className="mini-skill">Twine</span>
                <span className="mini-skill">Development Pitching</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="reel">
        <div className="slugline"><span className="si">INT.</span> Demo Reel</div>
        <h2 className="reel-h">The work, <em>in motion.</em></h2>
        <p className="reel-sub">Selected work and directing samples.</p>
        <div className="reel-box fade-up">
          <iframe
            src="https://www.youtube.com/embed/DboompjfeC4"
            title="Brendan Smyth demo reel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>

      <section id="projects">
        <div className="slugline"><span className="si">INT.</span> Selected Projects</div>
        <div className="projects-grid fade-up">
          <div className="project-card">
            <div className="project-img">
              <img src="/mongrel-bewitching-still.png" alt="Mongrel Bewitching — film still" />
              <span className="project-year-badge">2025</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Writer</div>
              <div className="project-title">Mongrel Bewitching</div>
              <p className="project-desc">During the Salem Witch Trial, a grieving husband converses with the man who proclaimed his wife a witch, only to learn that the hunt is not over.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Produced</span>
                <a href="https://youtu.be/-ExLfeFW3JY" target="_blank" rel="noreferrer" className="project-watch-link">Watch on YouTube →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="/meek-still.png" alt="The Meek Shall Inherit The Earth — film still" />
              <span className="project-year-badge">2024</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Writer</div>
              <div className="project-title">The Meek Shall Inherit The Earth</div>
              <p className="project-desc">The Meek Shall inherit the Earth is a documentary following the chronicles of the canadian based organization known as Indwell, a charity that has devoted itself to fighting the rising homeless crisis in Ontario.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Produced</span>
                <a href="https://www.youtube.com/watch?v=htSdYBazOwE" target="_blank" rel="noreferrer" className="project-watch-link">Watch on YouTube →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="/odeath-still.png" alt="O'Death — film still" />
              <span className="project-year-badge">2026</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Story Editor</div>
              <div className="project-title">O&apos;Death</div>
              <p className="project-desc">During the height of the B.C. Caribou Gold Rush, a hardworking prospector sets out in an stretch of land that appears to harbor a strange presence.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Produced</span>
                <a href="https://www.youtube.com/watch?v=3NPSrUNCnjE" target="_blank" rel="noreferrer" className="project-watch-link">Watch on YouTube →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="/paralyzed-still.png" alt="Paralyzed — music video still" />
              <span className="project-year-badge">2025</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Story Editor · Music Video</div>
              <div className="project-title">Paralyzed</div>
              <p className="project-desc">A group of elderly men reminiscing about their glory days as a rock band are transported back in time to one of their shows, allowing them to relive their pasts.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Produced</span>
                <a href="https://www.youtube.com/watch?v=TkNUurX3RPk" target="_blank" rel="noreferrer" className="project-watch-link">Watch on YouTube →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="/expectations-still.png" alt="Expectations — film still" />
              <span className="project-year-badge">2026</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Writer</div>
              <div className="project-title">Expectations</div>
              <p className="project-desc">A young girl, Jane Doe, attends a party where she hopes to find acceptance, instead, what she finds is a cycle of misery where no one is enough.</p>
              <div className="project-footer project-footer--status-only">
                <span className="proj-status-tag proj-status-tag--wip">Under Production</span>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="/fitz-still.png" alt="Fitz — film still" />
              <span className="project-year-badge">2026</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Story Editor</div>
              <div className="project-title">Fitz</div>
              <p className="project-desc">After the murder of his longtime friend &amp; colleague, a former police detective turned PI must confront his troubled past as he searches for answers.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Produced</span>
                <a href="https://www.youtube.com/watch?v=OPDCIFtzln4" target="_blank" rel="noreferrer" className="project-watch-link">Watch on YouTube →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="games">
        <div className="slugline"><span className="si">INT.</span> Game Writing</div>
        <div className="projects-grid projects-grid--two fade-up">
          <div className="project-card">
            <div className="project-img">
              <img src="https://img.itch.zone/aW1nLzM0Mzk5MzE4LnBuZw==/original/6rdCNH.png" alt="Hollow Hare — game cover" loading="lazy" />
              <span className="project-year-badge">2026</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Writer · Story &amp; Dialogue</div>
              <div className="project-title">Hollow Hare</div>
              <p className="project-desc">Bunny just wanted to sell her harvest. Now something is coming to collect her soul. Trapped aboard an increasingly twisted midnight train, Bunny must use a cursed Game Boy to outsmart her pursuer and destroy the cartridge before it&apos;s too late.</p>
              <div className="project-footer">
                <span className="proj-status-tag">Released</span>
                <a href="https://boo64.itch.io/hollow-hare" target="_blank" rel="noreferrer" className="project-watch-link">Download on itch.io →</a>
              </div>
            </div>
          </div>

          <div className="project-card">
            <div className="project-img">
              <img src="https://img.itch.zone/aW1nLzMzNzA1ODYwLnBuZw==/original/%2FYEoek.png" alt="HUMANEX — game cover" loading="lazy" />
              <span className="project-award-badge" title="1st Place — RPG Maker Horror Game Jam #17: Death Game">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                  <path d="M18 2H6v2H2v3a5 5 0 0 0 4.39 4.94A5.01 5.01 0 0 0 11 15.9V18H8v2h8v-2h-3v-2.1a5.01 5.01 0 0 0 4.61-3.96A5 5 0 0 0 22 7V4h-4V2Zm-2 2v3.1A3.01 3.01 0 0 1 13.1 10h-2.2A3.01 3.01 0 0 1 8 7.1V4h8ZM4 6h2v1.1c0 .34.03.67.08 1H6a2 2 0 0 1-2-2V6Zm14 2.1V6h2v.1a2 2 0 0 1-2 2h-.08c.05-.33.08-.66.08-1Z" />
                </svg>
                1st Place
              </span>
              <span className="project-year-badge">2026</span>
            </div>
            <div className="project-body">
              <div className="project-role-tag">Writer · Dialogue</div>
              <div className="project-title">HUMANEX</div>
              <p className="project-desc">You&apos;ve been selected to take part in a psychological study, but no one expected it would go like this. A horror RPG made for the RPG Maker Horror Game Jam: Death Game. Ranked 1st place overall.</p>
              <div className="project-footer">
                <span className="proj-status-tag proj-status-tag--award">1st Place · Game Jam</span>
                <a href="https://buriedinfish.itch.io/humanex" target="_blank" rel="noreferrer" className="project-watch-link">Play in Browser →</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="samples">
        <div className="slugline"><span className="si">INT.</span> Writing Samples</div>
        <div className="samples-grid fade-up">
          <div className="sample-card">
            <div className="sample-format">Screenplay</div>
            <div className="sample-title">Thumb of Work</div>
            <p className="sample-desc">Pushed to the brink by sleepless nights and a soul-crushing job denying medical insurance claims, an exhausted office worker finds himself in his bathrobe at 6:13 a.m. pointing a loaded pistol at his boss.</p>
            <div className="sample-actions">
              <a href="/samples/thumb-of-work.pdf" target="_blank" rel="noreferrer" className="project-watch-link">View PDF →</a>
              <a href="/samples/thumb-of-work.pdf" download="Thumb of Work.pdf" className="sample-download-link">Download</a>
            </div>
          </div>

          <div className="sample-card">
            <div className="sample-format">Short Story</div>
            <div className="sample-title">The Night Unfurls</div>
            <p className="sample-desc">Infected with the cursed blood of a grotesque, god-touched beast revered by the church, a citizen of the plague-ridden city of Belobog is forced to sign a dark contract as a hunter of the night.</p>
            <div className="sample-actions">
              <a href="/samples/the-night-unfurls.docx" download="The Night Unfurls.docx" className="project-watch-link">Download DOCX →</a>
            </div>
          </div>

          <div className="sample-card">
            <div className="sample-format">Screenplay</div>
            <div className="sample-title">Mongrel Bewitching</div>
            <p className="sample-desc">Original script. During the Salem Witch Trial, a grieving husband converses with the man who proclaimed his wife a witch, only to learn that the hunt is not over.</p>
            <div className="sample-actions">
              <a href="/samples/bewitching-5th-draft.pdf" target="_blank" rel="noreferrer" className="project-watch-link">View PDF →</a>
              <a href="/samples/bewitching-5th-draft.pdf" download="Mongrel Bewitching (5th Draft).pdf" className="sample-download-link">Download</a>
            </div>
          </div>
        </div>
      </section>

      <section id="credits">
        <div className="slugline"><span className="si">EXT.</span> Additional Credits</div>
        <table className="credits-table fade-up">
          <thead>
            <tr>
              <th>Title</th>
              <th>Role</th>
              <th>Format</th>
              <th>Year</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="credit-title">The Invisible School</span></td>
              <td><span className="credit-role">Location Sound</span></td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>Documentary</td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>2024</td>
            </tr>
            <tr>
              <td><span className="credit-title">Celluloid Memories</span></td>
              <td><span className="credit-role">Transmedia</span></td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>Documentary</td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>2024</td>
            </tr>
            <tr>
              <td><span className="credit-title">Eco Norteños</span></td>
              <td><span className="credit-role">Asst. Transmedia</span></td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>Documentary</td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>2024</td>
            </tr>
            <tr>
              <td><span className="credit-title">CILECT</span></td>
              <td><span className="credit-role">Film Juror</span></td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>Internship</td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>2025</td>
            </tr>
            <tr>
              <td><span className="credit-title">Nayibe</span></td>
              <td><span className="credit-role">Location Sound</span></td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>Documentary</td>
              <td style={{ fontSize: '0.82rem', color: 'var(--ink-faint)' }}>2023</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section id="testimonials">
        <div className="slugline"><span className="si">EXT.</span> Testimonials</div>
        <div className="testimonials-grid fade-up">
          <div className="testimonial-card">
            <p className="testimonial-quote">It was a pleasure to have Brendan on the team.</p>
            <div className="testimonial-author">
              <div className="author-name">Desirée Thyme</div>
              <div className="author-title">CILECT Film Jury</div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">I've had the pleasure of working with Brendan on multiple occasions, with him being a story editor and being managed by him directly as a director. I can safely say that Brendan is a competent director and writer, and that his input is very valuable.</p>
            <div className="testimonial-author">
              <div className="author-name">Thomas Kucher</div>
              <div className="author-title">Screenwriter &amp; Post-Sound</div>
            </div>
          </div>
          <div className="testimonial-card">
            <p className="testimonial-quote">I had the pleasure of working with Brendan on the set of “Mongrel Bewitching”, a film that was challenging to say the least (especially for a first time director). Despite the turbulent production, Brendan kept his cool and was able to lead the crew to success, creating a film we were all proud of. In the pre-production stage when I worked with him, Brendan was consistently organized, punctual and communicative, making all of our jobs easier. He would be an asset for any film set.</p>
            <div className="testimonial-author">
              <div className="author-name">Ian Willcox</div>
              <div className="author-title">Producer</div>
            </div>
          </div>
        </div>
      </section>

      <section id="resume">
        <div className="slugline"><span className="si">INT.</span> Résumé</div>
        <div className="resume-inner">
          <div>
            <h2 className="resume-title">Brendan Smyth</h2>
            <p className="resume-sub">screenwriting resume</p>
          </div>
          <div className="resume-actions">
            <a href="resume.pdf" download className="btn-primary">Download PDF</a>
            <a href="resume.pdf" target="_blank" rel="noreferrer" className="btn-ghost">View Online</a>
          </div>
        </div>
      </section>

      <section id="contact">
        <div className="slugline"><span className="si">EXT.</span> Contact</div>
        <div className="contact-grid">
          <div>
            <h2>Let&apos;s put something on <em>the page.</em></h2>
            <p className="contact-sub">Open to commissions, co-writing, development, and collaboration.</p>
            <div className="contact-links">
              <a href="mailto:b.smyth1@me.com" className="contact-link">
                <span className="cl-label">Email</span>b.smyth1@me.com
              </a>
              <a href="https://instagram.com/brendansmythh" target="_blank" rel="noreferrer" className="contact-link">
                <span className="cl-label">Instagram</span>@brendansmythh
              </a>
              <a href="https://www.linkedin.com/in/brendan-smyth-b08879304" target="_blank" rel="noreferrer" className="contact-link">
                <span className="cl-label">LinkedIn</span>linkedin.com/in/brendan-smyth-b08879304
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="contact-full-name">Full Name</label>
              <input id="contact-full-name" name="fullName" type="text" placeholder="Your full name" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea id="contact-message" name="message" rows={5} placeholder="Tell me about your project…" required />
            </div>
            <button type="submit" className="form-submit">Send Message →</button>
          </form>
        </div>
      </section>

      <footer>
        <span className="footer-copy">© 2026 Brendan Smyth. All rights reserved. &nbsp;·&nbsp; FADE OUT.</span>
        <ul className="footer-links">
          <li><a href="#hero">Top</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </footer>
    </>
  )
}
