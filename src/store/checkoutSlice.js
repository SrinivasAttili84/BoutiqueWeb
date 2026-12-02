import { createSlice } from '@reduxjs/toolkit'

/* Checkout progress that must survive moving between steps. Payment is not processed yet. */
const checkoutSlice = createSlice({
  name: 'checkout',
  initialState: { paymentMethod: null, placedOrder: null },
  reducers: {
    setPaymentMethod(state, action) {
      state.paymentMethod = action.payload
    },
    placeOrder(state, action) {
      state.placedOrder = action.payload
    },
    resetCheckout(state) {
      state.paymentMethod = null
      state.placedOrder = null
    },
  },
})

export const { setPaymentMethod, placeOrder, resetCheckout } = checkoutSlice.actions
export default checkoutSlice.reducer
