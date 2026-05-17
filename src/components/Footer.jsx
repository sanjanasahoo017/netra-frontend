function Footer() {
  return (
    <footer className="w-full bg-gray-900 text-gray-400 px-10 py-12">
      
      <div className="max-w-5xl mx-auto grid grid-cols-4 gap-8 mb-10">
        
        {/* Logo + Tagline */}
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white font-bold"
              style={{background: 'linear-gradient(135deg, #534AB7, #1D9E75)'}}>
              N
            </div>
            <span className="text-white font-semibold text-lg">Netra</span>
          </div>
          <p className="text-sm leading-relaxed">
            No-code website builder for everyone.
          </p>
        </div>

        {/* Product */}
        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Product</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Features</a></li>
            <li><a href="#" className="hover:text-white">Templates</a></li>
            <li><a href="#" className="hover:text-white">Pricing</a></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">About</a></li>
            <li><a href="#" className="hover:text-white">Blog</a></li>
            <li><a href="#" className="hover:text-white">Careers</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="text-white font-medium mb-4 text-sm">Support</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Contact</a></li>
            <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
          </ul>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-5xl mx-auto border-t border-gray-800 pt-6 text-sm text-center">
        © 2026 Netra. All rights reserved.
      </div>

    </footer>
  )
}

export default Footer