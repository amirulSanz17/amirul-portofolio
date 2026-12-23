import type { ReactNode } from "react"

import { useEffect, useRef, useState } from "react"

import { navigateAdmin } from "./AdminApp"

import { supabase } from "../lib/supabase"

const links = [
  { label: "Dashboard", path: "/admin" },
  { label: "Experience", path: "/admin/experiences" },
  { label: "Projects", path: "/admin/projects" },
  { label: "Achievements", path: "/admin/achievements" },
  { label: "Activities", path: "/admin/activities" },
]

function isLinkActive(currentPath: string, linkPath: string) {
  if (linkPath === "/admin") {
    return (
      currentPath === "/admin" ||
      currentPath === "/admin/" ||
      !links.some(
        (link) => link.path !== "/admin" && currentPath.startsWith(link.path),
      )
    )
  }
  return currentPath.startsWith(linkPath)
}

export default function AdminLayout({
  email,
  currentPath,
  children,
  onReturnToPortfolio,
}: {
  email: string
  currentPath: string
  children: ReactNode
  onReturnToPortfolio: () => void
}) {
  const [error, setError] = useState("")
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setMenuOpen(false)
  }, [currentPath])

  useEffect(() => {
    if (!menuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false)
        menuButtonRef.current?.focus()
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [menuOpen])

  async function signOut() {
    setError("")
    setMenuOpen(false)

    const { error: signOutError } = await supabase.auth.signOut({
      scope: "local",
    })

    if (signOutError) setError(signOutError.message)
    else navigateAdmin("/admin/login")
  }

  return (
    <div className="admin-shell">
      <aside className="admin-sidebar" data-open={menuOpen ? "true" : "false"}>
        <div className="admin-sidebar-header">
          <a
            className="admin-brand"
            href="/"
            onClick={(event) => {
              event.preventDefault()
              setMenuOpen(false)
              void onReturnToPortfolio()
            }}
          >
            Amirul <span>Ichsandina</span>
          </a>
          <button
            ref={menuButtonRef}
            type="button"
            className="admin-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="admin-navigation-panel"
            aria-label={
              menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"
            }
            onClick={() => setMenuOpen((open) => !open)}
          >
            <svg
              aria-hidden="true"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
            >
              {menuOpen ? (
                <path
                  d="M6 6l12 12M18 6L6 18"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              ) : (
                <path
                  d="M4 7h16M4 12h16M4 17h16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              )}
            </svg>
            <span>{menuOpen ? "Tutup" : "Menu"}</span>
          </button>
        </div>

        <div id="admin-navigation-panel" className="admin-nav-panel">
          <p className="admin-sidebar-label">Workspace</p>
          <nav className="admin-nav" aria-label="Admin navigation">
            {links.map((link) => {
              const active = isLinkActive(currentPath, link.path)
              return (
                <a
                  key={link.path}
                  href={link.path}
                  className={active ? "active" : undefined}
                  aria-current={active ? "page" : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    setMenuOpen(false)
                    navigateAdmin(link.path)
                  }}
                >
                  {link.label}
                </a>
              )
            })}
          </nav>
          <div className="admin-account">
            <span className="admin-muted">{email}</span>
            <button type="button" className="btn-outline" onClick={signOut}>
              Sign out
            </button>
          </div>
        </div>
      </aside>

      {menuOpen && (
        <div
          className="admin-nav-backdrop"
          aria-hidden="true"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <main className="admin-main">
        {error && (
          <p className="admin-alert admin-alert-error" role="alert">
            {error}
          </p>
        )}
        {children}
      </main>
    </div>
  )
}
