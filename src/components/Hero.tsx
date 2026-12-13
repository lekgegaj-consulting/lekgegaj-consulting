'use client'
import { useRef, useState } from 'react'
import { useCinema } from './useCinema'
import Image from 'next/image'
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Menu,
  X,
  Pause,
  Play,
  Phone,
} from 'lucide-react'
import {
  menu,
  names,
  path,
  Lang,
  Page,
  office,
  consult,
  request,
} from '@/lib/site'

export function Hero({
  lang,
  page,
  slug,
  title,
  frame,
}: {
  lang: Lang
  page: Page
  slug?: string
  title: string
  frame: number
}) {
  const sq = lang === 'sq',
    home = page === 'home'
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const {
    hero,
    solid,
    index,
    playing,
    progress,
    failed,
    step,
    togglePlayback,
    showingFilm,
    videoProps,
  } = useCinema(home, frame)
  const book = (
    <a className="btn primary" href={request(lang)}>
      {consult[lang]}
      <ArrowUpRight />
    </a>
  )
  return (
    <>
      <header
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false)
        }}
        className={solid || open ? 'solid' : ''}
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        <div className="wrap bar">
          <a href={path(lang, 'home')}>
            <Image
              priority
              className="logo"
              src="/logo.svg"
              width={184}
              height={88}
              alt={office.company}
            />
          </a>
          <div className="lang">
            {(['sq', 'en'] as const).map((l) => (
              <a
                key={l}
                lang={l}
                aria-current={lang === l ? 'true' : undefined}
                href={path(l, page, slug)}
              >
                {l.toUpperCase()}
              </a>
            ))}
          </div>
          <button
            ref={toggle}
            className="mobile"
            aria-label={sq ? 'Menuja' : 'Menu'}
            aria-expanded={open}
            aria-controls="nav"
            onClick={(event) => {
              event.currentTarget.focus()
              setOpen(!open)
            }}
          >
            {open ? <X /> : <Menu />}
          </button>
          <nav id="nav" className={open ? 'shown' : ''}>
            {menu.map((p) => (
              <a
                aria-current={p === page ? 'page' : undefined}
                key={p}
                href={path(lang, p)}
              >
                {names[lang][p]}
              </a>
            ))}
            {book}
            <a className="mobile" href={office.phone}>
              <Phone />
              {office.number}
            </a>
          </nav>
          {book}
        </div>
      </header>
      <div className={home ? 'hero' : 'hero compact'} ref={hero}>
        <div className="scene">
          <picture>
            <source
              media="(max-width:750px)"
              srcSet={'/small' + (showingFilm ? frame : index) + '.webp'}
            />
            <Image
              priority
              fill
              src={'/frame' + (showingFilm ? frame : index) + '.webp'}
              alt=""
            />
          </picture>
          <video
            {...videoProps}
            className={showingFilm ? 'screen running' : 'screen'}
            aria-hidden="true"
            muted
            playsInline
            disablePictureInPicture
            preload="none"
            loop={home}
          />
        </div>
        <div className="wrap intro">
          <div className="label">
            {slug ? (
              <a href={path(lang, page)}>
                <ArrowLeft />
                {names[lang][page]}
              </a>
            ) : sq ? (
              'Durrës, Shqipëri'
            ) : (
              'Durrës, Albania'
            )}
          </div>
          {home ? (
            <>
              <h1>
                <span>{sq ? 'Konsulencë ligjore' : 'Legal & Business'}</span>
                <br />
                <em>{sq ? 'dhe biznesi' : 'Consulting'}</em>
              </h1>
              <p>
                {sq
                  ? 'Këshillim ligjor, mbrojtje penale dhe konsulencë strategjike për individë dhe kompani në Shqipëri dhe jashtë saj.'
                  : 'Legal counsel, criminal defence and strategic business advice for individuals and companies in Albania and abroad.'}
              </p>
              <div className="actions">
                {book}
                <a className="btn borderBtn" href={path(lang, 'services')}>
                  {sq ? 'Shërbimet tona' : 'Our Services'}
                  <ArrowRight />
                </a>
                <a className="call" href={office.phone}>
                  <Phone />
                  {sq ? 'Telefononi' : 'Call Us'}
                </a>
              </div>
            </>
          ) : (
            <h1>{title}</h1>
          )}
        </div>
        {home && (
          <div className="wrap bottom">
            <div className="controls">
              <button
                aria-label={sq ? 'Skena e mëparshme' : 'Previous scene'}
                onClick={() => step(-1)}
              >
                <ArrowLeft />
              </button>
              <button
                aria-label={sq ? 'Skena tjetër' : 'Next scene'}
                onClick={() => step(1)}
              >
                <ArrowRight />
              </button>
              <span>0{index + 1}</span>
              <div className="track">
                <i
                  ref={progress}
                  style={
                    showingFilm
                      ? undefined
                      : { transform: 'scaleX(' + (index + 1) / 8 + ')' }
                  }
                />
              </div>
              08
              <button
                className="pause"
                disabled={failed}
                aria-label={
                  playing ? (sq ? 'Ndalo' : 'Pause') : sq ? 'Luaj' : 'Play'
                }
                onClick={togglePlayback}
              >
                {playing ? <Pause /> : <Play />}
              </button>
            </div>
            <a href="#main" className="scroll">
              {sq ? 'Më poshtë' : 'Scroll down'}
              <ArrowDown />
            </a>
          </div>
        )}
      </div>
      <a
        className={solid ? 'whatsapp docked' : 'whatsapp'}
        href={office.whatsapp}
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M20.5 3.5A11.8 11.8 0 0 0 1.6 17.7L0 24l6.4-1.7a11.9 11.9 0 0 0 14.1-18.8ZM12 21.7a10 10 0 0 1-5.3-1.5l-3.8 1 1-3.7a9.9 9.9 0 1 1 8.1 4.2Zm5.5-7.3-2.1-1c-.4-.2-.6-.1-.8.2l-1 1.2c-.2.2-.4.2-.7.1-1.9-.8-3.2-2-4-3.5-.2-.3 0-.5.2-.7l.7-.9c.1-.2.1-.4 0-.7l-1-2.3c-.2-.5-.5-.5-.9-.5-.6 0-.9.1-1.3.5-1.6 1.6-1 3.8.2 5.6 2.4 3.6 5 5 7.5 5.6 1.5.4 3.6-.7 3.8-2.2.1-.7 0-1.1-.6-1.4Z" />
        </svg>
      </a>
    </>
  )
}
