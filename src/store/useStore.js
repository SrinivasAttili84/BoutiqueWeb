import { useMemo } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart, removeFromCart, setQuantity } from './cartSlice'
import { toggleWishlist } from './wishlistSlice'

/*
 * Cart and wishlist API used by components. Backed by Redux Toolkit.
 * Returns the same shape as the earlier context store so pages need no changes.
 */
export function useStore() {
  const dispatch = useDispatch()
  const cart = useSelector((s) => s.cart.items)
  const wishlist = useSelector((s) => s.wishlist.items)

  return useMemo(
    () => ({
      cart,
      wishlist,
      cartCount: cart.reduce((sum, l) => sum + l.quantity, 0),
      wishlistCount: wishlist.length,
      toggleWishlist: (item) => dispatch(toggleWishlist(item)),
      addToCart: (item, quantity = 1) => dispatch(addToCart({ item, quantity })),
      setQuantity: (id, quantity) => dispatch(setQuantity({ id, quantity })),
      removeFromCart: (id) => dispatch(removeFromCart(id)),
    }),
    [cart, wishlist, dispatch],
  )
}
