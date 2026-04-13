import { useState } from 'react'
import { Trash2, Plus, Minus } from 'lucide-react'

export default function Cart() {
  const [cartItems, setCartItems] = useState([]) // From context/localStorage

  const updateQuantity = (id, delta) => {
    // Update cart
  }

  const removeItem = (id) => {
    // Remove from cart
  }

  const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const handleCheckout = () => {
    // Navigate to payment, save order
  }

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-gray-500 mb-4">Your cart is empty</p>
          <a href="/menu" className="btn-primary">Browse Menu</a>
        </div>
      ) : (
        <>
          <div className="space-y-4 mb-8">
            {cartItems.map(item => (
              <div key={item.id} className="flex items-center gap-4 p-4 bg-white rounded-xl shadow">
                <img src={item.image} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
                <div className="flex-1">
                  <h3 className="font-bold">{item.name}</h3>
                  <p className="text-green-600 font-bold">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-2 hover:bg-gray-200 rounded-lg">
                    <Minus size={16} />
                  </button>
                  <span className="w-8 text-center font-bold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-2 hover:bg-gray-200 rounded-lg">
                    <Plus size={16} />
                  </button>
                </div>
                <button onClick={() => removeItem(item.id)} className="p-2 hover:bg-red-100 text-red-500 rounded-lg">
                  <Trash2 size={20} />
                </button>
              </div>
            ))}
          </div>
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex justify-between text-xl mb-4">
              <span>Total:</span>
              <span className="font-bold text-2xl text-green-600">₹{total.toFixed(2)}</span>
            </div>
            <button onClick={handleCheckout} className="w-full bg-green-600 text-white py-4 rounded-xl hover:bg-green-700 font-bold text-lg">
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  )
}

