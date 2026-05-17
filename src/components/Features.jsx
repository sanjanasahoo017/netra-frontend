function Features() {
  const features = [
    {
      icon: "🖱️",
      title: "Drag & Drop Editor",
      desc: "Elementor-style canvas — koi coding nahi, bas drag aur drop karo"
    },
    {
      icon: "🎨",
      title: "Starter Templates",
      desc: "20+ ready-made templates — portfolio, restaurant, agency aur zyada"
    },
    {
      icon: "🚀",
      title: "1-Click Publish",
      desc: "Apni website turant publish karo apne netra.io subdomain pe"
    },
    {
      icon: "📱",
      title: "Mobile Ready",
      desc: "Har website automatically mobile aur tablet pe sahi dikhti hai"
    },
    {
      icon: "🔍",
      title: "SEO Tools",
      desc: "Meta tags, sitemap, OG tags — Google pe rank karo asaani se"
    },
    {
      icon: "📊",
      title: "Analytics",
      desc: "Visitors, page views, traffic sources — sab ek dashboard mein"
    },
  ]

  return (
    <section className="w-full px-10 py-20 bg-gray-50">

      {/* Heading */}
      <div className="text-center mb-14">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          Sab Kuch Ek Jagah
        </h2>
        <p className="text-gray-500 text-base max-w-lg mx-auto">
          Website banane ke liye jo chahiye — sab Netra mein hai
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-3 gap-6 max-w-5xl mx-auto">
        {features.map((f, i) => (
          <div key={i} className="bg-white rounded-xl p-6 border border-gray-100 hover:border-purple-200 hover:shadow-sm transition-all">
            <div className="text-3xl mb-4">{f.icon}</div>
            <h3 className="text-base font-semibold text-gray-900 mb-2">{f.title}</h3>
            <p className="text-sm text-gray-500 leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>

    </section>
  )
}

export default Features