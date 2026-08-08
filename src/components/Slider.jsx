import GlobalApi from "../services/GlobalApi";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi2";

import { useEffect, useRef, useState } from "react";
const IMAGES_BASE_URL = "http://image.tmdb.org/t/p/original";

const Slider = () => {
  const [moviesList, setMoviesList] = useState([]);
  const elementRef = useRef();

  const sliderRight = (element) => {
    element.scrollLeft += window.innerWidth - 130;
  };

  const sliderLeft = (element) => {
    element.scrollLeft -= window.innerWidth - 130;
  };

  useEffect(() => {
    getTrendingMovies();
  }, []);

  const getTrendingMovies = () => {
    GlobalApi.getTrendingVideos()
      .then(function (response) {
        setMoviesList(response.data.results);
      })
      .catch(function (error) {
        console.error(error);
      });
  };

  return (
    <section className="relative py-6 md:py-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-72 bg-gradient-to-b from-slate-900/90 to-transparent pointer-events-none" />
      <div className="relative z-10 px-5 md:px-10 lg:px-16">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-200/80">
              Trending now
            </p>
            <h1 className="mt-2 text-3xl md:text-4xl font-semibold text-white">
              Featured movies
            </h1>
          </div>
        </div>

        <div className="relative">
          <HiChevronLeft
            onClick={() => sliderLeft(elementRef.current)}
            className="hidden lg:flex items-center justify-center absolute left-0 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-slate-900/70 text-white shadow-xl shadow-black/50 cursor-pointer transition hover:bg-slate-800 z-20"
          />

          <div
            className="flex gap-6 overflow-x-auto scrollbar-hide scroll-smooth pb-4"
            ref={elementRef}
          >
            {moviesList.map((item, index) => {
              const title =
                item?.title || item?.name || item?.original_name || "Untitled";
              return (
                <div
                  key={index}
                  className="relative min-w-[90vw] md:min-w-[70vw] lg:min-w-[52vw] xl:min-w-[45vw] shrink-0 rounded-3xl overflow-hidden shadow-2xl shadow-black/40 bg-slate-950"
                >
                  <img
                    src={`${IMAGES_BASE_URL}${item.backdrop_path}`}
                    alt={`${title} poster`}
                    className="h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="inline-flex items-center rounded-full bg-cyan-500/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-cyan-200 mb-3">
                      Trending
                    </span>
                    <h2 className="text-2xl md:text-4xl font-bold tracking-tight drop-shadow-lg">
                      {title}
                    </h2>
                    <p className="mt-2 max-w-2xl text-sm text-slate-200 leading-6 line-clamp-3">
                      {item?.overview ||
                        "Explore the best new titles from TMDB."}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <HiChevronRight
            onClick={() => sliderRight(elementRef.current)}
            className="hidden lg:flex items-center justify-center absolute right-0 top-1/2 -translate-y-1/2 h-14 w-14 rounded-full bg-slate-900/70 text-white shadow-xl shadow-black/50 cursor-pointer transition hover:bg-slate-800 z-20"
          />
        </div>
      </div>
    </section>
  );
};

export default Slider;
