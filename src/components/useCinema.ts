'use client'

import { useEffect, useRef, useState } from 'react'
import { cinema, shots, seconds } from '@/lib/film'

export function useCinema(home: boolean, frame: number) {
  const hero = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [failed, setFailed] = useState(false)
  const [visible, setVisible] = useState(false)
  const requested = useRef(false)
  const progress = useRef<HTMLInputElement>(null)

  function sync() {
    const v = video.current
    if (!v || !home || !visible) return
    setIndex(Math.min(shots.length - 1, Math.floor(v.currentTime / seconds)))
    if (progress.current) progress.current.value = String(v.currentTime)
  }
  function start(v: HTMLVideoElement, offset: number) {
    if (v.error) return
    if (!v.hasAttribute('src')) {
      const file = home
        ? matchMedia(
            '(max-width: 900px), (pointer: coarse) and (max-width: 1024px)',
          ).matches
          ? 'compact'
          : 'coast'
        : String(frame)
      v.defaultMuted = true
      v.muted = true
      v.playsInline = true
      v.src = cinema + file + '.mp4'
      if (offset) v.currentTime = offset
    } else if (v.ended) {
      v.currentTime = 0
    }
    v.play().catch((e) => {
      if (e.name === 'AbortError') return
      requested.current = false
      setPlaying(false)
      if (e.name !== 'NotAllowedError') setFailed(true)
    })
  }
  function togglePlayback() {
    const v = video.current
    if (!v) return
    requested.current = v.paused
    if (v.paused) start(v, Number(progress.current?.value) || 0)
    else v.pause()
  }
  function seek(time: number) {
    const v = video.current
    setIndex(Math.min(shots.length - 1, Math.floor(time / seconds)))
    if (progress.current) progress.current.value = String(time)
    if (v?.hasAttribute('src') && !failed) v.currentTime = time
  }
  function step(delta: number) {
    seek(((index + delta + shots.length) % shots.length) * seconds)
  }
  useEffect(() => {
    const v = video.current!,
      el = hero.current!
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    const saveData = (
      navigator as Navigator & { connection?: { saveData?: boolean } }
    ).connection?.saveData
    let onScreen = false
    function visibility() {
      if (!onScreen || document.hidden || !requested.current) v.pause()
      else if (!v.ended) start(v, 0)
    }
    function preference() {
      requested.current = !motion.matches && !saveData
      if (!requested.current) setVisible(false)
      visibility()
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting
        visibility()
      },
      { rootMargin: '-100px 0px 0px 0px' },
    )
    observer.observe(el)
    preference()
    document.addEventListener('visibilitychange', visibility)
    motion.addEventListener('change', preference)
    return () => {
      observer.disconnect()
      v.pause()
      document.removeEventListener('visibilitychange', visibility)
      motion.removeEventListener('change', preference)
    }
    // start only depends on this page's media, never on playback state.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frame, home])
  return {
    hero,
    index,
    playing,
    progress,
    failed,
    seek,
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
      onEnded: () => {
        requested.current = false
        setPlaying(false)
      },
      onError: () => {
        setFailed(true)
        setPlaying(false)
        requested.current = false
      },
    },
  }
}
