export default function Cart({ cart, updateQty, total, count, onClose, onOrder, onQuote }) {
  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative bg-gray-900 w-full max-w-md shadow-xl flex flex-col h-full border-l border-gray-700">
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">Your Order ({count})</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4">
          {cart.length === 0 ? (
            <p className="text-gray-500 text-center mt-8">Cart is empty</p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="flex items-center gap-3 py-3 border-b border-gray-800">
                <img src={item.image} alt={item.name} className="w-11 h-11 rounded object-cover" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.pack}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-6 h-6 rounded bg-gray-700 text-gray-300 flex items-center justify-center text-sm hover:bg-gray-600">-</button>
                  <span className="text-sm font-semibold w-6 text-center text-white">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-6 h-6 rounded bg-gray-700 text-gray-300 flex items-center justify-center text-sm hover:bg-gray-600">+</button>
                </div>
                <p className="text-sm font-bold text-yellow-400 w-16 text-right">${(item.price * item.qty).toFixed(2)}</p>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="p-4 border-t border-gray-700 bg-gray-950">
            <div className="flex justify-between items-center mb-1">
              <span className="text-gray-400">Subtotal</span>
              <span className="font-bold text-xl text-white">${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center mb-4 text-xs text-gray-500">
              <span>{total >= 500 ? '✅ Free delivery eligible' : `$${(500 - total).toFixed(0)} more for free delivery`}</span>
              <span>Pickup: Tomorrow 6:30 AM</span>
            </div>
            <button onClick={onOrder} className="w-full bg-yellow-500 hover:bg-yellow-400 text-gray-900 py-3 rounded-lg font-bold text-lg transition">Submit Order</button>
            <button onClick={onQuote} className="w-full mt-2 bg-teal-700 hover:bg-teal-600 text-white py-2.5 rounded-lg font-semibold text-sm transition border border-teal-600">📄 Generate Quote (PDF)</button>
            <p className="text-xs text-gray-600 text-center mt-2">Confirmed within 1 hour</p>
          </div>
        )}
      </div>
    </div>
  );
}
