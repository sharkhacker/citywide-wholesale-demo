export default function CategoryBar({ categories, active, setActive }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-4">
      <div className="flex gap-2 overflow-x-auto pb-2">
        <button onClick={() => setActive('all')} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${active === 'all' ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
          All ({categories.reduce((s, c) => s + c.count, 0)})
        </button>
        {categories.map((cat) => (
          <button key={cat.id} onClick={() => setActive(cat.id)} className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition ${active === cat.id ? 'bg-yellow-500 text-gray-900' : 'bg-gray-800 text-gray-300 hover:bg-gray-700'}`}>
            {cat.icon} {cat.name}
          </button>
        ))}
      </div>
    </div>
  );
}
