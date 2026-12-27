import { Play, Info, Sparkles } from "lucide-react";
import styles from "./Banner.module.css";
import { useEffect, useState } from "react";
import movieInstance from "../../Utility/MovieInstance";
import requests from "../../Utility/requestsUrls.js";

const BANNER_BASE = "https://image.tmdb.org/t/p/original/";

function Banner() {
  const [bannerImage, setBannerImage] = useState(null);

  useEffect(() => {
    async function fetchBannerImage() {
      try {
        const request = await movieInstance.get(requests.fetchFeaturedOriginals);
        const results = request.data?.results || [];
        if (results.length > 0) {
          setBannerImage(results[Math.floor(Math.random() * results.length)]);
        }
      } catch {
        // Keep the CSS fallback banner image if the API request fails.
      }
    }
    fetchBannerImage();
  }, []);

  function truncate(str, n) {
    return str?.length > n ? str.substr(0, n - 1) + "..." : str;
  }

  return (
    <div
      className={styles.banner}
      style={
        bannerImage?.backdrop_path
          ? {
              backgroundSize: "cover",
              backgroundImage: `url("${BANNER_BASE}${bannerImage.backdrop_path}")`,
            }
          : undefined
      }
    >
      <div className={styles.contents}>
        <div className={styles.brandBadge}>
          <Sparkles size={14} aria-hidden="true" />
          <span>AbduStream Featured</span>
        </div>

        <h1 className={styles.title}>
          {bannerImage?.original_name || bannerImage?.title || "Discover Movies & Series"}
        </h1>
        <p className={styles.description}>
          {truncate(
            bannerImage?.overview ||
              "Browse trending movies, top-rated picks, and series powered by TMDB.",
            150,
          )}
        </p>

        <div className={styles.buttonContainer}>
          <button className={styles.button} type="button">
            <Play size={18} />
            Watch Trailer
          </button>
          <button className={styles.buttonSecondary} type="button">
            <Info size={18} />
            More Info
          </button>
        </div>
      </div>
      <div className={styles.fadeBottom}></div>
    </div>
  );
}

export default Banner;
