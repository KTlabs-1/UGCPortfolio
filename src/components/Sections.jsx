import { useRef, useState } from 'react'
import Icon from './Icon.jsx'
import {
  profile, traits, niches, videos, photos, services, brands, testimonials, showPlaceholderNotes,
} from '../content.js'

const Note = ({ children }) => (showPlaceholderNotes ? <p className="note">{children}</p> : null)

export function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a className="logo" href="#top">{profile.name}</a>
        <div className="links">
          <a href="#about">About</a>
          <a href="#work">Work</a>
          <a href="#photos">Photos</a>
          <a href="#services">Services</a>
        </div>
        <a className="btn cta" href="#contact">Work with me</a>
      </div>
    </nav>
  )
}

export function Hero() {
  return (
    <header className="band hero" id="top">
      <div className="wrap">
        <div>
          <h1>{profile.name}</h1>
          <div className="role">{profile.role}</div>
          <p>
            {profile.tagline} I make beauty, skincare, haircare and lifestyle content that feels like a
            recommendation from a friend, made for your brand, product, event or campaign.
          </p>
          <div className="row">
            <a className="btn" href="#contact">Start a collaboration</a>
            <a className="btn ghost" href="#work">See my work</a>
          </div>
        </div>
        <div className="arch">
          <div className="frame"><img src={profile.heroImage} alt={`Portrait of ${profile.name}`} /></div>
          <div className="chip"><b>{profile.combinedFollowers}</b>followers across<br />TikTok &amp; Instagram</div>
          <div className="tag">{profile.name} ♡</div>
        </div>
      </div>
      <div className="wrap ticker">
        {niches.map((n) => <span key={n.title}>{n.title}</span>)}
      </div>
    </header>
  )
}

