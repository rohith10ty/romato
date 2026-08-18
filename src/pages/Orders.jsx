import {
  ArrowRight,
  Check,
  ChefHat,
  Clock3,
  Home,
  MapPin,
  Navigation,
  PackageCheck,
  ShoppingBag,
} from "lucide-react";

import "./Orders.css";

function Orders({ order, onNavigate }) {
  if (!order) {
    return (
      <main className="orders-empty">
        <div className="orders-empty-icon">
          <ShoppingBag size={28} />
        </div>

        <span>YOUR ORDERS</span>

        <h1>
          No orders
          <br />
          <em>yet.</em>
        </h1>

        <p>
          Once you place an order, its delivery progress, items and details will
          appear here.
        </p>

        <button onClick={() => onNavigate("restaurants")}>
          Find something to eat
          <ArrowRight size={15} />
        </button>
      </main>
    );
  }

  const steps = [
    {
      title: "Order confirmed",
      description: "We've received your order.",
      icon: Check,
      completed: true,
    },
    {
      title: "Preparing",
      description: "The kitchen is working on it.",
      icon: ChefHat,
      completed: true,
    },
    {
      title: "Out for delivery",
      description: "Your rider will be on the way soon.",
      icon: Navigation,
      completed: false,
    },
    {
      title: "Delivered",
      description: "Food at your doorstep.",
      icon: PackageCheck,
      completed: false,
    },
  ];

  return (
    <main className="orders-page">
      <section className="orders-heading">
        <div>
          <span>LIVE ORDER</span>

          <h1>
            Follow your
            <br />
            <em>food.</em>
          </h1>
        </div>

        <div className="orders-heading-meta">
          <p>
            Your order has been confirmed and the restaurant is preparing
            everything fresh.
          </p>

          <div>
            <span>ORDER ID</span>
            <strong>{order.orderId}</strong>
          </div>
        </div>
      </section>

      <section className="delivery-overview">
        <div className="delivery-time">
          <Clock3 size={23} />

          <span>ESTIMATED ARRIVAL</span>

          <strong>25–35</strong>

          <p>MINUTES</p>
        </div>

        <div className="delivery-copy">
          <span>CURRENT STATUS</span>

          <h2>
            The kitchen is
            <br />
            <em>preparing your order.</em>
          </h2>

          <p>
            We'll keep the progress here so you always know what's happening
            with your meal.
          </p>
        </div>

        <div className="delivery-location">
          <MapPin size={18} />

          <span>DELIVERING TO</span>

          <strong>{order.customer.city}</strong>

          <p>{order.customer.address}</p>

          {order.customer.landmark && (
            <small>Near {order.customer.landmark}</small>
          )}
        </div>
      </section>

      <section className="tracking-section">
        <div className="tracking-heading">
          <span>ORDER JOURNEY</span>

          <h2>
            From kitchen
            <br />
            <em>to doorstep.</em>
          </h2>
        </div>

        <div className="tracking-steps">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div
                className={
                  step.completed ? "tracking-step completed" : "tracking-step"
                }
                key={step.title}
              >
                <div className="tracking-step-number">
                  {step.completed ? (
                    <Icon size={18} />
                  ) : (
                    <span>0{index + 1}</span>
                  )}
                </div>

                <div>
                  <strong>{step.title}</strong>

                  <p>{step.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="orders-content">
        <div className="orders-items">
          <div className="orders-items-heading">
            <span>ORDER DETAILS</span>

            <h2>
              What's in
              <br />
              <em>the bag.</em>
            </h2>
          </div>

          {order.items.map((item) => (
            <article className="order-item-row" key={item.id}>
              <img src={item.image} alt={item.name} />

              <div>
                <span>{item.restaurant}</span>

                <h3>
                  {item.quantity} × {item.name}
                </h3>

                <p>{item.description}</p>
              </div>

              <strong>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </strong>
            </article>
          ))}
        </div>

        <aside className="order-receipt">
          <span>ORDER RECEIPT</span>

          <h2>₹{order.total.toLocaleString("en-IN")}</h2>

          <div className="receipt-lines">
            <div>
              <span>Subtotal</span>

              <strong>₹{order.subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Delivery</span>

              <strong>₹{order.deliveryFee.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Taxes</span>

              <strong>₹{order.taxes.toLocaleString("en-IN")}</strong>
            </div>

            {order.discount > 0 && (
              <div className="receipt-discount">
                <span>Promo discount</span>

                <strong>− ₹{order.discount.toLocaleString("en-IN")}</strong>
              </div>
            )}
          </div>

          <div className="receipt-address">
            <MapPin size={16} />

            <div>
              <span>DELIVERY ADDRESS</span>

              <strong>{order.customer.name}</strong>

              <p>
                {order.customer.address}
                {order.customer.landmark ? `, ${order.customer.landmark}` : ""},{" "}
                {order.customer.city} - {order.customer.pincode}
              </p>
            </div>
          </div>

          <button onClick={() => onNavigate("home")}>
            <Home size={14} />
            Back to home
          </button>
        </aside>
      </section>
    </main>
  );
}

export default Orders;
