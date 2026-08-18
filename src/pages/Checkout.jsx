import { useMemo, useState } from "react";

import {
  ArrowLeft,
  ArrowRight,
  Banknote,
  Check,
  CreditCard,
  Home,
  MapPin,
  Phone,
  Smartphone,
  Tag,
  User,
  WalletCards,
} from "lucide-react";

import "./Checkout.css";

function Checkout({ cart, onNavigate, onPlaceOrder }) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    landmark: "",
    city: "Hyderabad",
    pincode: "",
  });

  const [paymentMethod, setPaymentMethod] = useState("upi");

  const [promoInput, setPromoInput] = useState("");

  const [promoCode, setPromoCode] = useState("");

  const [promoMessage, setPromoMessage] = useState("");

  const [errors, setErrors] = useState({});

  const subtotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart],
  );

  const deliveryFee = cart.length > 0 ? 39 : 0;

  const taxes = cart.length > 0 ? Math.round(subtotal * 0.05) : 0;

  const discount =
    promoCode === "FIRST30" ? Math.min(Math.round(subtotal * 0.3), 150) : 0;

  const total = subtotal + deliveryFee + taxes - discount;

  const updateField = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [field]: "",
    }));
  };

  const applyPromo = () => {
    const entered = promoInput.trim().toUpperCase();

    if (entered === "FIRST30") {
      setPromoCode("FIRST30");

      setPromoMessage("FIRST30 applied successfully.");

      return;
    }

    setPromoCode("");

    setPromoMessage(
      entered
        ? "That promo code is not available."
        : "Enter a promo code first.",
    );
  };

  const validateForm = () => {
    const nextErrors = {};

    if (!form.name.trim()) {
      nextErrors.name = "Please enter your name.";
    }

    if (!form.phone.trim() || form.phone.replace(/\D/g, "").length < 10) {
      nextErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (!form.address.trim()) {
      nextErrors.address = "Please enter your delivery address.";
    }

    if (!form.pincode.trim() || form.pincode.replace(/\D/g, "").length !== 6) {
      nextErrors.pincode = "Enter a valid 6-digit PIN code.";
    }

    setErrors(nextErrors);

    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!validateForm()) {
      return;
    }

    onPlaceOrder({
      customer: form,
      paymentMethod,
      promoCode,
      subtotal,
      deliveryFee,
      taxes,
      discount,
      total,
    });
  };

  if (cart.length === 0) {
    return (
      <main className="checkout-empty">
        <span>CHECKOUT</span>

        <h1>
          Your cart is
          <br />
          <em>empty.</em>
        </h1>

        <p>Add something delicious before continuing to checkout.</p>

        <button onClick={() => onNavigate("restaurants")}>
          Browse restaurants
          <ArrowRight size={16} />
        </button>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <section className="checkout-heading">
        <div>
          <button className="checkout-back" onClick={() => onNavigate("cart")}>
            <ArrowLeft size={14} />
            Back to cart
          </button>

          <span>FINAL STEP</span>

          <h1>
            Ready to
            <br />
            <em>check out.</em>
          </h1>
        </div>

        <div className="checkout-heading-copy">
          <p>
            Confirm where your food should go, choose how you want to pay and
            place your order.
          </p>

          <div>
            <Check size={14} />
            Secure frontend checkout
          </div>
        </div>
      </section>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-main">
          <section className="checkout-block">
            <div className="checkout-block-heading">
              <span>01</span>

              <div>
                <small>DELIVERY DETAILS</small>

                <h2>
                  Where should we
                  <br />
                  <em>bring it?</em>
                </h2>
              </div>
            </div>

            <div className="checkout-fields">
              <CheckoutField
                label="Full name"
                icon={<User size={15} />}
                error={errors.name}
              >
                <input
                  type="text"
                  placeholder="Your full name"
                  value={form.name}
                  onChange={(e) => updateField("name", e.target.value)}
                />
              </CheckoutField>

              <CheckoutField
                label="Phone number"
                icon={<Phone size={15} />}
                error={errors.phone}
              >
                <input
                  type="tel"
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                />
              </CheckoutField>

              <CheckoutField
                label="Delivery address"
                icon={<Home size={15} />}
                error={errors.address}
                wide
              >
                <textarea
                  placeholder="House / flat number, street, area..."
                  value={form.address}
                  onChange={(e) => updateField("address", e.target.value)}
                />
              </CheckoutField>

              <CheckoutField label="Landmark" icon={<MapPin size={15} />}>
                <input
                  type="text"
                  placeholder="Nearby landmark"
                  value={form.landmark}
                  onChange={(e) => updateField("landmark", e.target.value)}
                />
              </CheckoutField>

              <CheckoutField
                label="PIN code"
                icon={<MapPin size={15} />}
                error={errors.pincode}
              >
                <input
                  type="text"
                  placeholder="500001"
                  value={form.pincode}
                  onChange={(e) => updateField("pincode", e.target.value)}
                />
              </CheckoutField>
            </div>
          </section>

          <section className="checkout-block">
            <div className="checkout-block-heading">
              <span>02</span>

              <div>
                <small>PAYMENT</small>

                <h2>
                  Choose how
                  <br />
                  <em>you'll pay.</em>
                </h2>
              </div>
            </div>

            <div className="payment-options">
              <PaymentOption
                active={paymentMethod === "upi"}
                icon={<Smartphone size={20} />}
                title="UPI"
                description="Google Pay, PhonePe, Paytm or any UPI app"
                onClick={() => setPaymentMethod("upi")}
              />

              <PaymentOption
                active={paymentMethod === "card"}
                icon={<CreditCard size={20} />}
                title="Credit / Debit Card"
                description="Visa, Mastercard, RuPay and more"
                onClick={() => setPaymentMethod("card")}
              />

              <PaymentOption
                active={paymentMethod === "wallet"}
                icon={<WalletCards size={20} />}
                title="Wallet"
                description="Use a supported digital wallet"
                onClick={() => setPaymentMethod("wallet")}
              />

              <PaymentOption
                active={paymentMethod === "cod"}
                icon={<Banknote size={20} />}
                title="Cash on Delivery"
                description="Pay when your order arrives"
                onClick={() => setPaymentMethod("cod")}
              />
            </div>
          </section>

          <section className="checkout-block">
            <div className="checkout-block-heading">
              <span>03</span>

              <div>
                <small>PROMO CODE</small>

                <h2>
                  A little
                  <br />
                  <em>extra saving.</em>
                </h2>
              </div>
            </div>

            <div className="promo-input-row">
              <div>
                <Tag size={16} />

                <input
                  type="text"
                  placeholder="Enter promo code"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                />
              </div>

              <button type="button" onClick={applyPromo}>
                Apply
              </button>
            </div>

            <p
              className={
                promoCode
                  ? "checkout-promo-message success"
                  : "checkout-promo-message"
              }
            >
              {promoMessage || "Tip: try FIRST30"}
            </p>
          </section>
        </div>

        <aside className="checkout-summary">
          <span>ORDER SUMMARY</span>

          <h2>
            Your
            <br />
            <em>meal.</em>
          </h2>

          <div className="checkout-order-items">
            {cart.map((item) => (
              <div key={item.id}>
                <div>
                  <strong>
                    {item.quantity}× {item.name}
                  </strong>

                  <small>{item.restaurant}</small>
                </div>

                <span>
                  ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                </span>
              </div>
            ))}
          </div>

          <div className="checkout-price-lines">
            <div>
              <span>Subtotal</span>

              <strong>₹{subtotal.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Delivery</span>

              <strong>₹{deliveryFee.toLocaleString("en-IN")}</strong>
            </div>

            <div>
              <span>Taxes</span>

              <strong>₹{taxes.toLocaleString("en-IN")}</strong>
            </div>

            {discount > 0 && (
              <div className="checkout-discount">
                <span>FIRST30</span>

                <strong>− ₹{discount.toLocaleString("en-IN")}</strong>
              </div>
            )}
          </div>

          <div className="checkout-total">
            <span>Total</span>

            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          <button type="submit" className="place-order-button">
            Place order
            <ArrowRight size={16} />
          </button>

          <p className="checkout-disclaimer">
            This is a frontend demo. No real payment will be processed.
          </p>
        </aside>
      </form>
    </main>
  );
}

function CheckoutField({ label, icon, error, wide, children }) {
  return (
    <label
      className={`checkout-field ${wide ? "wide" : ""} ${
        error ? "has-error" : ""
      }`}
    >
      <span>
        {icon}
        {label}
      </span>

      {children}

      {error && <small>{error}</small>}
    </label>
  );
}

function PaymentOption({ active, icon, title, description, onClick }) {
  return (
    <button
      type="button"
      className={active ? "payment-option active" : "payment-option"}
      onClick={onClick}
    >
      <div>{icon}</div>

      <span>
        <strong>{title}</strong>

        <small>{description}</small>
      </span>

      <i>{active && <Check size={13} />}</i>
    </button>
  );
}

export default Checkout;
