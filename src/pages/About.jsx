

function About() {
  return (
    <main className="px-10 py-10 w-full">
      <h1 className="text-4xl font-bold text-gray-800 mb-4">About Merkato Store</h1>
      <p className="text-gray-500 text-lg mb-6">
        Merkato Store is a modern e-commerce platform built to bring quality products closer to you.
        We believe shopping should be simple, fast, and enjoyable.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-10">
        {[
          { icon: '🚀', title: 'Fast Delivery', desc: 'Get your orders delivered quickly to your doorstep.' },
          { icon: '🔒', title: 'Secure Payments', desc: 'Your transactions are always safe and encrypted.' },
          { icon: '💬', title: '24/7 Support', desc: 'Our team is here to help you anytime you need.' },
        ].map((item) => (
          <div key={item.title} className="bg-orange-50 rounded-2xl p-6 text-center">
            <span className="text-4xl">{item.icon}</span>
            <h3 className="text-lg font-semibold text-gray-800 mt-3 mb-1">{item.title}</h3>
            <p className="text-gray-500 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>
    </main>
  )
}

export default About
