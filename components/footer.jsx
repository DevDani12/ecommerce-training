import { NavLink } from 'react-router-dom'

function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="w-full px-6 py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-2xl font-bold text-orange-500 tracking-tight">
          Merkato<span className="text-gray-800">Store</span>
        </p>

        <nav className="flex gap-6 text-sm text-gray-500">
          <NavLink to="/" className="hover:text-orange-500 transition-colors">Home</NavLink>
          <NavLink to="/products" className="hover:text-orange-500 transition-colors">Products</NavLink>
          <NavLink to="/cart" className="hover:text-orange-500 transition-colors">Cart</NavLink>
          <NavLink to="/about" className="hover:text-orange-500 transition-colors">About</NavLink>
        </nav>

        <p className="text-sm text-gray-400">© {new Date().getFullYear()} Merkato Store. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
