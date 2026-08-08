const HeaderItem = ({ name, Icon }) => {
  return (
    <div className="group flex items-center gap-2 uppercase cursor-pointer text-sm text-slate-300 transition hover:text-white">
      <Icon className="text-base transition group-hover:scale-110" />
      {name ? (
        <h2 className="relative after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-white after:transition-all after:duration-300 group-hover:after:w-full">
          {name}
        </h2>
      ) : null}
    </div>
  );
};

export default HeaderItem;
