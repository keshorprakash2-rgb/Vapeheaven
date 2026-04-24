import { useState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'

const slides = [
  {
    title: "India's Premier Online Vape Store",
    subtitle: "Welcome to VAPE HEAVEN, your trusted source for the best vapes in India. Based in Mumbai, we deliver 100% authentic disposables, e-liquids, and starter kits from top brands right to your doorstep, lightning-fast.",
    cta: "SHOP ALL VAPES NOW",
    bg: "from-purple-900 via-indigo-900 to-gray-900",
    accent: "text-purple-400"
  },
  {
    title: "Top Brands, Best Prices",
    subtitle: "Explore premium brands like Elfbar, IGET, JUUL, and Uwell. Authentic products guaranteed with free fast delivery from Mumbai.",
    cta: "EXPLORE BRANDS",
    bg: "from-blue-900 via-purple-900 to-gray-900",
    accent: "text-blue-400"
  },
  {
    title: "New Arrivals Just Dropped",
    subtitle: "Check out the latest disposable vapes, pod systems, and accessories. Stay ahead with the newest devices and flavors.",
    cta: "SHOP NEW ARRIVALS",
    bg: "from-emerald-900 via-teal-900 to-gray-900",
    accent: "text-emerald-400"
  }
]

export default function HeroBanner() {
  const [currentSlide, setCurrentSlide] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length)
    }, 5000)
    return () => clearInterval(timer)
  }, [])

  const slide = slides[currentSlide]

  return (
    <section className={`bg-gradient-to-r ${slide.bg} text-white relative overflow-hidden transition-all duration-700`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 md:py-24 relative z-10">
        <div className="max-w-2xl">
          <div className="inline-block bg-purple-600/30 text-purple-300 text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4 border border-purple-500/30">
            ✓ 100% Authentic Products
          </div>
          <h1 className={`text-4xl md:text-6xl font-black mb-6 leading-tight ${slide.accent}`}>
            {slide.title}
          </h1>
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            {slide.subtitle}
          </p>
          <div className="flex flex-wrap gap-4">
            <a
              href="#"
              className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 flex items-center gap-2 hover:gap-3 shadow-lg shadow-purple-600/30"
            >
              {slide.cta} <ArrowRight size={18} />
            </a>
            <a
              href="#"
              className="border-2 border-white/30 hover:border-white/60 text-white font-bold px-8 py-4 rounded-full transition-all duration-300"
            >
              Learn More
            </a>
          </div>

          {/* Trust badges */}
          <div className="mt-12 flex flex-wrap gap-6">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="w-8 h-8 bg-green-500/20 rounded-full flex items-center justify-center text-green-400">✓</span>
              Authentic Products
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400">🚚</span>
              Free & Fast Delivery
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <span className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center text-purple-400">⭐</span>
              Trusted by Thousands
            </div>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              currentSlide === index ? 'bg-purple-500 w-8' : 'bg-white/30'
            }`}
          />
        ))}
      </div>
    </section>
  )
}
