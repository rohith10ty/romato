import {
  ArrowLeft,
  ArrowRight,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";

import "./Cart.css";

function Cart({ cart, onIncrease, onDecrease, onRemove, onNavigate }) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cart.length > 0 ? 39 : 0;

  const taxes = cart.length > 0 ? Math.round(subtotal * 0.05) : 0;

  const total = subtotal + deliveryFee + taxes;

  if (cart.length === 0) {
    return (
      <main className="cart-empty-page">
        <div className="cart-empty-icon">
          <ShoppingBag size={30} />
        </div>

        <span>YOUR CART</span>

        <h1>
          Nothing here
          <br />
          <em>yet.</em>
        </h1>

        <p>
          Add something delicious from one of the restaurants and it will appear
          here.
        </p>

        <button onClick={() => onNavigate("restaurants")}>
          Browse restaurants
          <ArrowRight size={16} />
        </button>
      </main>
    );
  }

  return (
    <main className="cart-page">
      <section className="cart-heading">
        <div>
          <button
            className="cart-back"
            onClick={() => onNavigate("restaurants")}
          >
            <ArrowLeft size={14} />
            Continue browsing
          </button>

          <span>YOUR ORDER</span>

          <h1>
            Almost
            <br />
            <em>there.</em>
          </h1>
        </div>

        <div className="cart-heading-copy">
          <p>
            Review your items, adjust quantities and continue when everything
            looks right.
          </p>

          <strong>
            {cart.reduce((total, item) => total + item.quantity, 0)} items
          </strong>
        </div>
      </section>

      <section className="cart-layout">
        <div className="cart-items">
          <div className="cart-items-topline">
            <span>SELECTED ITEMS</span>

            <strong>
              {cart.length} {cart.length === 1 ? "dish" : "dishes"}
            </strong>
          </div>

          {cart.map((item) => (
            <article className="cart-item" key={item.id}>
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />

                <div
                  className={
                    item.veg ? "cart-food-type veg" : "cart-food-type nonveg"
                  }
                >
                  <span></span>
                </div>
              </div>

              <div className="cart-item-content">
                <span>{item.restaurant}</span>

                <h3>{item.name}</h3>

                <p>{item.description}</p>

                <div className="cart-item-actions">
                  <div className="cart-quantity">
                    <button onClick={() => onDecrease(item.id)}>
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button onClick={() => onIncrease(item.id)}>
                      <Plus size={14} />
                    </button>
                  </div>

                  <button
                    className="cart-remove"
                    onClick={() => onRemove(item.id)}
                  >
                    <Trash2 size={14} />
                    Remove
                  </button>
                </div>
              </div>

              <div className="cart-item-price">
                <span>₹{item.price} each</span>

                <strong>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </strong>
              </div>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <span className="cart-summary-eyebrow">ORDER SUMMARY</span>

          <h2>
            Price
            <br />
            <em>breakdown.</em>
          </h2>

          <div className="cart-summary-lines">
            <div>
              <span>Subtotal</span>

              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Delivery fee</span>

              <strong>₹{deliveryFee.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Taxes & charges</span>

              <strong>₹{taxes.toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="cart-total">
            <span>Total</span>

            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          <button
            className="cart-checkout-button"
            onClick={() => onNavigate("checkout")}
          >
            Proceed to checkout
            <ArrowRight size={16} />
          </button>

          <button
            className="cart-continue-button"
            onClick={() => onNavigate("restaurants")}
          >
            Add more items
          </button>

          <p className="cart-summary-note">
            Final delivery charges may vary slightly based on restaurant
            location and checkout details.
          </p>
        </aside>
      </section>
    </main>
  );
}

export default Cart;
