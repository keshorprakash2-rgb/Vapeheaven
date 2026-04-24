import { useCart } from '../context/CartContext'
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react'
import { useState } from 'react'
import { db } from '../firebase'
import { ref, push, set } from 'firebase/database'

interface CheckoutForm {
  name: string
  phone: string
  email: string
  address: string
  city: string
  pincode: string
  state: string
  payment: 'cod' | 'upi' | 'card'
}

export default function CartDrawer() {
  const { items, cartOpen, setCartOpen, removeItem, updateQty, clearCart, totalItems, totalPrice } = useCart()
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [loading, setLoading] = useState(false)
  const [orderId, setOrderId] = useState('')
  const [form, setForm] = useState<CheckoutForm>({
    name: '', phone: '', email: '', address: '', city: '', pincode: '', state: '', payment: 'cod'
  })

  const handleField = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handlePlaceOrder = async () => {
    if (!form.name || !form.phone || !form.address || !form.city || !form.pincode) {
      alert('Please fill all required fields.')
      return
    }
    setLoading(true)
    try {
      const orderRef = push(ref(db, 'orders'))
      const oid = orderRef.key!
      await set(orderRef, {
        orderId: oid,
        customer: { ...form },
        items: items.map(i => ({ id: i.id, name: i.name, brand: i.brand, price: i.price, quantity: i.quantity, image: i.image })),
        totalItems,
        totalPrice,
        status: 'Placed',
        createdAt: new Date().toISOString(),
        timestamp: Date.now()
      })
      setOrderId(oid)
      clearCart()
      setStep('success')
    } catch (err) {
      console.error(err)
      alert('Failed to place order. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!cartOpen) return null

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
        onClick={() => { setCartOpen(false); setStep('cart') }}
      />

      {/* Drawer */}
      <div className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-50 shadow-2xl flex flex-col animate-slide-in">
        {/* Header */}
        <div className="bg-gray-900 text-white px-5 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ShoppingBag size={20} className="text-purple-400" />
            <span className="font-bold text-lg">
              {step === 'cart' ? `My Cart (${totalItems})` : step === 'checkout' ? 'Checkout' : 'Order Placed!'}
            </span>
          </div>
          <button onClick={() => { setCartOpen(false); setStep('cart') }} className="hover:text-purple-400 transition-colors">
            <X size={22} />
          </button>
        </div>

        {/* Steps indicator */}
        {step !== 'success' && (
          <div className="flex bg-gray-100 px-5 py-3 gap-4 text-sm font-semibold">
            <button
              onClick={() => setStep('cart')}
              className={`flex items-center gap-1.5 pb-1 border-b-2 transition-colors ${step === 'cart' ? 'border-purple-600 text-purple-600' : 'border-transparent text-gray-400'}`}
            >
              <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center font-bold">1</span>
              Cart
            </button>
            <span className="text-gray-300 mt-0.5">›</span>
            <button
              onClick={() => items.length > 0 && setStep('checkout')}
              className={`flex items-center gap-1.5 pb-1 border-b-2 transition-colors ${step === 'checkout' ? 'border-purple-600 text-purple-600' : 'border-transparent text-gray-400'}`}
            >
              <span className="w-5 h-5 rounded-full bg-purple-100 text-purple-600 text-xs flex items-center justify-center font-bold">2</span>
              Checkout
            </button>
          </div>
        )}

        {/* Content */}
        <div className="flex-1 overflow-y-auto">
          {/* ---- CART STEP ---- */}
          {step === 'cart' && (
            <div className="p-5 flex flex-col gap-4">
              {items.length === 0 ? (
                <div className="text-center py-20">
                  <ShoppingBag size={56} className="text-gray-200 mx-auto mb-4" />
                  <p className="text-gray-500 font-medium">Your cart is empty</p>
                  <p className="text-gray-400 text-sm mt-1">Add products to get started</p>
                  <button
                    onClick={() => setCartOpen(false)}
                    className="mt-6 bg-purple-600 hover:bg-purple-700 text-white font-semibold px-6 py-2.5 rounded-full text-sm transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                items.map(item => (
                  <div key={item.id} className="flex gap-3 bg-gray-50 rounded-xl p-3">
                    <img src={item.image} alt={item.name} className="w-20 h-20 object-contain bg-white rounded-lg p-1 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs text-purple-600 font-semibold">{item.brand}</p>
                      <p className="text-sm font-semibold text-gray-800 leading-tight line-clamp-2">{item.name}</p>
                      <p className="text-purple-700 font-bold text-sm mt-1">₹{item.price.toLocaleString()}</p>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center gap-2 bg-white border border-gray-200 rounded-lg px-2 py-1">
                          <button onClick={() => updateQty(item.id, item.quantity - 1)} className="text-gray-500 hover:text-purple-600 transition-colors">
                            <Minus size={14} />
                          </button>
                          <span className="text-sm font-bold w-5 text-center">{item.quantity}</span>
                          <button onClick={() => updateQty(item.id, item.quantity + 1)} className="text-gray-500 hover:text-purple-600 transition-colors">
                            <Plus size={14} />
                          </button>
                        </div>
                        <button onClick={() => removeItem(item.id)} className="text-red-400 hover:text-red-600 transition-colors">
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {/* ---- CHECKOUT STEP ---- */}
          {step === 'checkout' && (
            <div className="p-5 space-y-4">
              <h3 className="font-bold text-gray-800">Delivery Information</h3>
              {[
                { label: 'Full Name *', name: 'name', type: 'text', placeholder: 'John Doe' },
                { label: 'Phone Number *', name: 'phone', type: 'tel', placeholder: '+91 98765 43210' },
                { label: 'Email Address', name: 'email', type: 'email', placeholder: 'you@email.com' },
                { label: 'Full Address *', name: 'address', type: 'text', placeholder: 'Street, Building, Area' },
                { label: 'City *', name: 'city', type: 'text', placeholder: 'Mumbai' },
                { label: 'PIN Code *', name: 'pincode', type: 'text', placeholder: '400001' },
                { label: 'State', name: 'state', type: 'text', placeholder: 'Maharashtra' },
              ].map(field => (
                <div key={field.name}>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{field.label}</label>
                  <input
                    type={field.type}
                    name={field.name}
                    value={(form as any)[field.name]}
                    onChange={handleField}
                    placeholder={field.placeholder}
                    className="w-full mt-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                  />
                </div>
              ))}

              <div>
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Payment Method</label>
                <div className="grid grid-cols-3 gap-2 mt-2">
                  {(['cod', 'upi', 'card'] as const).map(p => (
                    <button
                      key={p}
                      onClick={() => setForm(prev => ({ ...prev, payment: p }))}
                      className={`border-2 rounded-lg py-2.5 text-sm font-semibold transition-all ${form.payment === p ? 'border-purple-600 bg-purple-50 text-purple-700' : 'border-gray-200 text-gray-500 hover:border-purple-300'}`}
                    >
                      {p === 'cod' ? '💵 COD' : p === 'upi' ? '📱 UPI' : '💳 Card'}
                    </button>
                  ))}
                </div>
              </div>

              {/* Order Summary */}
              <div className="bg-gray-50 rounded-xl p-4 space-y-2">
                <h4 className="font-bold text-gray-800 text-sm">Order Summary</h4>
                {items.map(i => (
                  <div key={i.id} className="flex justify-between text-xs text-gray-600">
                    <span className="truncate max-w-[70%]">{i.name} × {i.quantity}</span>
                    <span className="font-semibold">₹{(i.price * i.quantity).toLocaleString()}</span>
                  </div>
                ))}
                <div className="border-t border-gray-200 pt-2 flex justify-between font-bold text-sm">
                  <span>Total</span>
                  <span className="text-purple-700">₹{totalPrice.toLocaleString()}</span>
                </div>
                {totalPrice >= 999 && (
                  <p className="text-green-600 text-xs font-semibold text-center">🎉 Free Delivery Applied!</p>
                )}
              </div>
            </div>
          )}

          {/* ---- SUCCESS STEP ---- */}
          {step === 'success' && (
            <div className="p-8 text-center">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5 animate-bounce">
                <span className="text-4xl">🎉</span>
              </div>
              <h2 className="text-2xl font-black text-gray-900 mb-2">Order Placed!</h2>
              <p className="text-gray-500 mb-4">Thank you for your purchase. We'll dispatch your order within 24 hours.</p>
              <div className="bg-purple-50 border border-purple-200 rounded-xl p-4 mb-6">
                <p className="text-xs text-gray-400 uppercase tracking-wider font-semibold">Order ID</p>
                <p className="text-purple-700 font-mono font-bold text-sm mt-1 break-all">{orderId}</p>
              </div>
              <p className="text-sm text-gray-500 mb-6">
                📩 A confirmation will be sent to your email/phone once we process your order.
              </p>
              <button
                onClick={() => { setCartOpen(false); setStep('cart') }}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-full transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          )}
        </div>

        {/* Footer action */}
        {step === 'cart' && items.length > 0 && (
          <div className="p-5 border-t border-gray-100 bg-white">
            <div className="flex justify-between text-sm font-semibold text-gray-600 mb-3">
              <span>Subtotal ({totalItems} items)</span>
              <span className="text-purple-700 text-base font-black">₹{totalPrice.toLocaleString()}</span>
            </div>
            {totalPrice < 999 && (
              <p className="text-xs text-orange-500 font-medium mb-3 text-center">
                Add ₹{(999 - totalPrice).toLocaleString()} more for free delivery!
              </p>
            )}
            <button
              onClick={() => setStep('checkout')}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
            >
              Proceed to Checkout <ArrowRight size={18} />
            </button>
          </div>
        )}

        {step === 'checkout' && (
          <div className="p-5 border-t border-gray-100 bg-white">
            <button
              onClick={handlePlaceOrder}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30"
            >
              {loading ? (
                <span className="flex items-center gap-2"><span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Placing Order...</span>
              ) : (
                <>Place Order ₹{totalPrice.toLocaleString()} <ArrowRight size={18} /></>
              )}
            </button>
          </div>
        )}
      </div>
    </>
  )
}
