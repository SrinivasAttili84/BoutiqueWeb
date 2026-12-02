import { createSlice } from '@reduxjs/toolkit'

/* Saved delivery addresses. One address is the default; one is selected for delivery. */
const MOCK_ADDRESSES = [
  { id: 'addr-1', name: 'Srinivas Attili', phone: '9876543210', line1: '#123, Green Park Apartments', landmark: 'Near Metro Station', city: 'Hyderabad', state: 'Telangana', pincode: '500081', isDefault: true },
  { id: 'addr-2', name: 'Srinivas Attili', phone: '9876543210', line1: '4th Floor, Tech Tower, MG Road', landmark: '', city: 'Bengaluru', state: 'Karnataka', pincode: '560001', isDefault: false },
]

const addressSlice = createSlice({
  name: 'addresses',
  initialState: { items: MOCK_ADDRESSES, selectedId: 'addr-1' },
  reducers: {
    addAddress(state, action) {
      const { id, values, makeDefault = false } = action.payload
      if (makeDefault) state.items.forEach((a) => (a.isDefault = false))
      state.items.push({ id, ...values, isDefault: makeDefault || state.items.length === 0 })
      state.selectedId = id
    },
    updateAddress(state, action) {
      const { id, values } = action.payload
      const target = state.items.find((a) => a.id === id)
      if (target) Object.assign(target, values)
    },
    removeAddress(state, action) {
      const id = action.payload
      state.items = state.items.filter((a) => a.id !== id)
      if (!state.items.some((a) => a.isDefault) && state.items.length) state.items[0].isDefault = true
      if (state.selectedId === id) {
        const fallback = state.items.find((a) => a.isDefault) ?? state.items[0]
        state.selectedId = fallback ? fallback.id : null
      }
    },
    setDefaultAddress(state, action) {
      state.items.forEach((a) => (a.isDefault = a.id === action.payload))
    },
    selectAddress(state, action) {
      state.selectedId = action.payload
    },
  },
})

export const { addAddress, updateAddress, removeAddress, setDefaultAddress, selectAddress } = addressSlice.actions
export default addressSlice.reducer
