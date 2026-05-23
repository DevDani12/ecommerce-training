import { useState } from 'react'
import { useCart } from '../context/CartContext'

const products = [
  { id: 1, name: 'Wireless Headphones', price: 49.99, category: 'Electronics', emoji: '🎧' },
  { id: 2, name: 'Running Shoes', price: 89.99, category: 'Footwear', emoji: '👟' },
  { id: 3, name: 'Coffee Maker', price: 34.99, category: 'Kitchen', emoji: '☕' },
  { id: 4, name: 'Backpack', price: 59.99, category: 'Accessories', emoji: '🎒' },
  { id: 5, name: 'Sunglasses', price: 24.99, category: 'Accessories', emoji: '🕶️' },
  { id: 6, name: 'Yoga Mat', price: 19.99, category: 'Sports', emoji: '🧘' },
  { id: 7, name: 'Smart Watch', price: 129.99, category: 'Electronics', emoji: '⌚' },
  { id: 8, name: 'Water Bottle', price: 14.99, category: 'Sports', emoji: '🍶' },
  { id: 9, name: 'Desk Lamp', price: 29.99, category: 'Kitchen', emoji: '💡' },
]

const categories = ['All', ...new Set(products.map((p) => p.category))]

function Products() {
  const { items, addToCart, updateQuantity } = useCart()
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered =
    activeCategory === 'All'
      ? products
      : products.filter((p) => p.category === activeCategory)

  function getCartItem(id) {
    return items.find((i) => i.id === id)
  }

  return (
    <main className="px-10 py-10 w-full">
      <h1 className="text-4xl font-bold text-gray-800 mb-1">Products</h1>
      <p className="text-gray-500 mb-6">Browse our latest collection</p>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-colors duration-150 ${
              activeCategory === cat
                ? 'bg-orange-500 text-white border-orange-500'
                : 'bg-white text-gray-600 border-gray-300 hover:border-orange-400 hover:text-orange-500'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filtered.map((product) => {
          const cartItem = getCartItem(product.id)
          return (
            <div
              key={product.id}
              className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition-shadow duration-200 flex flex-col"
            >
              {/* Product image placeholder */}
              <div className="w-full h-40 bg-orange-50 rounded-xl mb-4 flex items-center justify-center">
                <span className="text-5xl">{product.emoji}</span>
              </div>

              <span className="text-xs font-medium text-orange-500 uppercase tracking-wide">
                {product.category}
              </span>
              <h2 className="text-lg font-semibold text-gray-800 mt-1 mb-3 flex-1">{product.name}</h2>

              <div className="flex items-center justify-between mt-auto">
                <span className="text-xl font-bold text-gray-900">${product.price.toFixed(2)}</span>

                {cartItem ? (
                  /* Quantity controls when item is in cart */
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(product.id, cartItem.quantity - 1)}
                      className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold flex items-center justify-center transition-colors"
                      aria-label="Decrease quantity"
                    >
                      −
                    </button>
                    <span className="w-5 text-center font-semibold text-gray-800">
                      {cartItem.quantity}
                    </span>
                    <button
                      onClick={() => addToCart(product)}
                      className="w-8 h-8 rounded-full bg-orange-500 hover:bg-orange-600 text-white font-bold flex items-center justify-center transition-colors"
                      aria-label="Increase quantity"
                    >
                      +
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-orange-500 hover:bg-orange-600 text-white text-sm px-4 py-2 rounded-full transition-colors duration-200"
                  >
                    Add to Cart
                  </button>
                )}
              </div>

              {/* In-cart indicator */}
              {cartItem && (
                <p className="text-xs text-orange-400 mt-2 text-right">
                  ✓ {cartItem.quantity} in cart
                </p>
              )}
            </div>
          )
        })}
      </div>
    </main>
  )
}

export default Products
