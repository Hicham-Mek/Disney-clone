import { useEffect, useState, useRef } from "react";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";
import MovieCard from "./MovieCard";
import HrMovieCard from "./HrMovieCard";

import GlobalApi from "../services/GlobalApi";

const MovieList = ({ genreId, index_ }) => {
  const elementRef = useRef();
  const [moviesList, setMoviesList] = useState([]);

  const sliderRight = (element) => {
    if (!element) return;
    element.scrollLeft += window.innerWidth - 120;
  };

  const sliderLeft = (element) => {
    if (!element) return;
    element.scrollLeft -= window.innerWidth - 120;
  };

  useEffect(() => {
    getMovieByGenreId();
  }, [genreId]);

  const getMovieByGenreId = () => {
    GlobalApi.getMovieByGenreId(genreId)
      .then(function (response) {
        setMoviesList(response.data.results);
      })
      .catch(function (error) {
        console.error(error);
      });
  };

  return (
    <div className="relative">
      <HiChevronLeft
        onClick={() => sliderLeft(elementRef.current)}
        className="hidden lg:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-slate-950/80 text-white shadow-xl shadow-black/40 cursor-pointer transition hover:bg-slate-900 z-40"
      />

      <div
        className="flex overflow-x-auto gap-4 md:gap-6 scrollbar-hide scroll-smooth py-4 pl-5 pr-10"
        ref={elementRef}
      >
        {moviesList.length > 0 ? (
          moviesList.map((item, index) =>
            index_ % 3 === 0 ? (
              <HrMovieCard movie={item} key={index} />
            ) : (
              <MovieCard movie={item} key={index} />
            ),
          )
        ) : (
          <div className="flex min-h-[180px] w-full items-center justify-center rounded-3xl border border-white/10 bg-slate-950/80 text-slate-300">
            Loading movies...
          </div>
        )}
      </div>

      <HiChevronRight
        onClick={() => sliderRight(elementRef.current)}
        className="hidden lg:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 h-12 w-12 rounded-full bg-slate-950/80 text-white shadow-xl shadow-black/40 cursor-pointer transition hover:bg-slate-900 z-40"
      />
    </div>
  );
};

export default MovieList;
