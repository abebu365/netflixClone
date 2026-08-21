// import React, { useEffect, useState } from "react";
// import styles from "./DisplayRow.module.css";
// import SlideShow from "../SlideShow/SlideShow";
// import { movies } from "../../Data/Data";
// import { movieInstance } from "../../Utility/MovieInstance";
// import requests from "../../Utility/requestUrls";

// function DisplayRow() {
//   const [movies, setMovies] = useState({
//     trendingResrending: [],
//     netflixOriginals: [],
//     topRatedMovies: [],
//     actionMovies: [],
//     comedyMovies: [],
//     horrorMovies: [],
//     romanceMovies: [],
//     documentaries: [],
//   });

//   useEffect(() => {
//     fetchMovies();
//   }, []);
//   const fetchMovies = async () => {
//     try {
//       const [
//         trendingResrendingRes,
//         netflixOriginalsRes,
//         topRatedMoviesRes,
//         actionMoviesRes,
//         comedyMoviesRes,
//         horrorMoviesRes,
//         romanceMoviesRes,
//         documentariesres,
//       ] = await Promise.all([
//         movieInstance.get(requests.fetchTrending),
//         movieInstance.get(requests.fetchNetflixOriginals),
//         movieInstance.get(requests.fetchTopRatedMovies),
//         movieInstance.get(requests.fetchActionMovies),
//         movieInstance.get(requests.fetchComedyMovies),
//         movieInstance.get(requests.fetchHorrorMovies),
//         movieInstance.get(requests.fetchRomanceMovies),
//         movieInstance.get(requests.fetchDocumentaries),
//       ]);
//       setMovies({
//         trendingRes: trendingRes.data.results,
//         netflixOriginals: netflixOriginalsRes.data.results,
//         topRatedMovies: topRatedMoviesRes.data.results,
//         actionMovies: actionMoviesRes.data.results,
//         comedyMovies: comedyMoviesRes.data.results,
//         horrorMovies: horrorMoviesRes.data.results,
//         romanceMovies: romanceMoviesRes.data.results,
//         documentaries: documentariesres.data.results,
//       });
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   return (
//     <div className={styles.mainWrapper}>
//       <SlideShow title="Trending" movies={movies.trendingResrending} />
//       <SlideShow title="Popular on Netflix" movies={movies.netflixOriginals} />
//       <SlideShow title="Top Rated" movies={movies.topRatedMovies} />
//       <SlideShow title="Action" movies={movies.actionMovies} />
//     </div>
//   );
// }

// export default DisplayRow;



import React, { useEffect, useState } from "react";
import styles from "./DisplayRow.module.css";
import SlideShow from "../SlideShow/SlideShow";
// 🚀 FIX: Removed the unused '{ movies }' import to eliminate the variable name conflict
import { movieInstance } from "../../Utility/MovieInstance";
import requests from "../../Utility/requestUrls";

function DisplayRow() {
  // 🚀 FIX: Unified the key name to 'trendingMovies' for clean, readable state keys
  const [movies, setMovies] = useState({
    trendingMovies: [],
    netflixOriginals: [],
    topRatedMovies: [],
    actionMovies: [],
    comedyMovies: [],
    horrorMovies: [],
    romanceMovies: [],
    documentaries: [],
  });

  useEffect(() => {
    fetchMovies();
  }, []);

  const fetchMovies = async () => {
    try {
      const [
        trendingRes,
        netflixOriginalsRes,
        topRatedMoviesRes,
        actionMoviesRes,
        comedyMoviesRes,
        horrorMoviesRes,
        romanceMoviesRes,
        documentariesres,
      ] = await Promise.all([
        movieInstance.get(requests.fetchTrending),
        movieInstance.get(requests.fetchNetflixOriginals),
        movieInstance.get(requests.fetchTopRatedMovies),
        movieInstance.get(requests.fetchActionMovies),
        movieInstance.get(requests.fetchComedyMovies),
        movieInstance.get(requests.fetchHorrorMovies),
        movieInstance.get(requests.fetchRomanceMovies),
        movieInstance.get(requests.fetchDocumentaries),
      ]);

      setMovies({
        // 🚀 FIX: Extracted and assigned to the unified 'trendingMovies' key matching your state definition
        trendingMovies: trendingRes.data.results,
        netflixOriginals: netflixOriginalsRes.data.results,
        topRatedMovies: topRatedMoviesRes.data.results,
        actionMovies: actionMoviesRes.data.results,
        comedyMovies: comedyMoviesRes.data.results,
        horrorMovies: horrorMoviesRes.data.results,
        romanceMovies: romanceMoviesRes.data.results,
        documentaries: documentariesres.data.results,
      });
    } catch (error) {
      console.error("Error fetching movies from TMDB:", error);
    }
  };

  return (
    <div className={styles.mainWrapper}>
      {/* 🚀 FIX: Updated property target path to match 'movies.trendingMovies' */}
      <SlideShow title="Netflix trending" movies={movies.trendingMovies} />
      <SlideShow title="Popular on Netflix" movies={movies.netflixOriginals} />
      <SlideShow title="Top Rated" movies={movies.topRatedMovies} />
      <SlideShow title="Action" movies={movies.actionMovies} />
    </div>
  );
}

export default DisplayRow;
