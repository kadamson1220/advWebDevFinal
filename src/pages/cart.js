import products from "../products.json";

export default function cartPage() {
  const cartIDs = JSON.parse(localStorage.getItem("keurigCart") || "[]");
  const productIDs = [...new Set(cartIDs)];
  const items = productIDs.map((id) => {
    const product = products.find((item) => item.id === id);
    return product ? { ...product, quantity: cartIDs.filter((cartID) => cartID === id).length } : null;
  }).filter(Boolean);
  const itemCount = items.reduce((count, item) => count + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const itemsMarkup = items.map((item) => `
    <article class="cart-item">
      <img src="${item.image}" alt="${item.name}">
      <div class="cart-product-details">
        <p class="cart-brand">Keurig®</p><h2>${item.name}</h2>
        <span class="cart-price">$${item.price.toFixed(2)} each</span>
        <div class="quantity-control" aria-label="Quantity">
          <button type="button" class="quantity-button" data-action="minus" data-product="${item.id}" aria-label="Remove one">−</button>
          <span>${item.quantity}</span>
          <button type="button" class="quantity-button" data-action="plus" data-product="${item.id}" aria-label="Add one">+</button>
        </div>
      </div>
      <button type="button" class="remove-item" data-product="${item.id}">Remove</button>
      <strong class="cart-line-total">$${(item.price * item.quantity).toFixed(2)}</strong>
    </article>`).join("");

  return `
    <section class="cart-page">
      <div class="returns-banner"><span>✓</span> Free &amp; easy returns on all coffee makers</div>
      <p class="free-shipping-note">✓ &nbsp; You get FREE shipping!</p>
      <div class="cart-heading"><h1>Cart <span>${itemCount}</span></h1><button type="button" class="text-button" id="emptyCartButton">Remove All</button></div>
      ${items.length ? `
        <div class="cart-layout">
          <div class="cart-items">${itemsMarkup}</div>
          <aside class="cart-summary"><h2>Summary</h2>
            <p><span>Subtotal (${itemCount} ${itemCount === 1 ? "Item" : "Items"})</span><strong>$${subtotal.toFixed(2)}</strong></p>
            <p><span>Savings &amp; Discounts</span><strong>$0.00</strong></p>
            <p><span>Shipping</span><strong class="free-text">Free</strong></p>
            <p class="order-total"><span>Order Total</span><strong>$${subtotal.toFixed(2)}</strong></p>
          </aside>
        </div>` : `<div class="empty-cart"><h2>Your cart is empty</h2><p>Add a coffee maker to see it here.</p></div>`}
    </section>`;
}
