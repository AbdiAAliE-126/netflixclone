import { useEffect, useState } from "react";
import SlideShow from "../SlideShow/SlideShow";
import styles from "./DisplayRow.module.css";
import MovieInstance from "../../Utility/MovieInstance";
import requests from "../../Utility/requestsUrls";

const DisplayRow = () => {
  const [movies, setMovies] = useState({
    trending: [],
    featuredOriginals: [],
    topRated: [],
    action: [],
    comedy: [],
    horror: [],
    romance: [],
    documentaries: [],
  });

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const [
          trendingRes,
          featuredRes,
          topRatedRes,
          actionRes,
          comedyRes,
          horrorRes,
          romanceRes,
          docRes,
        ] = await Promise.all([
          MovieInstance.get(requests.fetchTrending),
          MovieInstance.get(requests.fetchFeaturedOriginals),
          MovieInstance.get(requests.fetchTopRatedMovies),
          MovieInstance.get(requests.fetchActionMovies),
          MovieInstance.get(requests.fetchComedyMovies),
          MovieInstance.get(requests.fetchHorrorMovies),
          MovieInstance.get(requests.fetchRomanceMovies),
          MovieInstance.get(requests.fetchDocumentaries),
        ]);

        setMovies({
          trending: trendingRes.data.results,
          featuredOriginals: featuredRes.data.results,
          topRated: topRatedRes.data.results,
          action: actionRes.data.results,
          comedy: comedyRes.data.results,
          horror: horrorRes.data.results,
          romance: romanceRes.data.results,
          documentaries: docRes.data.results,
        });
      } catch {
        // Keep the rows empty if the API requests fail.
      }
    };

    fetchMovies();
  }, []);

  return (
    <div id="rows" className={styles.mainWrapper}>
      <SlideShow title="Trending Now" movies={movies.trending} />
      <SlideShow title="Featured Series" movies={movies.featuredOriginals} />
      <SlideShow title="Action" movies={movies.action} />
      <SlideShow title="Top Rated" movies={movies.topRated} />
      <SlideShow title="Comedy" movies={movies.comedy} />
      <SlideShow title="Horror" movies={movies.horror} />
      <SlideShow title="Romance" movies={movies.romance} />
      <SlideShow title="Documentaries" movies={movies.documentaries} />
    </div>
  );
};

export default DisplayRow;
