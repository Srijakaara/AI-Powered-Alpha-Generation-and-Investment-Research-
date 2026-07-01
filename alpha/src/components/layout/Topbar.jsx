import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { Search, RefreshCw, Bell, LogOut, X, Briefcase, Satellite, FileSearch, PieChart, History, Menu } from 'lucide-react'
import { useAuth } from '../../context/useAuth'
import { statusTone } from '../ui/colors'
import { AUDIT_TRAIL } from '../../mock/auditTrail'

function initialsOf(name) {
  return name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase()
}

const PILLAR_ICONS = { Signals: Satellite, Research: FileSearch, Portfolio: PieChart, Memory: History }

function SearchBar() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const inputRef = useRef(null)
  const containerRef = useRef(null)
  const [menuRect, setMenuRect] = useState(null)

  const q = query.trim().toLowerCase()

  const results = useMemo(() => {
    if (!q) return []
    return AUDIT_TRAIL.filter((d) => (
      d.decisionId.toLowerCase().includes(q)
      || d.summary.toLowerCase().includes(q)
      || d.investor.toLowerCase().includes(q)
      || d.actor.toLowerCase().includes(q)
      || d.pillar.toLowerCase().includes(q)
    )).slice(0, 8)
  }, [q])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  const showMenu = isOpen && q !== ''

  useLayoutEffect(() => {
    if (!showMenu) return undefined
    function updateRect() {
      const rect = containerRef.current?.getBoundingClientRect()
      if (rect) setMenuRect(rect)
    }
    updateRect()
    window.addEventListener('resize', updateRect)
    window.addEventListener('scroll', updateRect, true)
    return () => {
      window.removeEventListener('resize', updateRect)
      window.removeEventListener('scroll', updateRect, true)
    }
  }, [showMenu])

  useEffect(() => {
    function handleGlobalKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setIsOpen(true)
      }
    }
    document.addEventListener('keydown', handleGlobalKeyDown)
    return () => document.removeEventListener('keydown', handleGlobalKeyDown)
  }, [])

  useEffect(() => {
    function handleClickOutside(e) {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const goTo = (item) => {
    if (!item) return
    navigate(`/audit/${item.decisionId}`)
    setQuery('')
    setIsOpen(false)
    inputRef.current?.blur()
  }

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => Math.min(i + 1, results.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      goTo(results[activeIndex])
    } else if (e.key === 'Escape') {
      setIsOpen(false)
      inputRef.current?.blur()
    }
  }

  return (
    <div ref={containerRef} className="relative w-full max-w-sm">
      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
      <input
        ref={inputRef}
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        onFocus={() => setIsOpen(true)}
        onKeyDown={handleKeyDown}
        placeholder="Search decisions..."
        className="h-9 w-full rounded border hairline bg-slate-50/70 pl-9 pr-16 text-sm text-slate-700 outline-none focus:border-[#c7cdf9] focus:bg-white focus:ring-4 focus:ring-[#eef2ff]"
      />
      {query ? (
        <button
          type="button"
          onClick={() => { setQuery(''); inputRef.current?.focus() }}
          className="absolute right-2.5 top-1/2 grid h-5 w-5 -translate-y-1/2 place-items-center rounded text-slate-400 hover:bg-slate-100 hover:text-slate-600"
        >
          <X size={14} />
        </button>
      ) : (
        <kbd className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-[3px] border hairline bg-white px-1.5 py-0.5 text-[11px] font-medium text-slate-400">
          &#8984;K
        </kbd>
      )}

      {showMenu && menuRect && createPortal(
        <div
          style={{ position: 'fixed', top: menuRect.bottom + 6, left: menuRect.left, width: Math.max(menuRect.width, 416) }}
          className="z-9999 max-h-[70vh] overflow-y-auto rounded border hairline bg-white shadow-lg"
        >
          {results.length === 0 ? (
            <div className="px-3 py-3 text-sm text-slate-400">No decisions match &ldquo;{query}&rdquo;</div>
          ) : (
            results.map((item, i) => {
              const tone = statusTone(item.status)
              const PillarIcon = PILLAR_ICONS[item.pillar] ?? Briefcase
              return (
                <button
                  key={item.decisionId}
                  type="button"
                  onMouseEnter={() => setActiveIndex(i)}
                  onClick={() => goTo(item)}
                  className={`flex w-full flex-col gap-1.5 border-t hairline px-3 py-2.5 text-left transition-colors ${
                    i === activeIndex ? 'bg-[#eef2ff]' : 'hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-[13px] font-semibold leading-snug text-slate-800">{item.summary}</span>
                    <span className={`flex shrink-0 items-center gap-1 rounded-full ${tone.bg} ${tone.text} px-2 py-0.5 text-[11px] font-semibold capitalize`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${tone.dot}`} />
                      {item.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[11px] text-slate-400">{item.decisionId} &middot; {item.actor}</span>
                    <span className="flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wide text-slate-400">
                      <PillarIcon size={12} />
                      {item.pillar}
                    </span>
                  </div>
                </button>
              )
            })
          )}
        </div>,
        document.body,
      )}
    </div>
  )
}

export function Topbar({ onMenuClick }) {
  const { persona, logout } = useAuth()
  const navigate = useNavigate()

  const name = persona?.name ?? 'Guest'
  const roleLabel = persona?.shortLabel ?? 'Guest'

  const handleSignOut = () => {
    logout()
    navigate('/')
  }

  return (
    <header className="flex h-14 shrink-0 items-center gap-2 border-b hairline bg-white/80 px-3 backdrop-blur-md sm:gap-3 sm:px-5">
      <button
        type="button"
        onClick={onMenuClick}
        className="grid h-9 w-9 shrink-0 place-items-center rounded text-slate-500 hover:bg-slate-50 md:hidden"
      >
        <Menu size={18} />
      </button>
      <SearchBar />

      <div className="ml-auto flex items-center gap-1.5">
        <button type="button" className="grid h-9 w-9 place-items-center rounded text-slate-500 hover:bg-slate-50">
          <RefreshCw size={16} />
        </button>
        <button type="button" className="relative grid h-9 w-9 place-items-center rounded text-slate-500 hover:bg-slate-50">
          <Bell size={16} />
          <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#f43f5e] ring-2 ring-white" />
        </button>

        <div className="mx-1 h-6 w-px bg-[#ececf1]" />

        <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-[#6366f1] to-[#8b8ff7] text-[12px] font-semibold text-white">
          {initialsOf(name)}
        </div>
        <div className="hidden leading-tight sm:block">
          <div className="text-[13px] font-semibold text-slate-800">{name}</div>
          <div className="-mt-0.5 text-[11px] text-slate-400">{roleLabel}</div>
        </div>

        <button
          type="button"
          onClick={handleSignOut}
          className="grid h-9 w-9 place-items-center rounded text-slate-500 hover:bg-slate-50 hover:text-rose-500"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  )
}

export default Topbar
