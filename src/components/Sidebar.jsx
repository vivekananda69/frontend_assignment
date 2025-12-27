const Sidebar = () => {
  return (
    <aside className="hidden lg:block w-[240px] bg-[#f6f3ef] h-full rounded-[32px] p-6">

      <div className="flex items-center gap-3 mb-12">
        <div className="w-8 h-8 bg-black rounded-full text-white flex items-center justify-center text-sm font-semibold">
          C
        </div>
        <span className="text-sm font-semibold">Codename</span>
      </div>

      <nav className="space-y-6">
        <p className="text-[11px] tracking-widest text-gray-400 uppercase">
          Sales list
        </p>

        <p className="text-sm font-medium text-pink-600 cursor-pointer">
          Dashboard
        </p>
        <p className="text-sm text-gray-500 hover:text-black cursor-pointer">
          Goals
        </p>

        <p className="text-[11px] tracking-widest text-gray-400 uppercase mt-8">
          Reports
        </p>

        <p className="text-sm text-gray-500 hover:text-black cursor-pointer">
          Deals
        </p>
        <p className="text-sm text-gray-500 hover:text-black cursor-pointer">
          Analytics
        </p>
      </nav>
    </aside>
  );
};

export default Sidebar;
