'use client'

import { useEffect, useRef, useState } from 'react'

const chapterSeconds = 4
const chapters = 8

// The master and the portrait cut have identical keyframes every four seconds.
// Interior pages only fetch the matching short shot and hold its final frame.
export function useCinema(home: boolean, frame: number) {
  const hero = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const progress = useRef<HTMLElement>(null)
  const [index, setIndex] = useState(frame)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(false)
  const [solid, setSolid] = useState(false)
  const requested = useRef(false)
  const active = useRef(false)

  function sync() {
    const v = video.current
    if (!v || !home) return
    const time = v.currentTime
    setIndex(Math.min(chapters - 1, Math.floor(time / chapterSeconds)))
    progress.current?.style.setProperty(
      '--played',
      String(time / (chapters * chapterSeconds)),
    )
  }

  function play() {
    const v = video.current
    if (!v || failed) return
    requested.current = true
    if (!v.getAttribute('src')) {
      const file = home
        ? matchMedia('(max-aspect-ratio: 4/5)').matches
          ? 'portrait'
          : 'adriatic'
        : String(frame)
      v.muted = true
      v.src = '/cinema/' + file + '.mp4'
      if (home && index) v.currentTime = index * chapterSeconds
    }
    if (!active.current) return
    v.play().catch((error) => {
      if (error.name === 'AbortError') return
      requested.current = false
      setPlaying(false)
      if (error.name !== 'NotAllowedError') setFailed(true)
    })
  }
  function togglePlayback() {
    const v = video.current
    if (!v) return
    if (v.paused) play()
    else {
      requested.current = false
      v.pause()
    }
  }
  function step(delta: number) {
    const next = (index + delta + chapters) % chapters
    setIndex(next)
    const v = video.current
    if (v?.getAttribute('src') && !failed) v.currentTime = next * chapterSeconds
  }
  useEffect(() => {
    const v = video.current!
    const el = hero.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData
    let onScreen = false
    function visibility() {
      active.current = onScreen && !document.hidden
      if (!active.current) v.pause()
      else if (requested.current && !v.ended) play()
    }
    function preference() {
      requested.current = !motion.matches && !saveData
      if (!requested.current) {
        v.pause()
        setVisible(false)
      } else visibility()
      scroll()
    }
    function scroll() {
      setSolid(window.scrollY > 30)
      if (window.scrollY < window.innerHeight)
        el.style.setProperty(
          '--shift',
          motion.matches || innerWidth <= 800 ? '0px' : scrollY * 0.15 + 'px',
        )
    }
    // Exclude the strip hidden behind the fixed navigation after an anchor jump.
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        visibility()
      },
      { rootMargin: '-90px 0px 0px 0px' },
    )
    observer.observe(el)
    preference()
    document.addEventListener('visibilitychange', visibility)
    motion.addEventListener('change', preference)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => {
      observer.disconnect()
      v.pause()
      document.removeEventListener('visibilitychange', visibility)
      motion.removeEventListener('change', preference)
      window.removeEventListener('scroll', scroll)
    }
    // A language or page change mounts a new player. Playback updates must not reset the observer.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return {
    hero,
    solid,
    index,
    playing,
    progress,
    failed,
    step,
    togglePlayback,
    showingFilm: visible && !failed,
    videoProps: {
      ref: video,
      onTimeUpdate: sync,
      onPlaying: () => {
        setPlaying(true)
        setVisible(true)
      },
      onPause: () => setPlaying(false),
      onError: () => {
        setFailed(true)
        setPlaying(false)
        requested.current = false
      },
    },
  }
}
