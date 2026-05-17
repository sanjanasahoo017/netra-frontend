function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-10 py-4 bg-white border-b border-gray-100">
      
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white font-bold text-lg"
          style={{background: 'linear-gradient(135deg, #534AB7, #1D9E75)'}}>
          N
        </div>
        <span className="text-xl font-semibold text-gray-900">Netra</span>
      </div>

      <div className="flex items-center gap-8 text-sm font-medium text-gray-500">
        <a href="#" className="hover:text-purple-600">Features</a>
        <a href="#" className="hover:text-purple-600">Templates</a>
        <a href="#" className="hover:text-purple-600">Pricing</a>
      </div>

      <div className="flex items-center gap-3">
        <a href="/login" className="text-sm font-medium text-gray-600 px-4 py-2 hover:text-purple-600">
          Login
        </a>
        <a href="/signup" className="text-sm font-medium bg-purple-600 text-white px-5 py-2 rounded-lg hover:bg-purple-700">
          Get Started Free
        </a>
      </div>

    </nav>
  )
}

export default Navbar