import React from "react";

import pixar from "../assets/images/pixar.png";
import marvel from "../assets/images/marvel.png";
import nationalG from "../assets/images/nationalG.png";
import disney from "../assets/images/disney.png";
import starwar from "../assets/images/starwar.png";

import pixarV from "../assets/Videos/pixar.mp4";
import marvelV from "../assets/Videos/marvel.mp4";
import nationalGV from "../assets/Videos/national-geographic.mp4";
import disneyV from "../assets/Videos/disney.mp4";
import starwarV from "../assets/Videos/star-wars.mp4";

const ProductionHouse = () => {
  const list = [
    {
      id: 1,
      image: pixar,
      video: pixarV,
    },
    {
      id: 2,
      image: marvel,
      video: marvelV,
    },
    {
      id: 3,
      image: disney,
      video: disneyV,
    },
    {
      id: 4,
      image: nationalG,
      video: nationalGV,
    },
    {
      id: 5,
      image: starwar,
      video: starwarV,
    },
  ];

  return (
    <section className="px-5 md:px-16 py-8">
      <div className="mb-6 flex items-baseline justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.4em] text-cyan-200/70">
            Studios
          </p>
          <h2 className="text-2xl md:text-3xl font-semibold text-white">
            Explore production houses
          </h2>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        {list.map((item) => (
          <div
            key={item.id}
            className="group relative overflow-hidden rounded-3xl border border-white/10 bg-slate-900 shadow-2xl shadow-black/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-slate-700/60"
          >
            <img
              src={item.image}
              alt="studio logo"
              className="w-full object-cover"
            />
            <video
              src={item.video}
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/10 to-transparent" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductionHouse;
