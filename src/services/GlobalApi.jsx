import axios from "axios";

const movieBaseUrl = "https://api.themoviedb.org/3";
const api_key = import.meta.env.VITE_TMDB_API_KEY;

if (!api_key) {
  throw new Error(
    "Missing VITE_TMDB_API_KEY environment variable. Add it to your .env file.",
  );
}

export const getTrendingVideos = () => {
  return axios.get(`${movieBaseUrl}/trending/all/day`, {
    params: {
      api_key,
    },
  });
};

export const getMovieByGenreId = (id) => {
  return axios.get(`${movieBaseUrl}/discover/movie`, {
    params: {
      language: "en-US",
      api_key,
      with_genres: id,
    },
  });
};

export default { getTrendingVideos, getMovieByGenreId };
