import { ArrowUpRight, Globe2, Mail, MapPin } from "lucide-react";

import "./Footer.css";

function Footer({ onNavigate }) {
  return (
    <footer className="food-footer">
      <div className="food-footer-inner">
        <div className="food-footer-main">
          <div className="food-footer-brand">
            <div>
              <span>R</span>

              <strong>
                Roma
                <em>to</em>
              </strong>
            </div>

            <p>Food worth looking forward to, delivered to your door.</p>
          </div>

          <div className="food-footer-links">
            <span>EXPLORE</span>

            <button onClick={() => onNavigate("home")}>Home</button>

            <button onClick={() => onNavigate("restaurants")}>
              Restaurants
            </button>

            <button onClick={() => onNavigate("offers")}>Offers</button>
          </div>

          <div className="food-footer-links">
            <span>YOUR ORDER</span>

            <button onClick={() => onNavigate("cart")}>Cart</button>

            <button onClick={() => onNavigate("orders")}>Orders</button>
          </div>

          <div className="food-footer-contact">
            <span>DELIVERING IN</span>

            <div>
              <MapPin size={14} />
              Hyderabad
            </div>

            <p>More cities coming soon.</p>
          </div>
        </div>

        <div className="food-footer-cta">
          <div>
            <span>HUNGRY ALREADY?</span>

            <h2>
              Your next meal is
              <br />
              <em>a few taps away.</em>
            </h2>
          </div>

          <button onClick={() => onNavigate("restaurants")}>
            Find food
            <ArrowUpRight size={16} />
          </button>
        </div>

        <div className="food-footer-bottom">
          <p>© 2026 Romato. Frontend training project.</p>

          <div>
            <button aria-label="Email">
              <Mail size={14} />
            </button>

            <button aria-label="Website">
              <Globe2 size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
