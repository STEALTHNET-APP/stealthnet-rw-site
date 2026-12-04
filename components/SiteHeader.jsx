'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  BookOpen,
  Boxes,
  GalleryHorizontalEnd,
  Github,
  LayoutDashboard,
  MessagesSquare,
} from 'lucide-react'
import Brand from './Brand'
import { guide, repository } from '../data/project'
import './site-header.css'

const sections = [
  { href: '/', label: 'Обзор', Icon: LayoutDashboard },
  { href: '/#screens', label: 'Экраны', Icon: GalleryHorizontalEnd },
  { href: '/modules/', label: 'Модули', Icon: Boxes },
  { href: '/forum/', label: 'Форум', Icon: MessagesSquare },
]

export default function SiteHeader() {
  const pathname = usePathname()
  const header = useRef(null)
  const toggle = useRef(null)
  const [openedOn, setOpenedOn] = useState(null)
  const [inGallery, setInGallery] = useState(false)
  const [highlight, setHighlight] = useState(null)
  const open = openedOn === pathname

  useEffect(() => {
    if (pathname !== '/') return
    const gallery = document.getElementById('screens')
    if (!gallery) return
    const observer = new IntersectionObserver(
      ([entry]) => setInGallery(entry.isIntersecting),
      { rootMargin: '-78px 0px -88px 0px' },
    )
    observer.observe(gallery)
    return () => observer.disconnect()
  }, [pathname])

  useEffect(() => {
    if (!open) return
    const desktop = window.matchMedia('(min-width: 941px)')
    const close = () => setOpenedOn(null)
    function closeOutside(event) {
      if (!header.current?.contains(event.target)) close()
    }
    desktop.addEventListener('change', close)
    document.addEventListener('pointerdown', closeOutside)
    document.addEventListener('focusin', closeOutside)
    return () => {
      desktop.removeEventListener('change', close)
      document.removeEventListener('pointerdown', closeOutside)
      document.removeEventListener('focusin', closeOutside)
    }
  }, [open])

  const currentHref = pathname === '/' && inGallery ? '/#screens' : pathname
  const active = sections.findIndex(({ href }) =>
    href === '/modules/' || href === '/forum/' ? pathname.startsWith(href) : currentHref === href,
  )
  const indicator = highlight ?? active

  function sectionLinks(mobile) {
    return sections.map(({ href, label, Icon }, index) => {
      const target = href === '/' && pathname === '/' ? '/#content' : href
      const NavLink = target.includes('#') ? 'a' : Link
      return (
        <NavLink
          key={href}
          href={target}
          prefetch={NavLink === Link ? false : undefined}
          aria-current={
            index === active ? (href === '/#screens' ? 'location' : 'page') : undefined
          }
          onClick={() => {
            setOpenedOn(null)
            setHighlight(null)
          }}
          onPointerEnter={mobile ? undefined : () => setHighlight(index)}
          onFocus={mobile ? undefined : () => setHighlight(index)}
        >
          <Icon size={16} aria-hidden="true" />
          {label}
        </NavLink>
      )
    })
  }

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && open) {
          setOpenedOn(null)
          toggle.current?.focus()
        }
      }}
    >
      <div className="header-shell">
        <Brand />
        <nav
          className="top-nav"
          aria-label="Основная навигация"
          style={{
            '--selected-index': Math.max(indicator, 0),
            '--section-count': sections.length,
          }}
          onPointerLeave={() => setHighlight(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setHighlight(null)
          }}
        >
          <span className="nav-indicator" data-visible={indicator >= 0} aria-hidden="true" />
          {sectionLinks(false)}
        </nav>
        <div className="header-actions">
          <a className="header-docs" href={guide}>
            <BookOpen size={16} aria-hidden="true" />
            Документация
          </a>
          <a
            className="github-link"
            href={repository}
            aria-label="Репозиторий STEALTHNET на GitHub"
            title="GitHub"
          >
            <Github size={18} aria-hidden="true" />
          </a>
          <button
            className="menu-toggle"
            ref={toggle}
            type="button"
            aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpenedOn(open ? null : pathname)}
          >
            <span aria-hidden="true" />
            <span aria-hidden="true" />
          </button>
        </div>
        <nav
          className="mobile-nav"
          id="mobile-nav"
          aria-label="Мобильная навигация"
          hidden={!open}
        >
          {sectionLinks(true)}
          <a href={guide} onClick={() => setOpenedOn(null)}>
            <BookOpen size={16} aria-hidden="true" />
            Документация
          </a>
        </nav>
      </div>
    </header>
  )
}