export function About() {
  return (
    <section className="band light about" id="about">
      <div className="wrap">
        <div className="pic"><img src={profile.aboutImage} alt={`${profile.name} taking a mirror selfie`} /></div>
        <div>
          <h2>Hi, I'm <i>{profile.name}</i></h2>
          <p>
            I'm a content and UGC creator who shares real routines, honest reviews and the little self-care
            moments in between. My style is warm, polished and relatable: natural light, clean framing and a
            genuine voice that makes people stop scrolling and trust what they see.
          </p>
          <p>
            Whether you need scroll-stopping videos for paid ads, product photos for your shop, or organic posts
            for your socials, I create content that looks good and actually connects with the people you want to reach.
          </p>
          <ul className="traits">{traits.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </div>
    </section>
  )
}

export function Niches() {
  return (
    <section className="band" id="niches">
      <div className="wrap">
        <div className="head">
          <h2>Niches &amp; <i>content</i></h2>
          <p className="muted lede">The spaces I create in most, and where my audience already listens.</p>
        </div>
        <div className="niches">
          {niches.map((n) => (
            <div className="niche" key={n.title}>
              <Icon name={n.icon} />
              <h3>{n.title}</h3>
              <p>{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function VideoCard({ v }) {
  const ref = useRef(null)
  const [playing, setPlaying] = useState(false)
  const start = () => {
    const el = ref.current
    if (!el) return
    document.querySelectorAll('.reel video').forEach((o) => { if (o !== el) o.pause() })
    setPlaying(true)
    el.play().catch(() => {})
  }
  const cls = `phone${v.wide ? ' wide' : ''}${playing ? ' playing' : ''}`
  const overlay = (
    <>
      <span className="pill">{v.tag}</span>
      <span className="play"><svg viewBox="0 0 10 12"><path d="M0 0l10 6-10 6z" /></svg></span>
      <span className="cap"><b>{v.title}</b>{v.brand && <span>{v.brand}</span>}</span>
    </>
  )
  if (v.src) {
    return (
      <div className={cls}>
        <video
          ref={ref}
          src={v.src}
          poster={v.cover || undefined}
          controls={playing}
          playsInline
          preload="none"
          onPause={(e) => { if (e.currentTarget.ended) setPlaying(false) }}
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button className="start" onClick={start} aria-label={`Play ${v.title}`}>{overlay}</button>
        )}
      </div>
    )
  }
  const inner = <>{v.cover ? <img src={v.cover} alt="" /> : null}{overlay}</>
  return v.url
    ? <a className={cls} href={v.url} target="_blank" rel="noopener noreferrer">{inner}</a>
    : <div className={cls}>{inner}</div>
}

export function Videos() {
  const reel = useRef(null)
  const step = (d) => {
    const el = reel.current
    if (!el?.firstElementChild) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: d * (el.firstElementChild.offsetWidth + 20), behavior: reduce ? 'auto' : 'smooth' })
  }
  const onKey = (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
  }
  return (
    <section className="band videos" id="work">
      <div className="wrap">
        <div className="head">
          <h2 style={{ color: 'var(--plum)' }}>Video <i>showcase</i></h2>
          <div className="ctrl">
            <button onClick={() => step(-1)} aria-label="Previous videos">‹</button>
            <button onClick={() => step(1)} aria-label="Next videos">›</button>
          </div>
        </div>
        <div className="reel" ref={reel} tabIndex={0} onKeyDown={onKey} aria-label="Video showcase">
          {videos.map((v, i) => <VideoCard key={i} v={v} />)}
        </div>
      </div>
    </section>
  )
}

export function Photos() {
  return (
    <section className="band" id="photos">
      <div className="wrap">
        <div className="head">
          <h2>Photo<i>graphy</i></h2>
          <p className="muted lede">Product flat lays, lifestyle shots and in-hand content for listings, ads and socials.</p>
        </div>
        <div className="grid stagger">
          {photos.map((p, i) => (
            <figure key={i} className={`${p.size}${p.src ? '' : ' empty'}`}>
              {p.src ? (
                <>
                  <img src={p.src} alt={p.caption} loading="lazy" />
                  <figcaption>{p.caption}</figcaption>
                </>
              ) : (
                <span>{p.caption}<br /><small style={{ fontSize: 13, fontStyle: 'normal' }}>Photo coming soon</small></span>
              )}
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Stats() {
  return (
    <section className="band stats" id="stats">
      <div className="wrap">
        <div>
          <h2>My <i>audience</i></h2>
          <p style={{ maxWidth: '40ch' }}>A growing, engaged community that comes to me for beauty finds, routines and real reviews.</p>
        </div>
        <div className="nums">
          <div className="num"><b>{profile.tiktok.followers}</b><span>TikTok followers</span><br /><a href={profile.tiktok.url}>{profile.tiktok.handle}</a></div>
          <div className="num"><b>{profile.instagram.followers}</b><span>Instagram followers</span><br /><a href={profile.instagram.url}>{profile.instagram.handle}</a></div>
          <div className="num"><b>{niches.length}</b><span>content niches</span></div>
        </div>
      </div>
    </section>
  )
}

export function Services() {
  return (
    <section className="band light" id="services">
      <div className="wrap">
        <div className="head">
          <h2>Services &amp; <i>rates</i></h2>
          <p className="muted lede">Every brand is different, so packages are tailored. Ask for a custom quote.</p>
        </div>
        <div className="svc">
          {services.map((s) => (
            <div className={`card${s.featured ? ' feat' : ''}`} key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <div className="rate">{s.rate}</div>
            </div>
          ))}
        </div>
        <Note>Rates are placeholders until final pricing is set.</Note>
      </div>
    </section>
  )
}

export function Brands() {
  return (
    <section className="band" id="brands">
      <div className="wrap">
        <div className="head">
          <h2>Brands &amp; <i>kind words</i></h2>
          <p className="muted lede">Brands I've worked with and featured in my content.</p>
        </div>
        <div className="brands">
          {brands.map((b, i) => (
            <div key={i}>{b.logo ? <img className="brand-logo" src={b.logo} alt={b.name} loading="lazy" /> : <span>{b.name}</span>}</div>
          ))}
        </div>
        <div className="quotes">
          {testimonials.map((t, i) => (
            <div className="quote" key={i}><q>{t.quote}</q><span>{t.from}</span></div>
          ))}
        </div>
        <Note>Quotes are placeholders until real ones from brands are added.</Note>
      </div>
    </section>
  )
}

export function Contact() {
  const [label, setLabel] = useState('Copy email address')
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setLabel('Copied ♡')
    } catch {
      setLabel(profile.email)
    }
    setTimeout(() => setLabel('Copy email address'), 2500)
  }
  return (
    <section className="band contact" id="contact">
      <div className="wrap">
        <h2>Let's work together</h2>
        <p className="lede">
          Would you like to collaborate with me for your brand, product, event or campaign? Send me a message and
          I'll get back to you.
        </p>
        <div className="ways">
          <a className="way" href={`mailto:${profile.email}`}><Icon name="mail" /><span><small>Email</small><b>{profile.email}</b></span></a>
          <a className="way" href={profile.tiktok.url} target="_blank" rel="noopener noreferrer"><Icon name="tiktok" /><span><small>TikTok</small><b>{profile.tiktok.handle}</b></span></a>
          <a className="way" href={profile.instagram.url} target="_blank" rel="noopener noreferrer"><Icon name="instagram" /><span><small>Instagram</small><b>{profile.instagram.handle}</b></span></a>
        </div>
        <div className="copy"><button className="btn" onClick={copy}>{label}</button></div>
      </div>
    </section>
  )
}

export function Footer() {
  return <footer>{profile.tagline.replace(/\.$/, '')} ♡</footer>
}
