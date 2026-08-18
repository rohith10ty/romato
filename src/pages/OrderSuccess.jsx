import {
  ArrowRight,
  Check,
  Clock3,
  Home,
  MapPin,
  Navigation,
} from "lucide-react";

import "./OrderSuccess.css";

function OrderSuccess({ order, onNavigate }) {
  if (!order) {
    return (
      <main className="order-success-missing">
        <span>NO ACTIVE ORDER</span>

        <h1>
          Nothing to
          <br />
          <em>track yet.</em>
        </h1>

        <button onClick={() => onNavigate("home")}>Back to home</button>
      </main>
    );
  }

  return (
    <main className="order-success-page">
      <section className="order-success-hero">
        <div className="order-success-check">
          <Check size={31} />
        </div>

        <span>ORDER CONFIRMED</span>

        <h1>
          Dinner is
          <br />
          <em>on the way.</em>
        </h1>

        <p>
          Thanks, {order.customer.name}. Your order has been placed
          successfully.
        </p>

        <div className="success-order-id">
          ORDER ID
          <strong>{order.orderId}</strong>
        </div>
      </section>

      <section className="order-status-grid">
        <div className="order-status-card">
          <Clock3 size={19} />

          <span>ESTIMATED DELIVERY</span>

          <strong>25–35 min</strong>

          <p>Your food should arrive shortly.</p>
        </div>

        <div className="order-status-card">
          <MapPin size={19} />

          <span>DELIVERY TO</span>

          <strong>{order.customer.city}</strong>

          <p>{order.customer.address}</p>
        </div>

        <div className="order-status-card">
          <Navigation size={19} />

          <span>ORDER STATUS</span>

          <strong>Confirmed</strong>

          <p>The restaurant is preparing your order.</p>
        </div>
      </section>

      <section className="success-order-layout">
        <div className="success-items">
          <div className="success-section-heading">
            <span>YOUR ORDER</span>

            <h2>
              What you're
              <br />
              <em>getting.</em>
            </h2>
          </div>

          {order.items.map((item) => (
            <div className="success-item" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <span>{item.restaurant}</span>

                <strong>
                  {item.quantity} × {item.name}
                </strong>
              </div>

              <p>₹{(item.price * item.quantity).toLocaleString("en-IN")}</p>
            </div>
          ))}
        </div>

        <aside className="success-total-card">
          <span>TOTAL PAID</span>

          <h2>₹{order.total.toLocaleString("en-IN")}</h2>

          <div>
            <p>Payment method</p>

            <strong>{formatPayment(order.paymentMethod)}</strong>
          </div>

          {order.discount > 0 && (
            <div>
              <p>Promo saving</p>

              <strong className="success-discount">
                ₹{order.discount.toLocaleString("en-IN")}
              </strong>
            </div>
          )}

          <button onClick={() => onNavigate("orders")}>
            Track order
            <ArrowRight size={15} />
          </button>

          <button
            className="success-home-button"
            onClick={() => onNavigate("home")}
          >
            <Home size={14} />
            Back to home
          </button>
        </aside>
      </section>
    </main>
  );
}

function formatPayment(paymentMethod) {
  const names = {
    upi: "UPI",
    card: "Credit / Debit Card",
    wallet: "Digital Wallet",
    cod: "Cash on Delivery",
  };

  return names[paymentMethod] || paymentMethod;
}

export default OrderSuccess;
