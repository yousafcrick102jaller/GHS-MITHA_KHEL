import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

const navItems = [
    { label: "Home", to: "/" },
    { label: "About", to: "/about" },
    { label: "Gallery", to: "/gallery" },
    { label: "Contact", to: "/contact" },
    { label: "Student Info", to: "/result" },
    { label: "Result", to: "/board-result" },
    { label: "Our Team", to: "/team" },
];

function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const [theme, setTheme] = useState(() => {
        const savedTheme = localStorage.getItem("ghs-theme");
        if (savedTheme === "light" || savedTheme === "dark") return savedTheme;
        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    });

    useEffect(() => {
        document.documentElement.dataset.theme = theme;
        localStorage.setItem("ghs-theme", theme);
    }, [theme]);

    useEffect(() => {
        const closeOnEscape = (event) => {
            if (event.key === "Escape") setMenuOpen(false);
        };
        window.addEventListener("keydown", closeOnEscape);
        return () => window.removeEventListener("keydown", closeOnEscape);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <header className="site-header">
            <div className="header-shell">
                <div className="brand">
                    <Link className="brand-link" to="/" onClick={closeMenu}>
                        <span className="logo-frame">
                            <img
                                className="school-logo"
                                src="/info/G_H_S%20LOGO.jpg"
                                alt="GHS Mitha Khel school crest"
                            />
                        </span>
                        <span className="brand-copy">
                            <strong>GHS Mitha Khel</strong>
                            <small>Learn · Lead · Succeed</small>
                        </span>
                    </Link>
                </div>

                <div className={`nav-wrap ${menuOpen ? "is-open" : ""}`}>
                    <nav className="main-nav" aria-label="Main navigation">
                        {navItems.map((item) =>
                            item.to ? (
                                <NavLink
                                    className={({ isActive }) =>
                                        `nav-link ${isActive ? "active" : ""}`
                                    }
                                    to={item.to}
                                    key={item.label}
                                    onClick={closeMenu}
                                    end={item.to === "/"}
                                >
                                    {item.label}
                                </NavLink>
                            ) : (
                                <a
                                    className="nav-link"
                                    href={item.href}
                                    key={item.label}
                                    onClick={closeMenu}
                                >
                                    <span>{item.label}</span>
                                </a>
                            ),
                        )}
                    </nav>
                </div>

                <div className="header-actions">
                    <a className="apply-button" href="#apply" onClick={closeMenu}>
                        <span>Apply Now</span>
                        <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                        >
                            <path d="M5 12h14" />
                            <path d="m13 6 6 6-6 6" />
                        </svg>
                    </a>

                    <button
                        className="theme-toggle"
                        type="button"
                        aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
                        onClick={() =>
                            setTheme((current) =>
                                current === "dark" ? "light" : "dark",
                            )
                        }
                    >
                        <span className="theme-icon sun-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="4" />
                                <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.42-1.42M17.66 6.34l1.41-1.41" />
                            </svg>
                        </span>
                        <span className="theme-icon moon-icon" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
                            </svg>
                        </span>
                    </button>

                    <button
                        className={`menu-toggle ${menuOpen ? "is-open" : ""}`}
                        type="button"
                        aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={menuOpen}
                        onClick={() => setMenuOpen((open) => !open)}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </div>
        </header>
    );
}
export default Header;