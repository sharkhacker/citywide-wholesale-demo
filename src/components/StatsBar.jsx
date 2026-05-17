export default function StatsBar() {
  return (
    <div className="bg-gray-950/50 border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 py-2 flex items-center justify-between overflow-x-auto gap-6 text-xs">
        <div className="flex items-center gap-2 whitespace-nowrap">
          <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
          <span className="text-green-400 font-medium">Store Open</span>
          <span className="text-gray-600">• Closes 4:30 PM</span>
        </div>
        <div className="flex items-center gap-6 whitespace-nowrap">
          <div className="text-gray-400"><span className="text-yellow-400 font-bold">6,500+</span> items in stock</div>
          <div className="text-gray-400"><span className="text-yellow-400 font-bold">Free delivery</span> on $500+</div>
          <div className="text-gray-400">Last restock: <span className="text-green-400">2 hrs ago</span></div>
        </div>
        <div className="hidden lg:flex items-center gap-2 whitespace-nowrap">
          <span className="text-gray-500">AI-Powered</span>
          <span className="bg-yellow-500/20 text-yellow-400 px-2 py-0.5 rounded text-xs font-medium">Smart Reorder</span>
        </div>
      </div>
    </div>
  );
}
