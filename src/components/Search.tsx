'use client'

import { useRef, useState } from 'react'
import { ArrowUpRight, Search as Lens, X } from 'lucide-react'
import type { Lang } from '@/lib/site'

export type SearchItem = {
  title: string
  group: string
  description: string
  href: string
}
const normal = (value: string) =>
  value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')

export function Search({
  lang,
  items,
  onOpen,
}: {
  lang: Lang
  items: SearchItem[]
  onOpen: () => void
}) {
  const modal = useRef<HTMLDialogElement>(null)
  const hits = useRef<HTMLDivElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const terms = normal(query.trim()).split(/\s+/)
  const results = items.filter((i) =>
    terms.every((term) =>
      normal(i.title + ' ' + i.description + ' ' + i.group).includes(term),
    ),
  )
  const sq = lang === 'sq',
    label = sq ? 'Kërko në faqe' : 'Search the site'
  return (
    <>
      <button
        className="lens"
        aria-label={label}
        aria-haspopup="dialog"
        onClick={() => {
          onOpen()
          setQuery('')
          modal.current?.showModal()
          hits.current?.scrollTo(0, 0)
          input.current?.focus()
        }}
      >
        <Lens size={21} />
      </button>
      <dialog
        aria-label={label}
        ref={modal}
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <div className="searchBody">
          <div className="query">
            <Lens />
            <input
              type="search"
              aria-label={label}
              ref={input}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                sq
                  ? 'Kërkoni shërbime ose botime'
                  : 'Search services or insights'
              }
            />
            <button
              aria-label={sq ? 'Mbyll' : 'Close'}
              onClick={() => modal.current?.close()}
            >
              <X />
            </button>
          </div>
          <div className="hits" ref={hits}>
            <p className="status" role="status">
              {results.length
                ? (sq ? 'Rezultate' : 'Results') + ' · ' + results.length
                : sq
                  ? 'Nuk u gjet asnjë rezultat. Provoni një fjalë tjetër.'
                  : 'No matches. Try a different keyword.'}
            </p>
            {results.map((i) => (
              <a key={i.href} href={i.href}>
                <span>
                  <small>{i.group}</small>
                  {i.title}
                </span>
                <ArrowUpRight />
              </a>
            ))}
          </div>
        </div>
      </dialog>
    </>
  )
}
