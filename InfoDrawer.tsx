import { X, Truck, Shield, RefreshCw, Phone, Mail, MapPin, Clock, ChevronRight, Star, Package, CreditCard, HelpCircle, ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface InfoDrawerProps {
  open: boolean
  onClose: () => void
}

const faqs = [
  { q: 'Are your products authentic?', a: 'Yes! We are an authorized retailer for all brands we carry – Elfbar, IGET, JUUL, Uwell, and more. Every product comes with original packaging and is 100% genuine.' },
  { q: 'How long does delivery take?', a: 'Orders are dispatched within 24 hours from our Mumbai warehouse. Delivery typically takes 2–5 business days depending on your location across India.' },
  { q: 'Is there a minimum order for free shipping?', a: 'Yes! Orders above ₹999 qualify for free shipping across India. Orders below ₹999 incur a flat ₹99 delivery charge.' },
  { q: 'Can I return a product?', a: 'We accept returns within 7 days for defective or incorrect products. The product must be unused and in original packaging. Contact care@vapeheaven.in to initiate a return.' },
  { q: 'What payment methods do you accept?', a: 'We accept UPI (GPay, PhonePe, Paytm), Debit/Credit Cards, Net Banking, and Cash on Delivery (COD) for eligible PIN codes.' },
  { q: 'Are vapes legal in India?', a: 'The sale and use of e-cigarettes is regulated in India. Please check your local state laws before ordering. You must be 18+ to purchase from our store.' },
  { q: 'How do I track my order?', a: 'Once your order is dispatched, you will receive an SMS/email with a tracking number. You can also contact our support team with your Order ID for status updates.' },
]

const policies = [
  { icon: Truck, title: 'Shipping Policy', color: 'text-blue-500', bg: 'bg-blue-50', points: ['Free delivery on orders above ₹999', 'Dispatch within 24 hours from Mumbai', '2–5 business days delivery pan-India', 'Same-day dispatch for orders before 2PM', 'Tracking provided via SMS and email'] },
  { icon: RefreshCw, title: 'Return & Refund Policy', color: 'text-emerald-500', bg: 'bg-emerald-50', points: ['7-day return window for defective items', 'Items must be unused in original packaging', 'Refunds processed within 5–7 business days', 'No returns on opened/used consumables', 'Free return pickup for defective products'] },
  { icon: Shield, title: 'Authenticity Guarantee', color: 'text-purple-500', bg: 'bg-purple-50', points: ['100% genuine products from authorized sources', 'Each product carries official serial number', 'We work directly with brand distributors', 'QR code verification available on request', 'Report fakes – we take strict action'] },
  { icon: CreditCard, title: 'Payment & Security', color: 'text-amber-500', bg: 'bg-amber-50', points: ['SSL encrypted payment gateway', 'No card data stored on our servers', 'UPI, Cards, Net Banking, COD accepted', 'EMI options available on select cards', 'Instant payment confirmation via email'] },
]

export default function InfoDrawer({ open, onClose }: InfoDrawerProps) {
  const [activeTab, setActiveTab] = useState<'policies' | 'faq' | 'contact' | 'about'>('about')
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed left-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in-left">
        {/* Header */}
        <div className="bg-gray-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <HelpCircle size={20} className="text-purple-400" />
            <span className="font-bold text-lg">Information</span>
          </div>
          <button onClick={onClose} className="hover:text-purple-400 transition-colors"><X size={22} /></button>
        </div>

        {/* Tabs */}
        <div className="flex bg-gray-100 text-xs font-semibold overflow-x-auto">
          {(['about', 'policies', 'faq', 'contact'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 px-2 capitalize whitespace-nowrap transition-colors border-b-2 ${activeTab === tab ? 'border-purple-600 text-purple-600 bg-white' : 'border-transparent text-gray-500 hover:text-gray-700'}`}
            >
              {tab === 'about' ? '🏪 About' : tab === 'policies' ? '📋 Policies' : tab === 'faq' ? '❓ FAQ' : '📞 Contact'}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-5">

          {/* ABOUT */}
          {activeTab === 'about' && (
            <div className="space-y-5">
              <div className="text-center py-4">
                <div className="text-3xl font-black mb-1">
                  <span className="text-purple-600">VAPE</span><span className="text-gray-900">HEAVEN</span>
                </div>
                <p className="text-sm text-gray-500">India's Premier Online Vape Store</p>
                <div className="flex justify-center gap-1 mt-2 text-amber-400 text-lg">★★★★★</div>
              </div>

              <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-2xl p-5 text-white">
                <h3 className="font-bold text-lg mb-2">Our Story</h3>
                <p className="text-sm text-purple-100 leading-relaxed">
                  We started Vape Heaven because we were tired of the lack of authentic, high-quality vaping products in India. 
                  Based in Mumbai, we're a team of passionate vapers who believe every vaper deserves access to genuine products at fair prices.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Happy Customers', value: '10,000+', emoji: '😊' },
                  { label: 'Products', value: '500+', emoji: '📦' },
                  { label: 'States Served', value: '28+', emoji: '🗺️' },
                  { label: 'Avg Rating', value: '4.9 ★', emoji: '⭐' },
                ].map(stat => (
                  <div key={stat.label} className="bg-gray-50 rounded-xl p-4 text-center">
                    <div className="text-2xl mb-1">{stat.emoji}</div>
                    <div className="font-black text-purple-700 text-xl">{stat.value}</div>
                    <div className="text-xs text-gray-500 mt-0.5">{stat.label}</div>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h3 className="font-bold text-gray-800">Our Promise</h3>
                {[
                  { icon: Shield, title: '100% Authentic', desc: 'Authorized retailer for all brands', color: 'text-green-500' },
                  { icon: Truck, title: 'Lightning Fast Delivery', desc: 'Dispatch within 24 hours from Mumbai', color: 'text-blue-500' },
                  { icon: Star, title: 'Best Selection', desc: 'Curated collection from top global brands', color: 'text-amber-500' },
                  { icon: Package, title: 'Secure Packaging', desc: 'Discreet and tamper-proof packaging', color: 'text-purple-500' },
                ].map(item => {
                  const Icon = item.icon
                  return (
                    <div key={item.title} className="flex items-center gap-3 bg-gray-50 rounded-xl p-3">
                      <Icon size={20} className={item.color} />
                      <div>
                        <p className="text-sm font-semibold text-gray-800">{item.title}</p>
                        <p className="text-xs text-gray-500">{item.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
                <p className="text-xs text-amber-700 font-semibold">⚠️ Age Restriction</p>
                <p className="text-xs text-amber-600 mt-1">Our products are strictly for adults aged 18 and above. We do not sell to minors. Please vape responsibly.</p>
              </div>
            </div>
          )}

          {/* POLICIES */}
          {activeTab === 'policies' && (
            <div className="space-y-4">
              {policies.map(policy => {
                const Icon = policy.icon
                return (
                  <div key={policy.title} className="border border-gray-100 rounded-2xl overflow-hidden">
                    <div className={`${policy.bg} px-4 py-3 flex items-center gap-3`}>
                      <Icon size={20} className={policy.color} />
                      <h3 className="font-bold text-gray-800 text-sm">{policy.title}</h3>
                    </div>
                    <ul className="p-4 space-y-2">
                      {policy.points.map(pt => (
                        <li key={pt} className="flex items-start gap-2 text-sm text-gray-600">
                          <ChevronRight size={14} className="text-purple-500 mt-0.5 flex-shrink-0" />
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </div>
                )
              })}
            </div>
          )}

          {/* FAQ */}
          {activeTab === 'faq' && (
            <div className="space-y-3">
              <p className="text-sm text-gray-500 mb-4">Frequently asked questions about Vape Heaven.</p>
              {faqs.map((faq, i) => (
                <div key={i} className="border border-gray-100 rounded-xl overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full text-left px-4 py-3.5 flex items-start justify-between gap-3 hover:bg-gray-50 transition-colors"
                  >
                    <span className="text-sm font-semibold text-gray-800">{faq.q}</span>
                    <ChevronDown size={16} className={`text-gray-400 flex-shrink-0 mt-0.5 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  {openFaq === i && (
                    <div className="px-4 pb-4 text-sm text-gray-600 leading-relaxed bg-purple-50/40 border-t border-gray-100">
                      <p className="pt-3">{faq.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* CONTACT */}
          {activeTab === 'contact' && (
            <div className="space-y-5">
              <div className="space-y-3">
                {[
                  { icon: Mail, label: 'Email Support', value: 'care@vapeheaven.in', sub: 'Reply within 24 hours', color: 'text-purple-500', bg: 'bg-purple-50' },
                  { icon: Phone, label: 'Phone / WhatsApp', value: '+91 98765 43210', sub: 'Mon–Sat 10AM–8PM', color: 'text-green-500', bg: 'bg-green-50' },
                  { icon: MapPin, label: 'Location', value: 'Mumbai, Maharashtra', sub: 'India (Warehouse & HQ)', color: 'text-red-500', bg: 'bg-red-50' },
                  { icon: Clock, label: 'Business Hours', value: 'Mon–Sat: 10AM–8PM', sub: 'Sun: 11AM–6PM', color: 'text-blue-500', bg: 'bg-blue-50' },
                ].map(item => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className={`${item.bg} rounded-xl p-4 flex items-center gap-4`}>
                      <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0">
                        <Icon size={18} className={item.color} />
                      </div>
                      <div>
                        <p className="text-xs text-gray-500 font-semibold">{item.label}</p>
                        <p className="text-sm font-bold text-gray-800">{item.value}</p>
                        <p className="text-xs text-gray-500">{item.sub}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Contact form */}
              <div className="bg-gray-50 rounded-2xl p-5">
                <h3 className="font-bold text-gray-800 mb-4">Send Us a Message</h3>
                <div className="space-y-3">
                  <input type="text" placeholder="Your Name" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" />
                  <input type="email" placeholder="Email Address" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white" />
                  <textarea placeholder="Your message..." rows={4} className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white resize-none" />
                  <button className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-2.5 rounded-lg text-sm transition-colors">
                    Send Message
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
