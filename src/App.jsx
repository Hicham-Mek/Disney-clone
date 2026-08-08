import "./App.css";
import GenereMoviesList from "./components/GenereMoviesList";
import "./components/Header";
import Header from "./components/Header";
import ProductionHouse from "./components/ProductionHouse";
import Slider from "./components/Slider";

function App() {
  return (
    <main className="min-h-screen bg-[#020205] text-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.08),_transparent_25%),linear-gradient(to_bottom,_rgba(15,23,42,0.9),_rgba(10,10,10,0.98))]" />
        <div className="relative z-10">
          <Header />
          <Slider />
          <ProductionHouse />
          <GenereMoviesList />
        </div>
      </div>
    </main>
  );
}

export default App;
