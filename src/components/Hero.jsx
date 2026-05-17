function Hero() {
  return (
    <section className="w-full flex flex-col items-center justify-center text-center px-6 py-24 bg-white">

      {/* Badge */}
      <div className="mb-6 px-4 py-1 bg-purple-50 text-purple-600 text-sm font-medium rounded-full border border-purple-200">
        🚀 No-Code Website Builder
      </div>

      {/* Heading */}
      <h1 className="text-5xl font-bold text-gray-900 leading-tight max-w-3xl mb-6">
        Build Your Website in{' '}
        <span className="text-purple-600">Minutes</span>
      </h1>

      {/* Subtext */}
      <p className="text-lg text-gray-500 max-w-xl mb-10">
        Drag, drop, and publish — no coding needed. Create stunning websites for your business with Netra.
      </p>

      {/* Buttons */}
      <div className="flex items-center gap-4">
        <a href="/signup" className="bg-purple-600 text-white px-8 py-3 rounded-lg text-sm font-medium hover:bg-purple-700">
          Get Started Free
        </a>
        <button className="border border-gray-200 text-gray-700 px-8 py-3 rounded-lg text-sm font-medium hover:border-purple-400 hover:text-purple-600">
          View Templates
        </button>
      </div>

    </section>
  )
}

export default Hero