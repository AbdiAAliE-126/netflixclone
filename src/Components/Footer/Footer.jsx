import styles from "./Footer.module.css";

const linkColumns = [
  ["Trending Now", "Featured Series", "Top Rated"],
  ["Action", "Comedy", "Horror"],
  ["Romance", "Documentaries", "Browse Catalog"],
  ["About Demo", "TMDB Attribution", "abdusebur.com"],
];

function Footer() {
  return (
    <footer id="footer" className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.brandRow}>
          <span className={styles.brandName}>
            Abdu<span className={styles.brandAccent}>Stream</span>
          </span>
          <span className={styles.demoTag}>Portfolio Demo</span>
        </div>

        {/* Footer link columns */}
        <nav className={styles.links} aria-label="Footer navigation">
          {linkColumns.map((column, index) => (
            <ul key={index} className={styles.linkColumn}>
              {column.map((label) => {
                const isExternalDomain = label === "abdusebur.com";
                const isTmdb = label === "TMDB Attribution";
                const href = isExternalDomain
                  ? "https://abdusebur.com"
                  : isTmdb
                    ? "https://www.themoviedb.org/"
                    : "#rows";

                return (
                  <li key={label}>
                    <a
                      href={href}
                      className={styles.footerLink}
                      {...(isExternalDomain || isTmdb
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                    >
                      {label}
                    </a>
                  </li>
                );
              })}
            </ul>
          ))}
        </nav>

        {/* Disclaimer & Copyright */}
        <p className={styles.copyright}>
          © 2026 AbduStream (abdusebur.com). Personal movie and TV discovery
          demo project built with React &amp; Vite.
        </p>
        <p className={styles.disclaimer}>
          This product uses the{" "}
          <a
            href="https://www.themoviedb.org/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.inlineLink}
          >
            TMDB API
          </a>{" "}
          but is not endorsed or certified by TMDB. No streaming content, login,
          or payment data is collected on this site.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
