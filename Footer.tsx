import { Mail, MapPin, Phone, Globe, MessageCircle, Heart, Play } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter */}
      <div className="bg-purple-700">
        <div className="max-w-7xl mx-auto px-4 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-white">Subscribe to Our Newsletter</h3>
            <p className="text-purple-200 text-sm">Get exclusive deals, new arrivals, and vaping tips!</p>
          </div>
          <div className="flex w-full md:w-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 md:w-80 px-5 py-3 rounded-l-full text-gray-900 focus:outline-none"
            />
            <button className="bg-gray-900 hover:bg-gray-800 text-white font-bold px-6 py-3 rounded-r-full transition-colors">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="text-2xl font-black mb-4">
              <span className="text-purple-400">VAPE</span>
              <span className="text-white">HEAVEN</span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              India's premier online vape store. Based in Mumbai, delivering 100% authentic disposables, 
              e-liquids, and starter kits from top brands across India.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-purple-600 rounded-full flex items-center justify-center transition-colors">
                <Globe size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-blue-600 rounded-full flex items-center justify-center transition-colors">
                <MessageCircle size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-sky-500 rounded-full flex items-center justify-center transition-colors">
                <Heart size={18} />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-red-600 rounded-full flex items-center justify-center transition-colors">
                <Play size={18} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Shop All</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Disposable Vapes</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Reusable Vapes</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Best Sellers</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">New Arrivals</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">About Us</a></li>
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Our Brands</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-purple-400 transition-colors">Elfbar</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">IGET</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">JUUL</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Uwell</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Uwell Caliburn</a></li>
              <li><a href="#" className="hover:text-purple-400 transition-colors">Yuoto</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-lg">Contact Us</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <MapPin size={18} className="text-purple-400 flex-shrink-0 mt-0.5" />
                <span>Mumbai, Maharashtra, India</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-purple-400 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-purple-400 flex-shrink-0" />
                <span>care@vapeheaven.in</span>
              </li>
            </ul>

            <div className="mt-6">
              <h5 className="text-white font-semibold text-sm mb-2">Store Hours</h5>
              <p className="text-sm text-gray-400">Mon - Sat: 10:00 AM - 8:00 PM</p>
              <p className="text-sm text-gray-400">Sun: 11:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>

        {/* Payment & Policies */}
        <div className="border-t border-gray-800 mt-10 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex flex-wrap gap-4 items-center">
              <span className="text-sm text-gray-400">We Accept:</span>
              <div className="flex gap-2">
                <span className="bg-gray-800 text-xs px-3 py-1.5 rounded font-semibold">UPI</span>
                <span className="bg-gray-800 text-xs px-3 py-1.5 rounded font-semibold">Visa</span>
                <span className="bg-gray-800 text-xs px-3 py-1.5 rounded font-semibold">MasterCard</span>
                <span className="bg-gray-800 text-xs px-3 py-1.5 rounded font-semibold">COD</span>
              </div>
            </div>
            <div className="flex gap-4 text-sm">
              <a href="#" className="hover:text-purple-400 transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Shipping Policy</a>
              <a href="#" className="hover:text-purple-400 transition-colors">Refund Policy</a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-6 pt-6 text-center">
          <p className="text-sm text-gray-500">
            © 2025 VAPE HEAVEN. All rights reserved. | India's Premier Online Vape Store
          </p>
          <p className="text-xs text-gray-600 mt-2">
            ⚠️ Products on this site are intended for adults only. Please vape responsibly.
          </p>
        </div>
      </div>
    </footer>
  )
}
