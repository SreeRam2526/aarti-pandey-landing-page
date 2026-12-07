import { useEffect, useRef, useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const toggleBtnRef = useRef(null);

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        toggleBtnRef.current?.focus();
      }
    }

    function handleClickOutside(event) {
      if (menuOpen && headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header" ref={headerRef}>
      <div className="container header-inner">
        <a href="#top" className="brand" onClick={closeMenu}>
          <img
            src="/assets/logo.svg"
            alt="Aarti Pandey logo"
            width="36"
            height="36"
            className="brand-logo"
          />
          <span className="brand-name">Aarti Pandey</span>
        </a>

        <button
          ref={toggleBtnRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>

        <nav
          id="primary-nav"
          className={`primary-nav${menuOpen ? " is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <ul className="nav-list">
            <li>
              <a href="#services" className="nav-link" onClick={closeMenu}>
                Services
              </a>
            </li>
            <li>
              <a href="#registration" className="nav-link" onClick={closeMenu}>
                Registration
              </a>
            </li>
            <li>
              <a href="#registration" className="btn btn-primary nav-cta" onClick={closeMenu}>
                Register
              </a>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}