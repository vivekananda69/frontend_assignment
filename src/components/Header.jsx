const Header = () => {
  return (
    <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-10">

      <input
        placeholder="Try searching 'insights'"
        className="w-full md:w-[420px] px-5 py-3 rounded-full bg-[#f1efec] text-sm text-gray-700 outline-none placeholder-gray-400"
      />

      <div className="flex items-center gap-5">
        <span className="text-sm text-gray-400">
          Sep 1 – Nov 30, 2023
        </span>
        <div className="w-8 h-8 rounded-full bg-pink-500" />
      </div>
    </div>
  );
};

export default Header;
