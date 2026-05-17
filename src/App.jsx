import { useState } from 'react';
import { products, categories } from './data/products';
import Header from './components/Header';
import CategoryBar from './components/CategoryBar';
import ProductGrid from './components/ProductGrid';
import Cart from './components/Cart';
import Quote from './components/Quote';
import StatsBar from './components/StatsBar';

function App() {
  const [cart, setCart] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [search, setSearch] = useState('');
  const [showCart, setShowCart] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [ordered, setOrdered] = useState(false);

  const filtered = products.filter((p) => {
    if (activeCategory !== 'all' && p.category !== activeCategory) return false;
    if (search && !p.name.toLowerCase().includes(search.toLowerCase()) && !p.brand.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const ex = prev.find((i) => i.id === product.id);
      if (ex) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, qty) => {
    if (qty <= 0) setCart((p) => p.filter((i) => i.id !== id));
    else setCart((p) => p.map((i) => i.id === id ? { ...i, qty } : i));
  };

  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const count = cart.reduce((s, i) => s + i.qty, 0);

  if (ordered) {
    return (
      <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
        <div className="bg-gray-800 rounded-2xl p-8 max-w-md w-full text-center border border-yellow-500/30">
          <div className="text-6xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-white mb-2">Order Submitted!</h2>
          <p className="text-gray-400 mb-2">Order #CWW-{String(Date.now()).slice(-6)}</p>
          <p className="text-gray-500 mb-6">City Wide team will confirm within 1 hour. Ready for pickup or delivery scheduling.</p>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6">
            <p className="text-yellow-400 font-semibold">Pickup Ready: Tomorrow 6:30 AM</p>
            <p className="text-yellow-600 text-sm">801 Service St, Houston TX</p>
          </div>
          <p className="text-2xl font-bold text-white mb-6">${total.toFixed(2)}</p>
          <button onClick={() => { setOrdered(false); setCart([]); }} className="bg-yellow-500 text-gray-900 px-6 py-3 rounded-lg font-bold hover:bg-yellow-400 transition">New Order</button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Header count={count} total={total} onCartClick={() => setShowCart(true)} search={search} setSearch={setSearch} />
      <StatsBar />
      <CategoryBar categories={categories} active={activeCategory} setActive={setActiveCategory} />
      <ProductGrid products={filtered} addToCart={addToCart} />
      {showCart && <Cart cart={cart} updateQty={updateQty} total={total} count={count} onClose={() => setShowCart(false)} onOrder={() => setOrdered(true)} onQuote={() => { setShowCart(false); setShowQuote(true); }} />}
      {showQuote && <Quote cart={cart} total={total} onClose={() => setShowQuote(false)} />}
      {count > 0 && !showCart && (
        <button onClick={() => setShowCart(true)} className="fixed bottom-4 right-4 bg-yellow-500 text-gray-900 px-5 py-3 rounded-full shadow-lg font-bold flex items-center gap-2 sm:hidden">
          🛒 {count} — ${total.toFixed(2)}
        </button>
      )}
    </div>
  );
}

export default App;
