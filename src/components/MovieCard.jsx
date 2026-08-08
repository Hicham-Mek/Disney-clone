const MovieCard = ({ movie }) => {
  const IMAGES_BASE_URL = "http://image.tmdb.org/t/p/original";

  return (
    <div className="shrink-0 min-w-38 md:min-w-45 rounded-3xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:shadow-black/60">
      <img
        src={`${IMAGES_BASE_URL}${movie.poster_path}`}
        className="h-55 w-full object-cover"
        alt={movie.title}
      />
      <div className="px-3 py-3">
        <h2 className="text-sm font-semibold text-white line-clamp-2">
          {movie.title}
        </h2>
      </div>
    </div>
  );
};

export default MovieCard;
