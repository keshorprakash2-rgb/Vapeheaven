import { ShoppingCart, Heart } from 'lucide-react'
import { useCart } from '../context/CartContext'

const products = [
  {
    id: 1,
    name: 'JUUL 2 Summer Menthol Pods 18mg - 2 Pack',
    brand: 'JUUL',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-2-300x300.jpg',
    badge: 'Best Seller',
    rating: 4.8
  },
  {
    id: 2,
    name: 'JUUL 2 Polar Menthol Pods 18mg Pack',
    brand: 'JUUL',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-1-300x300.jpg',
    badge: 'Popular',
    rating: 4.7
  },
  {
    id: 3,
    name: 'JUUL2 Ruby Menthol Pods 18mg Pack of 2',
    brand: 'JUUL',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-7-300x300.webp',
    badge: 'Hot',
    rating: 4.9
  },
  {
    id: 4,
    name: 'IGET FLARE B10000 Disposable Vape',
    brand: 'IGET',
    price: 2499,
    originalPrice: 2999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/IGET-FLARE-B10000-10000-PUFFS1-300x300.jpg',
    badge: '10K Puffs',
    rating: 4.6
  },
  {
    id: 5,
    name: 'JUUL2 Crisp Menthol Pods 18mg - 2 Pack',
    brand: 'JUUL',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-5-300x300.webp',
    badge: 'New',
    rating: 4.8
  },
  {
    id: 6,
    name: 'JUUL 2 Autumn Tobacco Pods 18mg',
    brand: 'JUUL',
    price: 1499,
    originalPrice: 1799,
    image: 'https://vapemaster.in/wp-content/uploads/2025/10/juul21-300x300.jpg',
    badge: 'Top Rated',
    rating: 4.7
  },
  {
    id: 7,
    name: 'IGET Astro B18000 Disposable Vape',
    brand: 'IGET',
    price: 3499,
    originalPrice: 3999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/IGET-SOUL1-2-300x300.png',
    badge: '18K Puffs',
    rating: 4.9
  },
  {
    id: 8,
    name: 'Uwell Caliburn G3 Pro Pod Kit',
    brand: 'Uwell',
    price: 2999,
    originalPrice: 3499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Uwell-Caliburn-G3-Pro-Pod-Kit-in-Metallic-Silver-300x300.png',
    badge: 'Premium',
    rating: 4.8
  },
  {
    id: 9,
    name: 'IGET SOUL B40000 Disposable Vape',
    brand: 'IGET',
    price: 4999,
    originalPrice: 5999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/IGET-SOUL1-300x300.png',
    badge: '40K Puffs',
    rating: 4.9
  },
  {
    id: 10,
    name: 'Elfbar RAYA D1 13000 Puffs Disposable',
    brand: 'Elfbar',
    price: 1999,
    originalPrice: 2499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Untitled_design_33-300x300.png',
    badge: 'Popular',
    rating: 4.6
  },
  {
    id: 11,
    name: 'Elfbar Raya D3 25000 Disposable Vape',
    brand: 'Elfbar',
    price: 3499,
    originalPrice: 3999,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/e29a39d07f-1.x83509-300x300.jpg',
    badge: '25K Puffs',
    rating: 4.7
  },
  {
    id: 12,
    name: 'ELFBAR MoonNight 40000 Puffs Disposable',
    brand: 'Elfbar',
    price: 5499,
    originalPrice: 6499,
    image: 'https://vapemaster.in/wp-content/uploads/2025/09/Blue-Razz-Ice_512x512-300x300.jpg',
    badge: '40K Puffs',
    rating: 4.9
  }
]

function ProductCard({ product }: { product: typeof products[0] }) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const { addItem } = useCart()

  return (
    <div className="group bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
      {/* Image container */}
      <div className="relative overflow-hidden bg-gray-50 p-4">
        <div className="aspect-square flex items-center justify-center">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
            loading="lazy"
          />
        </div>

        {/* Badge */}
        <span className="absolute top-3 left-3 bg-purple-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          {product.badge}
        </span>

        {/* Discount badge */}
        <span className="absolute top-3 right-3 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded-full">
          -{discount}%
        </span>

        {/* Quick actions */}
        <div className="absolute bottom-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <button className="bg-white shadow-lg w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
            <Heart size={16} />
          </button>
          <button
            onClick={() => addItem(product)}
            className="bg-white shadow-lg w-10 h-10 rounded-full flex items-center justify-center hover:bg-purple-600 hover:text-white transition-colors">
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <p className="text-xs text-purple-600 font-semibold uppercase tracking-wider mb-1">{product.brand}</p>
        <h3 className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 group-hover:text-purple-600 transition-colors min-h-[2.5rem]">
          {product.name}
        </h3>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-amber-400 text-xs">
            {'★'.repeat(Math.floor(product.rating))}
            {'☆'.repeat(5 - Math.floor(product.rating))}
          </div>
          <span className="text-xs text-gray-400">({product.rating})</span>
        </div>

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="text-lg font-black text-gray-900">₹{product.price.toLocaleString()}</span>
          <span className="text-sm text-gray-400 line-through">₹{product.originalPrice.toLocaleString()}</span>
        </div>

        {/* Add to cart button */}
        <button
          onClick={() => addItem(product)}
          className="w-full mt-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold py-2.5 rounded-lg transition-colors text-sm flex items-center justify-center gap-2"
        >
          <ShoppingCart size={14} /> Add to Cart
        </button>
      </div>
    </div>
  )
}

export default function BestSellers() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-purple-600 font-semibold text-sm uppercase tracking-widest">Top Picks</span>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 mt-2 mb-3">
            Our Best-Sellers
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            The most popular vapes loved by our customers. Authentic products from top brands.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="text-center mt-10">
          <a
            href="#"
            className="inline-flex items-center gap-2 bg-gray-900 hover:bg-purple-600 text-white font-bold px-8 py-4 rounded-full transition-all duration-300 shadow-lg"
          >
            VIEW ALL PRODUCTS →
          </a>
        </div>
      </div>
    </section>
  )
}
