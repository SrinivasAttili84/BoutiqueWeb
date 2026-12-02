const KEY = 'luxeher-store-v1'

const list = (value) => (Array.isArray(value) ? value : undefined)

/* Read saved state. Corrupt or missing data falls back to each slice's defaults. */
export function loadState() {
  try {
    const raw = window.localStorage.getItem(KEY)
    if (!raw) return undefined
    const parsed = JSON.parse(raw)
    const state = {}
    if (list(parsed?.cart?.items)) state.cart = { items: parsed.cart.items }
    if (list(parsed?.wishlist?.items)) state.wishlist = { items: parsed.wishlist.items }
    if (list(parsed?.addresses?.items)) {
      state.addresses = {
        items: parsed.addresses.items,
        selectedId: parsed.addresses.selectedId ?? null,
      }
    }
    if (list(parsed?.auth?.users)) {
      state.auth = { users: parsed.auth.users, currentUserId: parsed.auth.currentUserId ?? null }
    }
    if (parsed?.checkout && typeof parsed.checkout === 'object') {
      state.checkout = { paymentMethod: parsed.checkout.paymentMethod ?? null, placedOrder: parsed.checkout.placedOrder ?? null }
    }
    return state
  } catch {
    return undefined
  }
}

export function saveState(state) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(state))
  } catch {
    // Storage may be full or disabled; state still works for this session.
  }
}
