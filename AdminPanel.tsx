import { useState, useEffect } from 'react'
import React from 'react'
import { X, LogIn, LogOut, Eye, Users, Package, TrendingUp, Search, ChevronDown, ChevronUp, RefreshCw, AlertCircle, CheckCircle, Clock, Truck, XCircle } from 'lucide-react'
import { auth, db } from '../firebase'
import { signInWithEmailAndPassword, signOut, onAuthStateChanged, User } from 'firebase/auth'
import { ref, onValue, update } from 'firebase/database'

interface AdminPanelProps {
  open: boolean
  onClose: () => void
}

interface OrderItem {
  id: number
  name: string
  brand: string
  price: number
  quantity: number
  image: string
}

interface Order {
  orderId: string
  customer: {
    name: string
    phone: string
    email: string
    address: string
    city: string
    pincode: string
    state: string
    payment: string
  }
  items: OrderItem[]
  totalItems: number
  totalPrice: number
  status: string
  createdAt: string
  timestamp: number
}

const STATUS_OPTIONS = ['Placed', 'Confirmed', 'Dispatched', 'Out for Delivery', 'Delivered', 'Cancelled']

const statusColors: Record<string, string> = {
  'Placed': 'bg-blue-100 text-blue-700',
  'Confirmed': 'bg-indigo-100 text-indigo-700',
  'Dispatched': 'bg-amber-100 text-amber-700',
  'Out for Delivery': 'bg-orange-100 text-orange-700',
  'Delivered': 'bg-green-100 text-green-700',
  'Cancelled': 'bg-red-100 text-red-700',
}

const statusIcons: Record<string, React.ReactElement> = {
  'Placed': <Clock size={13} />,
  'Confirmed': <CheckCircle size={13} />,
  'Dispatched': <Package size={13} />,
  'Out for Delivery': <Truck size={13} />,
  'Delivered': <CheckCircle size={13} />,
  'Cancelled': <XCircle size={13} />,
}

