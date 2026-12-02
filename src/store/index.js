import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice'
import wishlistReducer from './wishlistSlice'
import addressReducer from './addressSlice'
import checkoutReducer from './checkoutSlice'
import authReducer from './authSlice'
import { loadState, saveState } from './persist'

/* Cart, wishlist, addresses and checkout progress are saved to localStorage. */
export const store = configureStore({
  reducer: {
    cart: cartReducer,
    wishlist: wishlistReducer,
    addresses: addressReducer,
    checkout: checkoutReducer,
    auth: authReducer,
  },
  preloadedState: loadState(),
})

let saveTimer
store.subscribe(() => {
  clearTimeout(saveTimer)
  saveTimer = setTimeout(() => {
    const { cart, wishlist, addresses, checkout, auth } = store.getState()
    saveState({ cart, wishlist, addresses, checkout, auth })
  }, 150)
})
