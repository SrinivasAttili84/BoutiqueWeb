import { createSlice } from '@reduxjs/toolkit'

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState: { items: [] },
  reducers: {
    toggleWishlist(state, action) {
      const item = action.payload
      const exists = state.items.some((i) => i.id === item.id)
      state.items = exists
        ? state.items.filter((i) => i.id !== item.id)
        : [...state.items, { id: item.id, name: item.name, price: item.price, mrp: item.mrp, image: item.images?.[0] ?? null }]
    },
  },
})

export const { toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
