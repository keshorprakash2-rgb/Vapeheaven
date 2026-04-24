import { useState } from 'react'
import { ShoppingCart, Search, Menu, X, ChevronDown, Info, Lock } from 'lucide-react'
import { useCart } from '../context/CartContext'

interface HeaderProps {
  onInfoOpen: () => void
  onAdminOpen: () => void
}

export default function Header({ onInfoOpen, onAdminOpen }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { totalItems, setCartOpen } = useCart()

  return (
    <header className="bg-gray-900 text-white sticky top-0 z-40">
      {/* Top bar */}
      <div className="bg-purple-700 text-center py-1.5 text-sm font-medium px-4">
        🚚 Free Shipping on orders above ₹999 | 100% Authentic Products
      </div>

      {/* Main header */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        {/* Mobile menu toggle */}
        <button className="lg:hidden flex-shrink-0" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 flex-shrink-0">
          <div className="text-2xl font-black tracking-tight">
            <span className="text-purple-400">VAPE</span>
            <span className="text-white">HEAVEN</span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium flex-1 justify-center">
          <a href="#" className="hover:text-purple-400 transition-colors">Home</a>
          <div className="relative group">
            <a href="#" className="hover:text-purple-400 transition-colors flex items-center gap-1">
              Shop All <ChevronDown size={14} />
            </a>
            <div className="absolute top-full left-0 bg-gray-800 rounded-lg shadow-xl p-2 min-w-[200px] hidden group-hover:block z-50">
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Disposable Vapes</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Reusable Vapes</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Devices</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Pods</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">E-Liquids</a>
            </div>
          </div>
          <div className="relative group">
            <a href="#" className="hover:text-purple-400 transition-colors flex items-center gap-1">
              Brands <ChevronDown size={14} />
            </a>
            <div className="absolute top-full left-0 bg-gray-800 rounded-lg shadow-xl p-2 min-w-[200px] hidden group-hover:block z-50">
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Elfbar</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">IGET</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">JUUL</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Uwell</a>
              <a href="#" className="block px-4 py-2 rounded hover:bg-gray-700 hover:text-purple-400">Yuoto</a>
            </div>
          </div>
          <a href="#" className="hover:text-purple-400 transition-colors">Best Sellers</a>
          <a href="#" className="hover:text-purple-400 transition-colors">New Arrivals</a>
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-purple-400 transition-colors hidden md:block">
            <Search size={20} />
          </button>

          {/* Info button */}
          <button
            onClick={onInfoOpen}
            title="Information"
            className="hover:text-purple-400 transition-colors hidden md:block"
          >
            <Info size={20} />
          </button>

          {/* Admin button */}
          <button
            onClick={onAdminOpen}
            title="Admin Panel"
            className="hover:text-purple-400 transition-colors hidden md:block"
          >
            <Lock size={18} />
          </button>

          {/* Cart button */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative hover:text-purple-400 transition-colors"
          >
            <ShoppingCart size={22} />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold animate-bounce">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search bar */}
      {searchOpen && (
        <div className="bg-gray-800 px-4 py-3">
          <div className="max-w-2xl mx-auto relative">
            <input
              type="text"
              placeholder="Search for vapes, pods, e-liquids..."
              autoFocus
              className="w-full bg-gray-700 text-white rounded-full px-5 py-3 pr-12 focus:outline-none focus:ring-2 focus:ring-purple-500 placeholder-gray-400"
            />
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          </div>
        </div>
      )}

      {/* Mobile menu */}
      {menuOpen && (
        <div className="lg:hidden bg-gray-800 px-4 py-4 space-y-1">
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Home</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Shop All</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Disposable Vapes</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Reusable Vapes</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Brands</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">Best Sellers</a>
          <a href="#" className="block py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">New Arrivals</a>
          <button onClick={onInfoOpen} className="block w-full text-left py-2.5 px-3 rounded-lg border-b border-gray-700 hover:bg-gray-700 hover:text-purple-400">
            ℹ️ Information
          </button>
          <button onClick={onAdminOpen} className="block w-full text-left py-2.5 px-3 rounded-lg hover:bg-gray-700 hover:text-purple-400">
            🔐 Admin Panel
          </button>
        </div>
      )}
    </header>
  )
}
