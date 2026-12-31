import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, NavLink } from "react-router";
import { site } from "../../config/site";

export function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <Link
      className={`brand ${footer ? "brand-footer" : ""}`}
      to="/"
      aria-label="Vimaan Suan Foundation home"
    >
      {site.logoSrc ? (
        <img
          src={site.logoSrc}
          alt="Vimaan Suan Foundation"
          width="150"
          height="150"
        />
      ) : (
        <span className="brand-text">
          <span>Vimaan Suan</span>
          <small>FOUNDATION</small>
          <span className="logo-pending">Official logo · file pending</span>
        </span>
      )}
    </Link>
  );
}

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  useEffect(() => {
    const media = window.matchMedia("(min-width: 801px)");
    const reset = () => setOpen(false);
    media.addEventListener("change", reset);
    return () => media.removeEventListener("change", reset);
  }, []);
  return (
    <header className="site-header">
      <div className="header-inner container">
        <Brand />
        <button
          ref={toggle}
          className="menu-toggle"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="main-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav
          id="main-navigation"
          className={`main-navigation ${open ? "is-open" : ""}`}
          aria-label="Main navigation"
        >
          {site.navigation.map((item) => (
            <NavLink
              key={item.label}
              to={item.href}
              end
              className={({ isActive }) => (isActive ? "nav-active" : "")}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
