import { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('shopsphere_cart')) || [] } catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('shopsphere_cart', JSON.stringify(items))
  }, [items])

  const addToCart = (product, quantity = 1) => {
    setItems((current) => {
      const existing = current.find((item) => item.product === product._id)
      if (existing) {
        return current.map((item) => item.product === product._id
          ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
          : item)
      }
      return [...current, { product: product._id, name: product.name, image: product.image, price: product.price, quantity: Math.min(quantity, product.stock), stock: product.stock }]
    })
  }

  const updateQuantity = (productId, quantity) => {
    setItems((current) => current.map((item) => item.product === productId
      ? { ...item, quantity: Math.max(1, Math.min(quantity, item.stock)) }
      : item))
  }

  const removeFromCart = (productId) => setItems((current) => current.filter((item) => item.product !== productId))
  const clearCart = () => setItems([])
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0)
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider value={{ items, addToCart, updateQuantity, removeFromCart, clearCart, itemCount, total }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  return useContext(CartContext)
}