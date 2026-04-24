import { ShoppingCart, Flame, TrendingUp, Star, Clock } from 'lucide-react'
import { useCart } from '../context/CartContext'

const saleProducts = [
  {
    id: 1,
    name: 'JUUL2 Ruby Menthol Pods Pack of 2',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-7-300x300.webp',
    tab: 'Best Sellers'
  },
  {
    id: 2,
    name: 'JUUL 2 Summer Menthol Pods 18mg',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-2-300x300.jpg',
    tab: 'Best Sellers'
  },
  {
    id: 3,
    name: 'Elfbar Raya D3 25000 Disposable',
    price: 3499,
    originalPrice: 3999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/e29a39d07f-1.x83509-300x300.jpg',
    tab: 'New Arrivals'
  },
  {
    id: 4,
    name: 'Uwell Caliburn G3 Pro Pod Kit',
    price: 2999,
    originalPrice: 3499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Uwell-Caliburn-G3-Pro-Pod-Kit-in-Metallic-Silver-300x300.png',
    tab: 'New Arrivals'
  },
  {
    id: 5,
    name: 'JUUL 2 Polar Menthol Pods 18mg',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-1-300x300.jpg',
    tab: 'Popular'
  },
  {
    id: 6,
    name: 'IGET Astro B18000 Disposable Vape',
    price: 3499,
    originalPrice: 3999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/IGET-SOUL1-2-300x300.png',
    tab: 'Popular'
  },
  {
    id: 7,
    name: 'IGET SOUL B40000 Disposable',
    price: 4999,
    originalPrice: 5999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/IGET-SOUL1-300x300.png',
    tab: 'Best Sellers'
  },
  {
    id: 8,
    name: 'ELFBAR MoonNight 40000 Puffs',
    price: 5499,
    originalPrice: 6499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Blue-Razz-Ice_512x512-300x300.jpg',
    tab: 'New Arrivals'
  },
  {
    id: 9,
    name: 'JUUL 2 Blackcurrant Tobacco Pods 18MG',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-1-300x300.webp',
    tab: 'Popular'
  },
  {
    id: 10,
    name: 'JUUL2 Crisp Menthol Pods 18mg',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-5-300x300.webp',
    tab: 'Best Sellers'
  },
  {
    id: 11,
    name: 'IGET FLARE B10000 Disposable Vape',
    price: 2499,
    originalPrice: 2999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/IGET-FLARE-B10000-10000-PUFFS1-300x300.png',
    tab: 'New Arrivals'
  },
  {
    id: 12,
    name: 'JUUL Device Kit India',
    price: 1999,
    originalPrice: 2499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/IGET-FLARE-B10000-10000-PUFFS1-300x300.jpg',
    tab: 'Popular'
  }
]

const tabs = [
  { name: 'Best Sellers', icon: Flame },
  { name: 'New Arrivals', icon: TrendingUp },
  { name: 'Popular', icon: Star }
]

import { useState } from 'react'

export default function SaleProducts() {
  const [activeTab, setActiveTab] = useState('Best Sellers')
  const { addItem } = useCart()

  const filteredProducts = saleProducts.filter(p => p.tab === activeTab)

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-widest">🔥 Hot Deals</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-6">
            Featured Products
          </h2>

          {/* Tabs */}
          <div className="flex justify-center gap-2 flex-wrap">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.name}
                  onClick={() => setActiveTab(tab.name)}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                    activeTab === tab.name
                      ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  <Icon size={16} />
                  {tab.name}
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filteredProducts.map((product) => {
            const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            return (
              <div
                key={product.id}
                className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                <div className="relative overflow-hidden bg-gray-50 p-4">
                  <div className="aspect-square flex items-center justify-center">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                  <span className="absolute top-3 left-3 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock size={12} /> Sale
                  </span>
                  <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                    -{discount}%
                  </span>
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors min-h-[2.5rem]">
                    {product.name}
                  </h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-lg font-black text-gray-900">₹{product.price.toLocaleString()}</span>
                    <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
                  </div>
                  <button
                    onClick={() => addItem({ id: product.id, name: product.name, brand: '', price: product.price, originalPrice: product.originalPrice, image: product.image })}
                    className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
                  >
                    <ShoppingCart size={14} /> Add to Cart
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
