'use client'
import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Globe2,
  Menu,
  X,
  Pause,
  Play,
  Phone,
} from 'lucide-react'
import { names, navPages, path, Lang, Page, phone, whatsapp, consultation, displayPhone } from '@/lib/site'

const slides = ['port', 'city', 'advice', 'arena', 'castle', 'coast']
export function Hero({ lang, page, detail }: { lang: Lang; page: Page; detail?: { title: string; image: string; alternate: string } }) {
  const sq = lang === 'sq',
    home = page === 'home',
    nav = names[lang]
  const [open, setOpen] = useState(false)
  const [languages, setLanguages] = useState(false)
  const [index, setIndex] = useState(0)
  const [ready, setReady] = useState(false)
  const [playing, setPlaying] = useState(false)
  const hero = useRef<HTMLElement>(null)
  useEffect(() => {
    if (!home) return
    const load = setTimeout(() => setReady(true), 2200)
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const reset = () => setPlaying(!motion.matches)
    reset()
    function scroll() {
      if (!motion.matches && innerWidth > 800 && scrollY < innerHeight)
        hero.current?.style.setProperty('--shift', scrollY * 0.16 + 'px')
    }
    motion.addEventListener('change', reset)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      clearTimeout(load)
      window.removeEventListener('scroll', scroll)
      motion.removeEventListener('change', reset)
    }
  }, [home])
  useEffect(() => {
    if (!playing) return
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((n) => (n + 1) % slides.length)
    }, 10000)
    return () => clearInterval(timer)
  }, [playing])
  function step(delta: number) {
    setPlaying(false)
    setIndex((index + delta + slides.length) % slides.length)
  }
  const consult = sq ? 'Kërkoni konsultë' : 'Book a Consultation'
  const backgrounds = home
    ? slides
    : [detail?.image || (page === 'services' ? 'city' : page === 'about' ? 'castle' : 'port')]
  return (
    <header
      ref={hero}
      className={home ? 'hero' : 'hero compact'}
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          setOpen(false)
          setLanguages(false)
        }
      }}
    >
      <div className="scene">
        {backgrounds.map(
          (name, i) =>
            (i === 0 || i === index || ready) && (
              <Image
                key={name}
                fill
                priority={i === 0}
                className={i === index ? 'active' : ''}
                src={'/' + name + '.webp'}
                alt=""
              />
            ),
        )}
      </div>
      <div className="bar wrap">
        <a href={path(lang, 'home')}>
          <Image
            className="logo"
            src="/logo.svg"
            width={184}
            height={88}
            priority
            alt="Lekgegaj Consulting – Law & Business Consulting"
          />
        </a>
        <nav className={open ? 'shown' : ''}>
          {navPages.map((p) => (
            <a
              key={p}
              aria-current={page === p ? 'page' : undefined}
              href={path(lang, p)}
            >
              {nav[p]}
            </a>
          ))}
          <a className="mobile" href={phone}>
            <Phone size={16} /> {displayPhone}
          </a>
          <a className="mobile" href={consultation(lang)}>{consult}</a>
          <a className="mobile" href={whatsapp}>
            WhatsApp
          </a>
        </nav>
        <div className="tools">
          <div
            className="langs"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget))
                setLanguages(false)
            }}
          >
            <button
              aria-expanded={languages}
              onClick={() => {
                setLanguages(!languages)
                setOpen(false)
              }}
            >
              <Globe2 size={17} />
              {lang.toUpperCase()}
              <ChevronDown size={14} />
            </button>
            {languages && (
              <div>
                <a lang="en" href={detail ? path('en', page) + '/' + detail.alternate.split('/').pop() : path('en', page)}>
                  English
                </a>
                <a lang="sq" href={detail ? path('sq', page) + '/' + detail.alternate.split('/').pop() : path('sq', page)}>
                  Shqip
                </a>
              </div>
            )}
          </div>
          <a className="bordered" href={consultation(lang)}>
            {consult}
            <ArrowUpRight size={17} />
          </a>
          <button
            className="mobile"
            aria-label={sq ? 'Menuja' : 'Menu'}
            aria-expanded={open}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div className="wrap intro">
        <div className="label">Durrës, {sq ? 'Shqipëri' : 'Albania'}</div>
        {home ? (
          <>
            <h1>
              {sq ? 'Konsulencë ligjore' : 'Legal & Business'}
              <br />
              <em>{sq ? 'dhe biznesi' : 'Consulting'}</em>
            </h1>
            <p>
              {sq
                ? 'Këshillim ligjor, mbrojtje penale dhe këshillim strategjik për individë dhe kompani në Shqipëri dhe jashtë saj.'
                : 'Legal counsel, criminal defence and strategic business advice for individuals and companies in Albania and abroad.'}
            </p>
            <div className="flex flex-wrap gap-4">
              <a className="gold" href={consultation(lang)}>
                {consult}
                <ArrowUpRight size={19} />
              </a>
              <a className="ghost" href="#services">
                {sq ? 'Shërbimet tona' : 'Our Services'}
                <ArrowRight size={18} />
              </a>
              <a className="ghost" href={phone}>{sq ? 'Na telefononi' : 'Call Us'}</a>
              <a className="ghost" href={whatsapp}>WhatsApp</a>
            </div>
          </>
        ) : (
          <h1>{detail?.title || nav[page]}</h1>
        )}
      </div>
      {home && (
        <div className="bottom wrap">
          <a href="#about">
            <ArrowDown size={18} />
            {sq ? 'Zbuloni më shumë' : 'Scroll to explore'}
          </a>
          <div className="controls">
            <button
              aria-label={
                playing ? (sq ? 'Ndalo' : 'Pause') : sq ? 'Luaj' : 'Play'
              }
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause size={15} /> : <Play size={15} />}
            </button>
            <span>0{index + 1}</span>
            <div className="track">
              <div
                style={{ width: ((index + 1) * 100) / slides.length + '%' }}
              />
            </div>
            0{slides.length}
            <button
              className="circle"
              aria-label={sq ? 'Prapa' : 'Previous'}
              onClick={() => step(-1)}
            >
              <ArrowLeft size={19} />
            </button>
            <button
              className="circle"
              aria-label={sq ? 'Para' : 'Next'}
              onClick={() => step(1)}
            >
              <ArrowRight size={19} />
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
