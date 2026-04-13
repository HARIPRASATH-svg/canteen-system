import { createContext, useContext, useState, useEffect } from 'react'

const CartContext = createContext()

export const useCart = () => useContext(CartContext)

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([])

  useEffect(() => {
    const saved = localStorage.getItem('cart')
    if (saved) setCart(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart))
  }, [cart])

  const addItem = (item) => {
    setCart(prev => {
      const exist = prev.find(i => i._id === item._id)
      if (exist) {
        return prev.map(i => i._id === item._id ? {...i, quantity: i.quantity + 1} : i)
      }
      return [...prev, {...item, quantity: 1}]
    })
  }

  const updateQuantity = (id, quantity) => {
    setCart(prev => prev.map(i => i._id === id ? {...i, quantity: Math.max(1, quantity)} : i))
  }

  const removeItem = (id) => {
    setCart(prev => prev.filter(i => i._id !== id))
  }

  const clearCart = () => setCart([])

  const total = cart.reduce((sum, i) => sum + i.price * i.quantity, 0)

  return (
    <CartContext.Provider value={{ cart, addItem, updateQuantity, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  )
}

