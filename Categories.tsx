const categories = [
  {
    name: 'Disposable Vapes',
    description: 'Easy-to-use, no refilling needed',
    icon: '💨',
    color: 'from-purple-600 to-indigo-600',
    count: '150+ Products',
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Disposable-Vapes.png'
  },
  {
    name: 'Reusable Vapes',
    description: 'Refillable pods & kits',
    icon: '🔋',
    color: 'from-blue-600 to-cyan-600',
    count: '80+ Products',
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Reusable-Vape.png'
  },
  {
    name: 'Pods & Cartridges',
    description: 'Replacement pods for all devices',
    icon: '🔌',
    color: 'from-emerald-600 to-teal-600',
    count: '60+ Products',
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/IMG_20210812_122933-min_800x800.webp'
  }
]

export default function Categories() {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-3">
            Explore Our Top Categories
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Find the perfect vape for your lifestyle. We stock only authentic products from top brands.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <a
              key={index}
              href="#"
              className="group relative overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2"
            >
              {/* Gradient background */}
              <div className={`bg-gradient-to-br ${category.color} p-8 h-72 flex flex-col justify-between relative`}>
                {/* Decorative circle */}
                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2 group-hover:scale-150 transition-transform duration-700"></div>

                <div className="relative z-10">
                  <span className="text-4xl mb-3 block">{category.icon}</span>
                  <h3 className="text-2xl font-bold text-white mb-1">{category.name}</h3>
                  <p className="text-white/80 text-sm">{category.description}</p>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="bg-white/20 text-white text-sm font-semibold px-4 py-1.5 rounded-full">
                    {category.count}
                  </span>
                  <span className="text-white/60 group-hover:text-white group-hover:translate-x-2 transition-all duration-300">
                    →
                  </span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
