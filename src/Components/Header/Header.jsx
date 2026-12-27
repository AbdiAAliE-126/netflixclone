import { Link } from "react-router";
import { Search, Bell, Clapperboard, ChevronDown, SlidersHorizontal } from "lucide-react";
import styles from "./Header.module.css";
import { useEffect, useState } from "react";

const Header = () => {
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navs = [
    "Discover",
    "TV Shows",
    "Movies",
    "Trending",
    "Watchlist",
    "Genres",
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`${styles.header} ${isScrolled ? styles.scrolled : ""}`}>
      <div className={styles.container}>
        {/* Brand wordmark */}
        <a className={styles.logo} href="#top" aria-label="AbduStream home">
          <Clapperboard size={24} className={styles.logoIcon} aria-hidden="true" />
          <span className={styles.logoText}>
            Abdu<span className={styles.logoAccent}>Stream</span>
          </span>
        </a>

        {/* Navigation links */}
        <nav className={styles.nav} aria-label="Primary navigation">
          {navs.map((nav) => (
            <Link key={nav} className={styles.navLink} to="#">
              {nav}
            </Link>
          ))}
        </nav>

        {/* Right side controls */}
        <div className={styles.rightSection}>
          <div className={styles.searchContainer}>
            <button
              type="button"
              onClick={() => setIsSearchOpen(!isSearchOpen)}
              className={styles.searchButton}
              aria-label="Toggle search"
            >
              <Search size={20} />
            </button>

            {isSearchOpen && (
              <input
                type="text"
                placeholder="Search titles..."
                className={styles.searchInput}
              />
            )}
          </div>

          <button
            type="button"
            className={styles.iconButton}
            aria-label="Notifications"
          >
            <Bell size={20} />
            <span className={styles.notificationBadge}></span>
          </button>

          <div className={styles.profileContainer}>
            <button
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={styles.profileButton}
              aria-label="Open menu"
            >
              <div className={styles.profileAvatar}>
                <SlidersHorizontal size={16} />
              </div>
              <ChevronDown size={16} />
            </button>
            {isMenuOpen && (
              <div className={styles.profileMenu}>
                <a className={styles.profileMenuItem} href="#rows">
                  Browse Catalog
                </a>
                <a className={styles.profileMenuItem} href="#footer">
                  About This Demo
                </a>
                <hr className={styles.profileMenuDivider} />
                <a
                  className={styles.profileMenuItem}
                  href="https://www.themoviedb.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  TMDB Data Source
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
