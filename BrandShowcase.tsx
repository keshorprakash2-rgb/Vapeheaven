const brands = [
  {
    name: 'Elfbar',
    tagline: 'Leading Disposable Brand',
    description: 'Premium disposable vapes with exceptional flavor range',
    color: 'from-purple-500 to-violet-600',
    logo: 'https://vapemaster.in/wp-content/uploads/2025/09/Elfbar-1-300x180.png'
  },
  {
    name: 'IGET',
    tagline: 'High Puff Count Devices',
    description: 'Innovative long-lasting disposable vapes up to 40K puffs',
    color: 'from-blue-500 to-indigo-600',
    logo: 'https://vapemaster.in/wp-content/uploads/2025/09/Iget-300x180.png'
  },
  {
    name: 'JUUL',
    tagline: 'Premium Pod System',
    description: 'America\'s #1 vape brand now available in India',
    color: 'from-gray-600 to-gray-800',
    logo: 'https://vapemaster.in/wp-content/uploads/2025/09/Juul-300x180.png'
  },
  {
    name: 'Uwell',
    tagline: 'Advanced Pod Kits',
    description: 'Caliburn series - The gold standard in pod systems',
    color: 'from-emerald-500 to-teal-600',
    logo: 'https://vapemaster.in/wp-content/uploads/2025/09/Uwell-300x180.png'
  },
  {
    name: 'Uwell Caliburn',
    tagline: 'Caliburn Series',
    description: 'G2, A3, Koko and more premium pod systems',
    color: 'from-amber-500 to-orange-600',
    logo: 'https://vapemaster.in/wp-content/uploads/2025/09/Uwell-Caliburn-300x180.png'
  }
]

export default function BrandShowcase() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-widest">Premium Brands</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-3">
            Shop by Your Favourite Brand
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            We are authorized retailers for all the brands we carry. 100% authentic guaranteed.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {brands.map((brand, index) => (
            <a
              key={index}
              href="#"
              className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 hover:border-purple-200"
            >
              <div className="p-6 text-center">
                <div className="h-16 flex items-center justify-center mb-4">
                  <div className={`bg-gradient-to-r ${brand.color} text-white font-black text-xl px-6 py-3 rounded-xl group-hover:scale-110 transition-transform duration-300`}>
                    {brand.name}
                  </div>
                </div>
                <h3 className="font-bold text-gray-800 text-sm mb-1">{brand.tagline}</h3>
                <p className="text-xs text-gray-500">{brand.description}</p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
