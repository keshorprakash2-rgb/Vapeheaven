import { Shield, Truck, Headphones, Award, Zap, RefreshCw } from 'lucide-react'

const features = [
  {
    icon: Shield,
    title: '100% Authentic Products',
    description: 'We are an authorized retailer for all the brands we carry. When you buy from us, you\'re getting the real deal. Guaranteed.',
    color: 'text-green-500',
    bg: 'bg-green-50'
  },
  {
    icon: Truck,
    title: 'Free & Fast Delivery',
    description: 'Our warehousing in Mumbai allows us to dispatch orders quickly, ensuring you get your products faster than anyone else.',
    color: 'text-blue-500',
    bg: 'bg-blue-50'
  },
  {
    icon: Headphones,
    title: 'Expert Customer Support',
    description: 'Have a question? Email us at care@vapeheaven.in. We\'re always here to help you on your vaping journey.',
    color: 'text-purple-500',
    bg: 'bg-purple-50'
  },
  {
    icon: Award,
    title: 'Best Selection in India',
    description: 'From the hottest disposable vapes to the most reliable starter kits and e-liquids, we\'ve curated the best collection.',
    color: 'text-amber-500',
    bg: 'bg-amber-50'
  },
  {
    icon: Zap,
    title: 'Lightning Fast Shipping',
    description: 'Same-day dispatch for orders placed before 2PM. We ship across India with trusted courier partners.',
    color: 'text-orange-500',
    bg: 'bg-orange-50'
  },
  {
    icon: RefreshCw,
    title: 'Easy Returns',
    description: 'Not satisfied? We offer hassle-free returns and exchanges. Your satisfaction is our top priority.',
    color: 'text-pink-500',
    bg: 'bg-pink-50'
  }
]

export default function WhyChooseUs() {
  return (
    <section className="py-16 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-purple-400 font-semibold text-sm uppercase tracking-widest">Why Us</span>
          <h2 className="text-3xl md:text-4xl font-black mt-2 mb-3">
            Why Choose VAPE HEAVEN?
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            We're not just another online seller, we're a team of passionate vapers based right here in Mumbai. 
            We started VAPE HEAVEN because we were tired of the lack of authentic, high-quality vaping products in India.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className="bg-gray-800/50 border border-gray-700/50 rounded-2xl p-6 hover:bg-gray-800 transition-all duration-300 group"
              >
                <div className={`w-14 h-14 ${feature.bg} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon size={24} className={feature.color} />
                </div>
                <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-purple-400">10K+</div>
            <div className="text-sm text-gray-400 mt-1">Happy Customers</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-blue-400">500+</div>
            <div className="text-sm text-gray-400 mt-1">Products</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-emerald-400">28+</div>
            <div className="text-sm text-gray-400 mt-1">States Served</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-black text-amber-400">4.9★</div>
            <div className="text-sm text-gray-400 mt-1">Average Rating</div>
          </div>
        </div>
      </div>
    </section>
  )
}
