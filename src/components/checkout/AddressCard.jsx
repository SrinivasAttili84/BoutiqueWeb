/* One saved address: select, default indicator, edit, set default and remove. */
export default function AddressCard({ address, selected, onSelect, onEdit, onRemove, onSetDefault }) {
  return (
    <div className={`address-card${selected ? ' is-selected' : ''}`}>
      <label className="address-card__select">
        <input type="radio" name="delivery-address" checked={selected} onChange={() => onSelect(address.id)} />
        <span>
          <span className="address-card__name">
            <strong>{address.name}</strong>
            {address.isDefault && <span className="address-card__default">Default</span>}
          </span>
          <span className="address-card__line">
            {[address.line1, address.landmark].filter(Boolean).join(', ')}
          </span>
          <span className="address-card__line">
            {address.city}, {address.state} - {address.pincode}
          </span>
          <span className="address-card__line">Mobile: {address.phone}</span>
        </span>
      </label>
      <div className="address-card__actions">
        <button type="button" onClick={() => onEdit(address.id)}>
          Edit
        </button>
        <span aria-hidden="true">|</span>
        <button type="button" onClick={() => onRemove(address.id)}>
          Remove
        </button>
        {!address.isDefault && (
          <>
            <span aria-hidden="true">|</span>
            <button type="button" onClick={() => onSetDefault(address.id)}>
              Set as default
            </button>
          </>
        )}
      </div>
    </div>
  )
}
