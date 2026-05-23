import { Link } from 'react-router-dom'
import heroImg from '../assets/hero.png'

function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-[80vh] px-10 text-center w-full">
      <img src={heroImg} alt="Merkato Store" className="w-40 h-auto mb-6 drop-shadow-lg" />
      <h1 className="text-5xl font-bold text-gray-800 mb-4">Welcome to Merkato Store</h1>
      <p className="text-lg text-gray-500 max-w-xl mb-8">
        Your one-stop shop for everything you need. Browse our products, add to cart, and enjoy fast delivery.
      </p>
      <Link
        to="/products"
        className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
      >
        Shop Now
      </Link>
    </main>
  )
}

export default Home