export default function AdminPanel({ open, onClose }: AdminPanelProps) {
  const [user, setUser] = useState<User | null>(null)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loginError, setLoginError] = useState('')
  const [loginLoading, setLoginLoading] = useState(false)
  const [orders, setOrders] = useState<Order[]>([])
  const [loadingOrders, setLoadingOrders] = useState(false)
  const [search, setSearch] = useState('')
  const [filterStatus, setFilterStatus] = useState('All')
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<'orders' | 'customers' | 'stats'>('orders')
  const [updatingStatus, setUpdatingStatus] = useState<string | null>(null)

  // Auth listener
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, u => setUser(u))
    return () => unsub()
  }, [])

  // Load orders from Firebase when logged in and panel open
  useEffect(() => {
    if (!user || !open) return
    setLoadingOrders(true)
    const ordersRef = ref(db, 'orders')
    const unsub = onValue(ordersRef, snapshot => {
      const data = snapshot.val()
      if (data) {
        const parsed: Order[] = Object.entries(data).map(([key, val]: any) => ({ ...val, orderId: key }))
        parsed.sort((a, b) => b.timestamp - a.timestamp)
        setOrders(parsed)
      } else {
        setOrders([])
      }
      setLoadingOrders(false)
    })
    return () => unsub()
  }, [user, open])

  const handleLogin = async () => {
    setLoginError('')
    setLoginLoading(true)
    try {
      await signInWithEmailAndPassword(auth, email, password)
    } catch (err: any) {
      setLoginError(err.message?.includes('user-not-found') || err.message?.includes('wrong-password') || err.message?.includes('invalid-credential')
        ? 'Invalid email or password.'
        : 'Login failed. Please try again.')
    } finally {
      setLoginLoading(false)
    }
  }

  const handleLogout = async () => {
    await signOut(auth)
    setOrders([])
  }

  const updateOrderStatus = async (orderId: string, status: string) => {
    setUpdatingStatus(orderId)
    try {
      await update(ref(db, `orders/${orderId}`), { status, updatedAt: new Date().toISOString() })
    } catch (e) {
      alert('Failed to update status.')
    } finally {
      setUpdatingStatus(null)
    }
  }

  // Derived data
  const filteredOrders = orders.filter(o => {
    const matchSearch = !search || o.customer.name.toLowerCase().includes(search.toLowerCase())
      || o.customer.phone.includes(search)
      || o.orderId.toLowerCase().includes(search.toLowerCase())
      || o.customer.email.toLowerCase().includes(search.toLowerCase())
    const matchStatus = filterStatus === 'All' || o.status === filterStatus
    return matchSearch && matchStatus
  })

  const totalRevenue = orders.filter(o => o.status !== 'Cancelled').reduce((s, o) => s + o.totalPrice, 0)
  const uniqueCustomers = new Set(orders.map(o => o.customer.phone)).size

  if (!open) return null

  return (
    <>
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50" onClick={onClose} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="bg-white w-full max-w-4xl max-h-[92vh] rounded-2xl shadow-2xl flex flex-col overflow-hidden">

          {/* Header */}
          <div className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center font-black text-sm">A</div>
              <div>
                <p className="font-bold text-base">Admin Panel</p>
                {user && <p className="text-xs text-gray-400">{user.email}</p>}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {user && (
                <button onClick={handleLogout} className="flex items-center gap-1.5 text-sm text-gray-400 hover:text-red-400 transition-colors">
                  <LogOut size={16} /> Sign Out
                </button>
              )}
              <button onClick={onClose} className="hover:text-purple-400 transition-colors"><X size={22} /></button>
            </div>
          </div>

          {/* ---- LOGIN ---- */}
          {!user ? (
            <div className="flex-1 flex items-center justify-center p-8">
              <div className="w-full max-w-sm">
                <div className="text-center mb-8">
                  <div className="w-16 h-16 bg-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <LogIn size={28} className="text-purple-600" />
                  </div>
                  <h2 className="text-2xl font-black text-gray-900">Admin Login</h2>
                  <p className="text-gray-500 text-sm mt-1">Sign in to access the dashboard</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Admin Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleLogin()}
                      placeholder="admin@vapeheaven.in"
                      className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Password</label>
                    <input
                      type="password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      onKeyDown={e => e.key === 'Enter' && handleLogin()}
                      placeholder="••••••••"
                      className="w-full mt-1 px-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                  </div>
                  {loginError && (
                    <div className="flex items-center gap-2 text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2 text-sm">
                      <AlertCircle size={16} /> {loginError}
                    </div>
                  )}
                  <button
                    onClick={handleLogin}
                    disabled={loginLoading}
                    className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-bold py-3 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    {loginLoading ? <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" /> : <LogIn size={18} />}
                    {loginLoading ? 'Signing in...' : 'Sign In'}
                  </button>
                </div>
                <p className="text-center text-xs text-gray-400 mt-6">Access restricted to authorized administrators only.</p>
              </div>
            </div>
          ) : (
            // ---- DASHBOARD ----
            <div className="flex-1 overflow-hidden flex flex-col">
              {/* Stats bar */}
              <div className="grid grid-cols-4 bg-gray-50 border-b border-gray-100 divide-x divide-gray-100">
                {[
                  { label: 'Total Orders', value: orders.length, icon: Package, color: 'text-blue-600' },
                  { label: 'Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'text-green-600' },
                  { label: 'Customers', value: uniqueCustomers, icon: Users, color: 'text-purple-600' },
                  { label: 'Delivered', value: orders.filter(o => o.status === 'Delivered').length, icon: CheckCircle, color: 'text-emerald-600' },
                ].map(stat => {
                  const Icon = stat.icon
                  return (
                    <div key={stat.label} className="px-4 py-3 text-center">
                      <Icon size={18} className={`${stat.color} mx-auto mb-1`} />
                      <p className="font-black text-gray-900 text-lg leading-none">{stat.value}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
                    </div>
                  )
                })}
              </div>

              {/* Tabs */}
              <div className="flex border-b border-gray-100 bg-white flex-shrink-0">
                {(['orders', 'customers', 'stats'] as const).map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-6 py-3 text-sm font-semibold capitalize transition-colors border-b-2 ${activeTab === tab ? 'border-purple-600 text-purple-600' : 'border-transparent text-gray-500 hover:text-gray-800'}`}
                  >
                    {tab === 'orders' ? '📦 Orders' : tab === 'customers' ? '👥 Customers' : '📊 Stats'}
                  </button>
                ))}
              </div>

              {/* Scrollable content */}
              <div className="flex-1 overflow-y-auto">

                {/* ORDERS TAB */}
                {activeTab === 'orders' && (
                  <div className="p-4">
                    {/* Filters */}
                    <div className="flex flex-wrap gap-3 mb-4">
                      <div className="relative flex-1 min-w-[200px]">
                        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <input
                          type="text"
                          placeholder="Search by name, phone, order ID..."
                          value={search}
                          onChange={e => setSearch(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                        />
                      </div>
                      <select
                        value={filterStatus}
                        onChange={e => setFilterStatus(e.target.value)}
                        className="px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                      >
                        <option value="All">All Status</option>
                        {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>

                    {loadingOrders ? (
                      <div className="text-center py-16">
                        <RefreshCw size={32} className="text-purple-500 animate-spin mx-auto mb-3" />
                        <p className="text-gray-500 text-sm">Loading orders...</p>
                      </div>
                    ) : filteredOrders.length === 0 ? (
                      <div className="text-center py-16">
                        <Package size={40} className="text-gray-200 mx-auto mb-3" />
                        <p className="text-gray-500 font-medium">No orders found</p>
                        <p className="text-gray-400 text-sm">Try adjusting your search or filters</p>
                      </div>
                    ) : (
                      <div className="space-y-3">
                        {filteredOrders.map(order => (
                          <div key={order.orderId} className="border border-gray-100 rounded-xl overflow-hidden hover:shadow-md transition-shadow">
                            {/* Order header */}
                            <div
                              className="flex flex-wrap items-center gap-3 px-4 py-3 bg-gray-50 cursor-pointer"
                              onClick={() => setExpandedOrder(expandedOrder === order.orderId ? null : order.orderId)}
                            >
                              <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <p className="font-bold text-gray-800 text-sm truncate">{order.customer.name}</p>
                                  <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                                    {statusIcons[order.status]} {order.status}
                                  </span>
                                </div>
                                <p className="text-xs text-gray-500 font-mono truncate mt-0.5">#{order.orderId.slice(-12)}</p>
                              </div>
                              <div className="text-right flex-shrink-0">
                                <p className="font-black text-purple-700 text-sm">₹{order.totalPrice.toLocaleString()}</p>
                                <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                              </div>
                              {expandedOrder === order.orderId ? <ChevronUp size={16} className="text-gray-400" /> : <ChevronDown size={16} className="text-gray-400" />}
                            </div>

                            {/* Expanded detail */}
                            {expandedOrder === order.orderId && (
                              <div className="p-4 space-y-4 border-t border-gray-100">
                                <div className="grid grid-cols-2 gap-4">
                                  {/* Customer Info */}
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Customer</h4>
                                    <div className="space-y-1 text-sm">
                                      <p className="font-semibold">{order.customer.name}</p>
                                      <p className="text-gray-600">{order.customer.phone}</p>
                                      <p className="text-gray-600">{order.customer.email || '—'}</p>
                                    </div>
                                  </div>
                                  {/* Delivery */}
                                  <div>
                                    <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Delivery</h4>
                                    <div className="text-sm text-gray-600 space-y-0.5">
                                      <p>{order.customer.address}</p>
                                      <p>{order.customer.city}, {order.customer.pincode}</p>
                                      <p>{order.customer.state}</p>
                                      <p className="font-semibold text-gray-800 mt-1">💳 {order.customer.payment?.toUpperCase()}</p>
                                    </div>
                                  </div>
                                </div>

                                {/* Items */}
                                <div>
                                  <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">Items Ordered</h4>
                                  <div className="space-y-2">
                                    {order.items?.map((item, idx) => (
                                      <div key={idx} className="flex items-center gap-3 bg-gray-50 rounded-lg p-2">
                                        <img src={item.image} alt={item.name} className="w-12 h-12 object-contain bg-white rounded-lg p-1" />
                                        <div className="flex-1 min-w-0">
                                          <p className="text-xs font-semibold text-gray-800 truncate">{item.name}</p>
                                          <p className="text-xs text-gray-500">{item.brand}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                          <p className="text-xs font-bold">₹{item.price.toLocaleString()} × {item.quantity}</p>
                                          <p className="text-xs text-purple-700 font-black">₹{(item.price * item.quantity).toLocaleString()}</p>
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                </div>

                                {/* Status update */}
                                <div className="flex items-center gap-3 bg-purple-50 rounded-xl p-3">
                                  <Eye size={16} className="text-purple-600 flex-shrink-0" />
                                  <span className="text-sm font-semibold text-gray-700">Update Status:</span>
                                  <select
                                    value={order.status}
                                    onChange={e => updateOrderStatus(order.orderId, e.target.value)}
                                    disabled={updatingStatus === order.orderId}
                                    className="flex-1 border border-purple-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 bg-white"
                                  >
                                    {STATUS_OPTIONS.map(s => <option key={s} value={s}>{s}</option>)}
                                  </select>
                                  {updatingStatus === order.orderId && (
                                    <span className="w-4 h-4 border-2 border-purple-600 border-t-transparent rounded-full animate-spin" />
                                  )}
                                </div>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}

                {/* CUSTOMERS TAB */}
                {activeTab === 'customers' && (
                  <div className="p-4">
                    <div className="relative mb-4">
                      <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Search customers by name, phone..."
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                        className="w-full pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
                      />
                    </div>

                    {loadingOrders ? (
                      <div className="text-center py-16">
                        <RefreshCw size={32} className="text-purple-500 animate-spin mx-auto mb-3" />
                        <p className="text-gray-500 text-sm">Loading customers...</p>
                      </div>
                    ) : (() => {
                      const customerMap = new Map<string, { customer: Order['customer'], orders: Order[], total: number }>()
                      orders.forEach(o => {
                        const key = o.customer.phone
                        if (!customerMap.has(key)) customerMap.set(key, { customer: o.customer, orders: [], total: 0 })
                        const entry = customerMap.get(key)!
                        entry.orders.push(o)
                        entry.total += o.totalPrice
                      })
                      const customers = Array.from(customerMap.values())
                        .filter(c => !search || c.customer.name.toLowerCase().includes(search.toLowerCase()) || c.customer.phone.includes(search))
                        .sort((a, b) => b.total - a.total)

                      return customers.length === 0 ? (
                        <div className="text-center py-16">
                          <Users size={40} className="text-gray-200 mx-auto mb-3" />
                          <p className="text-gray-500 font-medium">No customers yet</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          {customers.map(({ customer, orders: cOrders, total }) => (
                            <div key={customer.phone} className="border border-gray-100 rounded-xl p-4 hover:shadow-md transition-shadow">
                              <div className="flex items-start justify-between gap-3">
                                <div className="flex items-center gap-3">
                                  <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                                    {customer.name.charAt(0).toUpperCase()}
                                  </div>
                                  <div>
                                    <p className="font-bold text-gray-800">{customer.name}</p>
                                    <p className="text-sm text-gray-500">{customer.phone}</p>
                                    {customer.email && <p className="text-xs text-gray-400">{customer.email}</p>}
                                  </div>
                                </div>
                                <div className="text-right flex-shrink-0">
                                  <p className="font-black text-purple-700">₹{total.toLocaleString()}</p>
                                  <p className="text-xs text-gray-500">{cOrders.length} order{cOrders.length !== 1 ? 's' : ''}</p>
                                </div>
                              </div>
                              <div className="mt-3 text-xs text-gray-500 bg-gray-50 rounded-lg px-3 py-2">
                                📍 {customer.address}, {customer.city}, {customer.state} – {customer.pincode}
                              </div>
                              <div className="mt-2 flex flex-wrap gap-2">
                                {cOrders.map(o => (
                                  <span key={o.orderId} className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[o.status] || 'bg-gray-100 text-gray-600'}`}>
                                    {statusIcons[o.status]} {o.status}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      )
                    })()}
                  </div>
                )}

                {/* STATS TAB */}
                {activeTab === 'stats' && (
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: 'Total Revenue', value: `₹${totalRevenue.toLocaleString()}`, icon: '💰', color: 'from-green-400 to-emerald-600' },
                        { label: 'Total Orders', value: orders.length, icon: '📦', color: 'from-blue-400 to-indigo-600' },
                        { label: 'Unique Customers', value: uniqueCustomers, icon: '👥', color: 'from-purple-400 to-violet-600' },
                        { label: 'Avg Order Value', value: orders.length ? `₹${Math.round(totalRevenue / orders.filter(o => o.status !== 'Cancelled').length || 1).toLocaleString()}` : '₹0', icon: '📈', color: 'from-amber-400 to-orange-600' },
                      ].map(stat => (
                        <div key={stat.label} className={`bg-gradient-to-br ${stat.color} rounded-2xl p-4 text-white`}>
                          <p className="text-2xl mb-1">{stat.icon}</p>
                          <p className="text-2xl font-black">{stat.value}</p>
                          <p className="text-sm text-white/80 mt-1">{stat.label}</p>
                        </div>
                      ))}
                    </div>

                    {/* Status breakdown */}
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3">Order Status Breakdown</h3>
                      <div className="space-y-2">
                        {STATUS_OPTIONS.map(status => {
                          const count = orders.filter(o => o.status === status).length
                          const pct = orders.length ? Math.round((count / orders.length) * 100) : 0
                          return (
                            <div key={status}>
                              <div className="flex justify-between text-xs font-semibold text-gray-600 mb-1">
                                <span className="flex items-center gap-1">{statusIcons[status]} {status}</span>
                                <span>{count} ({pct}%)</span>
                              </div>
                              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                                <div
                                  className="h-full bg-purple-600 rounded-full transition-all duration-500"
                                  style={{ width: `${pct}%` }}
                                />
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </div>

                    {/* Top products */}
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3">Top Ordered Products</h3>
                      {(() => {
                        const productCounts = new Map<string, { name: string; count: number; revenue: number; image: string }>()
                        orders.forEach(o => {
                          o.items?.forEach(item => {
                            const key = item.name
                            const cur = productCounts.get(key) || { name: item.name, count: 0, revenue: 0, image: item.image }
                            productCounts.set(key, { ...cur, count: cur.count + item.quantity, revenue: cur.revenue + item.price * item.quantity })
                          })
                        })
                        const top = Array.from(productCounts.values()).sort((a, b) => b.count - a.count).slice(0, 5)
                        return top.length === 0 ? (
                          <p className="text-sm text-gray-500 text-center py-4">No product data yet</p>
                        ) : (
                          <div className="space-y-2">
                            {top.map((p, i) => (
                              <div key={p.name} className="flex items-center gap-3">
                                <span className="w-6 h-6 bg-purple-100 text-purple-700 rounded-full text-xs font-black flex items-center justify-center flex-shrink-0">{i + 1}</span>
                                <img src={p.image} alt={p.name} className="w-8 h-8 object-contain bg-white rounded p-0.5 flex-shrink-0" />
                                <span className="text-xs text-gray-700 flex-1 truncate">{p.name}</span>
                                <span className="text-xs font-bold text-purple-700 flex-shrink-0">{p.count} sold</span>
                              </div>
                            ))}
                          </div>
                        )
                      })()}
                    </div>

                    {/* Recent orders */}
                    <div className="bg-gray-50 rounded-2xl p-4">
                      <h3 className="font-bold text-gray-800 mb-3">Recent Orders</h3>
                      {orders.slice(0, 5).map(order => (
                        <div key={order.orderId} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{order.customer.name}</p>
                            <p className="text-xs text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-black text-purple-700">₹{order.totalPrice.toLocaleString()}</p>
                            <span className={`inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                              {statusIcons[order.status]} {order.status}
                            </span>
                          </div>
                        </div>
                      ))}
                      {orders.length === 0 && <p className="text-sm text-gray-500 text-center py-4">No orders yet</p>}
                    </div>
                  </div>
                )}

              </div>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
