const IMAGES_BASE_URL = "http://image.tmdb.org/t/p/original";
const HrMovieCard = ({ movie }) => {
  return (
    <div className="shrink-0 min-w-55 md:min-w-65 rounded-3xl overflow-hidden border border-white/10 bg-slate-950 shadow-2xl shadow-black/40 transition duration-300 hover:-translate-y-1 hover:shadow-black/60">
      <img
        src={`${IMAGES_BASE_URL}${movie.backdrop_path}`}
        className="h-45 w-full object-cover"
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

export default HrMovieCard;
