export default function Quote({ cart, total, onClose }) {
  const today = new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
  const quoteNum = 'CWW-Q-' + String(Date.now()).slice(-6);

  const handlePrint = () => window.print();

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-xl shadow-2xl" id="quote-printable">
        <style>{`@media print { body * { visibility: hidden; } #quote-printable, #quote-printable * { visibility: visible; } #quote-printable { position: absolute; left: 0; top: 0; width: 100%; } .no-print { display: none !important; } }`}</style>

        <div className="p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6 border-b-2 border-teal-700 pb-4">
            <div>
              <h1 className="text-2xl font-bold text-teal-800">City Wide Wholesale Foods</h1>
              <p className="text-sm text-gray-600 mt-1">WWW: http://www.citywidewholesale.com</p>
              <p className="text-sm text-gray-600">E-mail: info@citywidewholesale.com</p>
              <p className="text-sm text-gray-600">Phone: 713-862-2530</p>
              <p className="text-sm text-gray-600">801 Service St Houston, TX. 77009</p>
            </div>
            <div className="text-right">
              <h2 className="text-xl font-bold text-teal-800">QUOTE</h2>
              <p className="text-sm text-gray-600 mt-1">#{quoteNum}</p>
              <p className="text-sm text-gray-600">{today}</p>
            </div>
          </div>

          {/* Customer Info */}
          <div className="mb-6 border border-gray-300 rounded">
            <table className="w-full text-sm">
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="px-3 py-2 font-semibold text-gray-700 w-24 bg-gray-50">Company</td>
                  <td className="px-3 py-2 text-gray-900">Hot Stuff Food Truck</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-3 py-2 font-semibold text-gray-700 bg-gray-50">Name</td>
                  <td className="px-3 py-2 text-gray-900">Harry Kean</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="px-3 py-2 font-semibold text-gray-700 bg-gray-50">Address</td>
                  <td className="px-3 py-2 text-gray-900">Houston, TX</td>
                </tr>
                <tr>
                  <td className="px-3 py-2 font-semibold text-gray-700 bg-gray-50">E-mail</td>
                  <td className="px-3 py-2 text-gray-900">harry@hotstuffht.com</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Items Table */}
          <table className="w-full text-sm border border-gray-300 mb-6">
            <thead>
              <tr className="bg-teal-700 text-white">
                <th className="px-3 py-2 text-left font-semibold">#</th>
                <th className="px-3 py-2 text-left font-semibold">Item Code</th>
                <th className="px-3 py-2 text-left font-semibold">Description</th>
                <th className="px-3 py-2 text-left font-semibold">Note</th>
                <th className="px-3 py-2 text-right font-semibold">Qty</th>
                <th className="px-3 py-2 text-right font-semibold">Case Price</th>
                <th className="px-3 py-2 text-right font-semibold">Total</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item, idx) => (
                <tr key={item.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                  <td className="px-3 py-2 text-gray-600 border-b border-gray-200">{idx + 1}</td>
                  <td className="px-3 py-2 text-gray-600 border-b border-gray-200 font-mono text-xs">CWW-{String(item.id).padStart(4, '0')}</td>
                  <td className="px-3 py-2 text-gray-900 border-b border-gray-200 font-medium">{item.name}</td>
                  <td className="px-3 py-2 text-gray-500 border-b border-gray-200">{item.pack}</td>
                  <td className="px-3 py-2 text-gray-900 border-b border-gray-200 text-right">{item.qty}</td>
                  <td className="px-3 py-2 text-gray-900 border-b border-gray-200 text-right">${item.price.toFixed(2)}</td>
                  <td className="px-3 py-2 text-gray-900 border-b border-gray-200 text-right font-semibold">${(item.price * item.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="bg-teal-50 border-t-2 border-teal-700">
                <td colSpan="4" className="px-3 py-3"></td>
                <td className="px-3 py-3 text-right font-bold text-gray-700">Total</td>
                <td className="px-3 py-3"></td>
                <td className="px-3 py-3 text-right font-bold text-teal-800 text-lg">${total.toFixed(2)}</td>
              </tr>
            </tfoot>
          </table>

          {/* Footer */}
          <div className="border-t border-gray-200 pt-4 text-xs text-gray-500">
            <p className="mb-1"><strong>Terms:</strong> Payment due on pickup. Cash, Business Check, Visa, MC, Discover, Debit accepted.</p>
            <p className="mb-1"><strong>Delivery:</strong> Free local delivery on orders of $500 or more.</p>
            <p><strong>Valid:</strong> This quote is valid for 7 days from date of issue.</p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mt-6 no-print">
            <button onClick={handlePrint} className="flex-1 bg-teal-700 hover:bg-teal-800 text-white py-3 rounded-lg font-bold transition">
              Print / Save PDF
            </button>
            <button onClick={onClose} className="px-6 bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 rounded-lg font-bold transition">
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
