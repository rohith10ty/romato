import { useState } from "react";

import { MapPin, ShoppingBag, Menu, X, ChevronDown, User } from "lucide-react";

import "./Navbar.css";

function Navbar({ currentPage, onNavigate, cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { label: "Home", page: "home" },
    { label: "Restaurants", page: "restaurants" },
    { label: "Offers", page: "offers" },
    { label: "Orders", page: "orders" },
  ];

  const handleNavigation = (page) => {
    onNavigate(page);
    setMobileOpen(false);
  };

  return (
    <header className="food-navbar">
      <div className="food-navbar-inner">
        <button className="food-brand" onClick={() => handleNavigation("home")}>
          <span className="food-brand-mark">R</span>

          <span>
            Roma<span>to</span>
          </span>
        </button>

        <nav className="food-desktop-nav">
          {navItems.map((item) => (
            <button
              key={item.page}
              className={
                currentPage === item.page
                  ? "food-nav-item active"
                  : "food-nav-item"
              }
              onClick={() => handleNavigation(item.page)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="food-navbar-actions">
          <button className="food-location">
            <MapPin size={15} />
            Hyderabad
            <ChevronDown size={13} />
          </button>

          <button
            className="food-cart-button"
            onClick={() => handleNavigation("cart")}
          >
            <ShoppingBag size={18} />

            <span>{cartCount}</span>
          </button>

          <button className="food-profile-button">
            <User size={17} />
          </button>

          <button
            className="food-mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      <div
        className={`food-mobile-nav ${
          mobileOpen ? "food-mobile-nav-open" : ""
        }`}
      >
        {navItems.map((item) => (
          <button key={item.page} onClick={() => handleNavigation(item.page)}>
            {item.label}
          </button>
        ))}

        <button onClick={() => handleNavigation("cart")}>
          Cart ({cartCount})
        </button>
      </div>
    </header>
  );
}

export default Navbar;
