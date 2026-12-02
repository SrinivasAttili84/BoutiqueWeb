import { createSlice } from '@reduxjs/toolkit'

/* Cart lines. Each line is one product variant (colour and size) with a quantity. */
const MAX_QUANTITY = 10

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addToCart(state, action) {
      const { item, quantity = 1 } = action.payload
      const line = state.items.find((i) => i.id === item.id)
      if (line) {
        line.quantity = Math.min(MAX_QUANTITY, line.quantity + quantity)
      } else {
        state.items.push({
          id: item.id,
          productId: item.productId ?? item.id,
          name: item.name,
          price: item.price,
          mrp: item.mrp,
          image: item.image ?? item.images?.[0] ?? null,
          colour: item.colour ?? null,
          size: item.size ?? item.sizes?.[0] ?? null,
          quantity: Math.min(MAX_QUANTITY, quantity),
        })
      }
    },
    setQuantity(state, action) {
      const { id, quantity } = action.payload
      const line = state.items.find((i) => i.id === id)
      if (line) line.quantity = Math.min(MAX_QUANTITY, Math.max(1, quantity))
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((i) => i.id !== action.payload)
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, setQuantity, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
