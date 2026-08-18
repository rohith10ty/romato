import { useState } from "react";

import {
  ArrowRight,
  Check,
  Clock3,
  Copy,
  Gift,
  Percent,
  Sparkles,
  Tag,
  Truck,
} from "lucide-react";

import "./Offers.css";

const offers = [
  {
    id: 1,
    code: "FIRST30",
    value: "30%",
    title: "Your first Romato order.",
    description:
      "Get 30% off your first order and discover something worth craving.",
    maxDiscount: "Up to ₹150",
    minimumOrder: "Min. order ₹299",
    icon: Percent,
    featured: true,
  },
  {
    id: 2,
    code: "FREEDEL",
    value: "₹0",
    title: "Delivery is on us.",
    description:
      "Enjoy free delivery from selected restaurants across Hyderabad.",
    maxDiscount: "Free delivery",
    minimumOrder: "Min. order ₹199",
    icon: Truck,
    featured: false,
  },
  {
    id: 3,
    code: "ROMA100",
    value: "₹100",
    title: "A little off the bill.",
    description:
      "Save ₹100 when your food order crosses the qualifying amount.",
    maxDiscount: "Flat ₹100 off",
    minimumOrder: "Min. order ₹599",
    icon: Tag,
    featured: false,
  },
  {
    id: 4,
    code: "WEEKEND20",
    value: "20%",
    title: "Weekends taste better.",
    description:
      "Take 20% off selected restaurants during our weekend special.",
    maxDiscount: "Up to ₹120",
    minimumOrder: "Min. order ₹399",
    icon: Sparkles,
    featured: false,
  },
  {
    id: 5,
    code: "PARTY200",
    value: "₹200",
    title: "Ordering for the whole table?",
    description:
      "Save more on larger orders made for family, friends or the entire crew.",
    maxDiscount: "Flat ₹200 off",
    minimumOrder: "Min. order ₹999",
    icon: Gift,
    featured: false,
  },
  {
    id: 6,
    code: "LATEBITE",
    value: "15%",
    title: "For the late-night cravings.",
    description:
      "Save 15% on participating restaurants during selected late-night hours.",
    maxDiscount: "Up to ₹100",
    minimumOrder: "Min. order ₹299",
    icon: Clock3,
    featured: false,
  },
];

function Offers({ onNavigate }) {
  const [copiedCode, setCopiedCode] = useState("");

  const handleCopy = async (code) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Clipboard can be unavailable in some local environments.
    }

    setCopiedCode(code);

    window.setTimeout(() => {
      setCopiedCode("");
    }, 1800);
  };

  return (
    <main className="offers-page">
      <section className="offers-hero">
        <div className="offers-hero-copy">
          <span>ROMATO OFFERS</span>

          <h1>
            Good food.
            <br />
            <em>Better prices.</em>
          </h1>
        </div>

        <div className="offers-hero-side">
          <p>
            A collection of offers for those moments when choosing what to eat
            should be the hardest part of dinner.
          </p>

          <button onClick={() => onNavigate("restaurants")}>
            Find something to eat
            <ArrowRight size={15} />
          </button>
        </div>
      </section>

      <section className="featured-offer">
        <div className="featured-offer-mark">
          <Percent size={31} />
        </div>

        <div className="featured-offer-value">
          <span>WELCOME OFFER</span>
          <strong>30%</strong>
          <p>OFF YOUR FIRST ORDER</p>
        </div>

        <div className="featured-offer-copy">
          <span>NEW HERE?</span>

          <h2>
            Start with something
            <br />
            <em>delicious.</em>
          </h2>

          <p>Use FIRST30 at checkout and get 30% off your order, up to ₹150.</p>
        </div>

        <button
          className={
            copiedCode === "FIRST30"
              ? "featured-copy-button copied"
              : "featured-copy-button"
          }
          onClick={() => handleCopy("FIRST30")}
        >
          {copiedCode === "FIRST30" ? (
            <>
              <Check size={15} />
              Copied
            </>
          ) : (
            <>
              FIRST30
              <Copy size={15} />
            </>
          )}
        </button>
      </section>

      <section className="offers-section">
        <div className="offers-section-heading">
          <div>
            <span>AVAILABLE NOW</span>

            <h2>
              Pick your
              <br />
              <em>perk.</em>
            </h2>
          </div>

          <p>
            Copy a promo code and use it during checkout. Offers shown here are
            sample promotions for this frontend project.
          </p>
        </div>

        <div className="offers-grid">
          {offers.map((offer, index) => {
            const Icon = offer.icon;
            const copied = copiedCode === offer.code;

            return (
              <article
                className={
                  offer.featured ? "offer-card featured" : "offer-card"
                }
                key={offer.id}
              >
                <div className="offer-card-top">
                  <span>{String(index + 1).padStart(2, "0")}</span>

                  <div>
                    <Icon size={18} />
                  </div>
                </div>

                <div className="offer-value">{offer.value}</div>

                <h3>{offer.title}</h3>

                <p>{offer.description}</p>

                <div className="offer-meta">
                  <span>{offer.maxDiscount}</span>
                  <span>{offer.minimumOrder}</span>
                </div>

                <button
                  className={copied ? "copied" : ""}
                  onClick={() => handleCopy(offer.code)}
                >
                  <span>{copied ? "COPIED" : offer.code}</span>

                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </article>
            );
          })}
        </div>
      </section>

      <section className="offers-bottom">
        <div>
          <Tag size={22} />
        </div>

        <div>
          <span>FOUND YOUR OFFER?</span>

          <h2>
            Now find your
            <br />
            <em>next meal.</em>
          </h2>
        </div>

        <button onClick={() => onNavigate("restaurants")}>
          Explore restaurants
          <ArrowRight size={15} />
        </button>
      </section>
    </main>
  );
}

export default Offers;
