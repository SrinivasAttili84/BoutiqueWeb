import { createSlice } from '@reduxjs/toolkit'

/*
 * Mock accounts only. There is no server and no password check: an account is
 * identified by email. Do not use this for real sign-in.
 */
const SAMPLE_USER = { id: 'user-1', name: 'Srinivas Attili', email: 'srinivas@example.com', mobile: '9876543210' }

const authSlice = createSlice({
  name: 'auth',
  initialState: { users: [SAMPLE_USER], currentUserId: null },
  reducers: {
    registerUser(state, action) {
      const { name, email, mobile } = action.payload
      const id = `user-${Date.now()}`
      state.users.push({ id, name, email, mobile })
      state.currentUserId = id
    },
    signIn(state, action) {
      const user = state.users.find((u) => u.email.toLowerCase() === action.payload.toLowerCase())
      if (user) state.currentUserId = user.id
    },
    signOut(state) {
      state.currentUserId = null
    },
  },
})

export const { registerUser, signIn, signOut } = authSlice.actions
export default authSlice.reducer
