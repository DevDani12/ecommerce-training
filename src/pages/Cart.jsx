import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

function Cart() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  const shipping = totalPrice > 0 ? (totalPrice >= 100 ? 0 : 9.99) : 0
  const tax = totalPrice * 0.08
  const grandTotal = totalPrice + shipping + tax

  function handleCheckout() {
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return (
      <main className="px-10 py-10 min-h-[80vh] w-full flex flex-col items-center justify-center text-center">
        <span className="text-7xl mb-6">🎉</span>
        <h1 className="text-4xl font-bold text-gray-800 mb-3">Order Placed!</h1>
        <p className="text-gray-500 mb-8 max-w-md">
          Thank you for your purchase. Your order has been received and will be processed shortly.
        </p>
        <Link
          to="/products"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
        >
          Continue Shopping
        </Link>
      </main>
    )
  }

  if (items.length === 0) {
    return (
      <main className="px-10 py-10 min-h-[80vh] w-full flex flex-col items-center justify-center text-center">
        <span className="text-7xl mb-6">🛒</span>
        <h1 className="text-3xl font-bold text-gray-700 mb-2">Your cart is empty</h1>
        <p className="text-gray-400 mb-8">Looks like you haven't added anything yet.</p>
        <Link
          to="/products"
          className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
        >
          Start Shopping
        </Link>
      </main>
    )
  }

  return (
    <main className="px-10 py-10 w-full">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-4xl font-bold text-gray-800">Your Cart</h1>
          <p className="text-gray-500 mt-1">{totalItems} {totalItems === 1 ? 'item' : 'items'}</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 px-4 py-2 rounded-full transition-colors duration-200"
        >
          Clear Cart
        </button>
      </div>

      <div className="flex flex-col lg:flex-row gap-8">
        {/* Cart items */}
        <div className="flex-1 flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-gray-200 rounded-2xl p-5 flex items-center gap-5 shadow-sm"
            >
              {/* Emoji thumbnail */}
              <div className="w-20 h-20 bg-orange-50 rounded-xl flex items-center justify-center flex-shrink-0">
                <span className="text-3xl">{item.emoji}</span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
                  {item.category}
                </span>
                <h2 className="text-base font-semibold text-gray-800 truncate">{item.name}</h2>
                <p className="text-sm text-gray-500 mt-0.5">${item.price.toFixed(2)} each</p>
              </div>

              {/* Quantity controls */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold flex items-center justify-center transition-colors"
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="w-6 text-center font-semibold text-gray-800">{item.quantity}</span>
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold flex items-center justify-center transition-colors"
                  aria-label="Increase quantity"
                >
                  +
                </button>
              </div>

              {/* Line total */}
              <div className="text-right flex-shrink-0 w-20">
                <p className="font-bold text-gray-900">${(item.price * item.quantity).toFixed(2)}</p>
              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-gray-300 hover:text-red-400 transition-colors flex-shrink-0"
                aria-label={`Remove ${item.name}`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          ))}

          <Link
            to="/products"
            className="text-sm text-orange-500 hover:text-orange-700 font-medium mt-2 inline-flex items-center gap-1"
          >
            ← Continue Shopping
          </Link>
        </div>

        {/* Order summary */}
        <div className="lg:w-80 flex-shrink-0">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-6 sticky top-24">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

            <div className="flex flex-col gap-3 text-sm text-gray-600">
              <div className="flex justify-between">
                <span>Subtotal ({totalItems} items)</span>
                <span className="font-medium text-gray-800">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping</span>
                <span className={`font-medium ${shipping === 0 ? 'text-green-600' : 'text-gray-800'}`}>
                  {shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Tax (8%)</span>
                <span className="font-medium text-gray-800">${tax.toFixed(2)}</span>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-orange-500 bg-orange-50 rounded-lg px-3 py-2">
                  Add ${(100 - totalPrice).toFixed(2)} more for free shipping
                </p>
              )}

              <div className="border-t border-gray-200 pt-3 mt-1 flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span>${grandTotal.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full mt-6 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-full transition-colors duration-200"
            >
              Checkout
            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-xs text-gray-400">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
              Secure checkout
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}

export default Cart
