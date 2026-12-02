/* Hash-route navigation helper. Keeps route changes out of component bodies. */
export function goTo(hash) {
  window.location.hash = hash
}
