export default function ProductGrid({ products, addToCart }) {
  return (
    <div className="max-w-7xl mx-auto px-4 pb-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {products.map((p) => (
          <div key={p.id} className="bg-gray-800 rounded-xl border border-gray-700 overflow-hidden hover:border-yellow-500/50 transition group">
            <div className="relative">
              <img src={p.image} alt={p.name} className="w-full h-36 object-cover" />
              {p.trending && <span className="absolute top-2 left-2 bg-yellow-500 text-gray-900 text-xs font-bold px-2 py-0.5 rounded">TRENDING</span>}
              {p.stock < 10 && <span className="absolute top-2 right-2 bg-red-500/90 text-white text-xs font-bold px-2 py-0.5 rounded">LOW STOCK</span>}
            </div>
            <div className="p-4">
              <p className="text-xs text-yellow-400 font-semibold uppercase">{p.brand}</p>
              <h3 className="text-sm font-semibold text-white mt-1 leading-tight">{p.name}</h3>
              <p className="text-xs text-gray-500 mt-1">{p.pack}</p>
              <div className="flex items-center justify-between mt-3">
                <div>
                  <span className="text-lg font-bold text-white">${p.price.toFixed(2)}</span>
                  <span className="text-xs text-gray-500 ml-1">/case</span>
                </div>
                <button onClick={() => addToCart(p)} className="bg-yellow-500 hover:bg-yellow-400 text-gray-900 text-xs px-3 py-1.5 rounded-lg font-bold transition">+ Add</button>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                  <div className={`h-full rounded-full ${p.stock > 30 ? 'bg-green-500' : p.stock > 10 ? 'bg-yellow-500' : 'bg-red-500'}`} style={{ width: `${Math.min(p.stock, 100)}%` }}></div>
                </div>
                <span className="text-xs text-gray-500">{p.stock} in stock</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && (
        <div className="text-center py-16 text-gray-500">
          <p className="text-4xl mb-3">🔍</p>
          <p>No products found. Try a different search or category.</p>
        </div>
      )}
    </div>
  );
}
