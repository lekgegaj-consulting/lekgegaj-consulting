'use client'
import { useRef, useState } from 'react'
import { Search, type SearchItem } from './Search'
import { shots, seconds, still } from '@/lib/film'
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
  searchItems,
}: {
  lang: Lang
  page: Page
  slug?: string
  title: string
  searchItems: SearchItem[]
  frame: number
}) {
  const sq = lang === 'sq',
    home = page === 'home'
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const {
    hero,
    seek,
    index,
    playing,
    progress,
    failed,
    step,
    togglePlayback,
    showingFilm,
    videoProps,
  } = useCinema(home, frame)
  const poster = home && !showingFilm ? shots[index] : frame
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
          if (
            event.relatedTarget &&
            !event.currentTarget.contains(event.relatedTarget)
          )
            setOpen(false)
        }}
        className={open ? 'open' : ''}
        onKeyDown={(e) => {
          if (open && e.key === 'Escape') {
            setOpen(false)
            toggle.current?.focus()
          }
        }}
      >
        {open && (
          <div
            className="navShade"
            aria-hidden="true"
            onClick={() => setOpen(false)}
          />
        )}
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
          <Search
            lang={lang}
            items={searchItems}
            onOpen={() => setOpen(false)}
          />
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
          {home ? (
            <a className="headerCall" href={office.phone}>
              <Phone />
              {office.number}
            </a>
          ) : (
            book
          )}
        </div>
      </header>
      <div className={home ? 'hero' : 'hero compact'} ref={hero}>
        <div className="scene" data-shot={home ? shots[index] : frame}>
          <picture>
            <source media="(max-width:900px)" srcSet={still(poster, true)} />
            <Image
              loading="eager"
              fetchPriority="high"
              fill
              src={still(poster)}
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
        {!home && !failed && (
          <button
            className="clipToggle"
            onClick={togglePlayback}
            aria-label={
              playing ? (sq ? 'Ndalo' : 'Pause') : sq ? 'Luaj' : 'Play'
            }
          >
            {playing ? <Pause /> : <Play />}
          </button>
        )}
        <div className="wrap intro">
          <div className="label">
            {slug ? (
              <a href={path(lang, page)}>
                <ArrowLeft />
                {names[lang][page]}
              </a>
            ) : sq ? (
              'Durrës · Shqipëri'
            ) : (
              'Durrës · Albania'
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
                <a className="borderBtn" href={path(lang, 'services')}>
                  {sq ? 'Shërbimet tona' : 'Our Services'}
                  <ArrowRight />
                </a>
              </div>
            </>
          ) : (
            <h1>{title}</h1>
          )}
        </div>
        {home && (
          <div className="wrap bottom">
            <div
              className="controls"
              role="group"
              aria-label={sq ? 'Filmi ilustrues' : 'Illustrative film'}
            >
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
              <span className="counter">0{index + 1}</span>
              <input
                className="track"
                ref={progress}
                type="range"
                min={0}
                max={shots.length * seconds - 0.1}
                step={0.1}
                defaultValue={0}
                onInput={(e) => seek(e.currentTarget.valueAsNumber)}
                aria-label={sq ? 'Pozicioni i filmit' : 'Film position'}
              />
              <span className="length">0{shots.length}</span>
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
      <a className="whatsapp" href={office.whatsapp} aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  )
}
