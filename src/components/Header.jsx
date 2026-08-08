import { useState } from "react";
import Logo from "../assets/images/logo.png";
import {
  HiHome,
  HiMagnifyingGlass,
  HiPlus,
  HiStar,
  HiPlayCircle,
  HiTv,
} from "react-icons/hi2";
import { HiDotsVertical } from "react-icons/hi";
import HeaderItem from "./HeaderItem";

const menu = [
  { name: "Home", icon: HiHome },
  { name: "Search", icon: HiMagnifyingGlass },
  { name: "Watch List", icon: HiPlus },
  { name: "Originals", icon: HiStar },
  { name: "Movies", icon: HiPlayCircle },
  { name: "Series", icon: HiTv },
];

const Header = () => {
  const [toggle, setToggle] = useState(false);

  return (
    <div className="sticky top-0 z-20 backdrop-blur-xl bg-slate-950/75 border-b border-white/10 px-5 md:px-8 py-4">
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <img
            src={Logo}
            className="w-20 md:w-28 object-contain cursor-pointer transition-transform duration-300 hover:scale-105"
            alt="Disney Logo"
          />

          <div className="hidden md:flex gap-6 items-center font-semibold text-slate-200">
            {menu.map((item, index) => (
              <HeaderItem key={index} name={item.name} Icon={item.icon} />
            ))}
          </div>

          <div className="flex md:hidden gap-4 items-center text-slate-200">
            {menu.slice(0, 3).map((item, index) => (
              <HeaderItem key={index} name="" Icon={item.icon} />
            ))}
            <div className="relative">
              <button
                type="button"
                onClick={() => setToggle(!toggle)}
                className="rounded-full bg-white/5 p-2 text-slate-200 transition hover:bg-white/10"
              >
                <HiDotsVertical className="text-xl" />
              </button>
              {toggle ? (
                <div className="absolute right-0 top-full mt-2 w-52 rounded-2xl border border-white/10 bg-slate-950/95 p-4 shadow-2xl shadow-black/50">
                  {menu.slice(3).map((item, index) => (
                    <HeaderItem key={index} name={item.name} Icon={item.icon} />
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>

        <img
          src="/src/assets/images/profile.jpg"
          className="w-11 h-11 rounded-full border border-white/20 object-cover shadow-xl shadow-black/50"
          alt="profile"
        />
      </div>
    </div>
  );
};

export default Header;
