import { Routes, Route } from 'react-router-dom'
import Header from '../components/header'
import Footer from '../components/footer'
import Home from './pages/Home'
import Products from './pages/Products'
import Cart from './pages/Cart'
import About from './pages/About'

function App() {
  return (
    <div className="min-h-screen flex flex-col bg-white w-full">
      <Header />
      <div className="flex-1 w-full">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
      <Footer />
    </div>
  )
}

export default App
