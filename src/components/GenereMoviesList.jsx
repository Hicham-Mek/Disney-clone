import GenereList from "../constant/Genrelist";
import MovieList from "./MovieList";

const GenereMoviesList = () => {
  return (
    <div className="space-y-10 px-5 md:px-16 py-8">
      {GenereList.map((item, index) => (
        <section key={item.id} className="space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-xl md:text-2xl font-semibold text-white">
              {item.name}
            </h2>
            <span className="text-sm uppercase tracking-[0.25em] text-cyan-200/75">
              More
            </span>
          </div>
          <MovieList genreId={item.id} index_={index} />
        </section>
      ))}
    </div>
  );
};

export default GenereMoviesList;
