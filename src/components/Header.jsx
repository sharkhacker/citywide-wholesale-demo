export default function Header({ count, total, onCartClick, search, setSearch }) {
  return (
    <header className="bg-gray-950 border-b border-gray-800 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-yellow-500 rounded-lg flex items-center justify-center font-black text-gray-900 text-sm">CWW</div>
          <div>
            <h1 className="text-lg font-bold text-white leading-tight">City Wide Wholesale</h1>
            <p className="text-xs text-gray-500">Smart Ordering Portal • Houston, TX</p>
          </div>
        </div>
        <div className="flex-1 max-w-md hidden sm:block">
          <input type="text" placeholder="Search 6,500+ products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 outline-none text-sm" />
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-xs text-gray-500">Welcome back,</p>
            <p className="text-sm font-semibold text-yellow-400">Hot Stuff Food Truck</p>
          </div>
          <button onClick={onCartClick} className="relative bg-yellow-500 hover:bg-yellow-400 text-gray-900 px-4 py-2 rounded-lg font-bold text-sm transition">
            🛒 Cart
            {count > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">{count}</span>}
          </button>
        </div>
      </div>
      <div className="sm:hidden px-4 pb-3">
        <input type="text" placeholder="Search products..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:ring-2 focus:ring-yellow-500 outline-none text-sm" />
      </div>
    </header>
  );
}
