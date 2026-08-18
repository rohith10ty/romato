import { useMemo, useState } from "react";

import {
  ArrowLeft,
  Bike,
  Clock3,
  Heart,
  MapPin,
  Search,
  ShieldCheck,
  Star,
  Tag,
} from "lucide-react";

import FoodCard from "../components/FoodCard";

import "./RestaurantDetails.css";

function RestaurantDetails({
  restaurant,
  restaurantFoods,
  cart,
  onAddToCart,
  onIncrease,
  onDecrease,
  onNavigate,
}) {
  const [favorite, setFavorite] = useState(false);

  const [search, setSearch] = useState("");

  const [activeCategory, setActiveCategory] = useState("All");

  const categories = useMemo(() => {
    const unique = [...new Set(restaurantFoods.map((food) => food.category))];

    return ["All", ...unique];
  }, [restaurantFoods]);

  const filteredFoods = useMemo(() => {
    return restaurantFoods.filter((food) => {
      const categoryMatch =
        activeCategory === "All" || food.category === activeCategory;

      const searchMatch =
        food.name.toLowerCase().includes(search.toLowerCase()) ||
        food.description.toLowerCase().includes(search.toLowerCase());

      return categoryMatch && searchMatch;
    });
  }, [restaurantFoods, activeCategory, search]);

  const getQuantity = (foodId) => {
    const item = cart.find((cartItem) => cartItem.id === foodId);

    return item ? item.quantity : 0;
  };

  if (!restaurant) {
    return (
      <main className="restaurant-not-found">
        <span>RESTAURANT NOT FOUND</span>

        <h1>
          We couldn't find
          <br />
          <em>that kitchen.</em>
        </h1>

        <button onClick={() => onNavigate("restaurants")}>
          <ArrowLeft size={15} />
          Back to restaurants
        </button>
      </main>
    );
  }

  return (
    <main className="restaurant-details-page">
      <section className="restaurant-details-topbar">
        <button onClick={() => onNavigate("restaurants")}>
          <ArrowLeft size={14} />
          Back to restaurants
        </button>

        <span>ROMATO / HYDERABAD</span>
      </section>

      <section className="restaurant-banner">
        <img src={restaurant.image} alt={restaurant.name} />

        <div className="restaurant-banner-overlay"></div>

        <span className="restaurant-banner-offer">
          <Tag size={13} />
          {restaurant.offer}
        </span>

        <button
          className={favorite ? "details-heart active" : "details-heart"}
          onClick={() => setFavorite((prev) => !prev)}
        >
          <Heart size={18} fill={favorite ? "currentColor" : "none"} />
        </button>

        <div className="restaurant-banner-copy">
          <span>OPEN FOR DELIVERY</span>

          <h1>{restaurant.name}</h1>

          <p>{restaurant.cuisine}</p>
        </div>
      </section>

      <section className="restaurant-info-strip">
        <div>
          <Star size={16} fill="currentColor" />

          <strong>{restaurant.rating}</strong>

          <span>{restaurant.reviews} reviews</span>
        </div>

        <div>
          <Clock3 size={16} />

          <strong>{restaurant.deliveryTime}</strong>

          <span>Delivery time</span>
        </div>

        <div>
          <Bike size={16} />

          <strong>{restaurant.deliveryFee}</strong>

          <span>Delivery fee</span>
        </div>

        <div>
          <MapPin size={16} />

          <strong>Hyderabad</strong>

          <span>Delivery area</span>
        </div>

        <div>
          <ShieldCheck size={16} />

          <strong>₹{restaurant.minimumOrder}</strong>

          <span>Minimum order</span>
        </div>
      </section>

      <section className="restaurant-menu-heading">
        <div>
          <span>FROM THE KITCHEN</span>

          <h2>
            What's on
            <br />
            <em>the menu.</em>
          </h2>
        </div>

        <p>
          Browse popular dishes from {restaurant.name}. Add items directly to
          your ROMATO cart and adjust quantities whenever you like.
        </p>
      </section>

      <section className="restaurant-menu-tools">
        <div className="menu-search">
          <Search size={17} />

          <input
            type="text"
            placeholder="Search this menu..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <div className="menu-category-tabs">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "active" : ""}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      <section className="restaurant-menu-section">
        <div className="menu-results-heading">
          <span>
            {filteredFoods.length}{" "}
            {filteredFoods.length === 1 ? "ITEM" : "ITEMS"}
          </span>

          <h3>Available dishes</h3>
        </div>

        {filteredFoods.length > 0 ? (
          <div className="restaurant-menu-grid">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
                quantity={getQuantity(food.id)}
                onAdd={onAddToCart}
                onIncrease={onIncrease}
                onDecrease={onDecrease}
              />
            ))}
          </div>
        ) : (
          <div className="menu-empty">
            <Search size={28} />

            <h3>No dishes found</h3>

            <p>Try another category or search term.</p>

            <button
              onClick={() => {
                setSearch("");
                setActiveCategory("All");
              }}
            >
              View full menu
            </button>
          </div>
        )}
      </section>

      <section className="restaurant-delivery-note">
        <div>
          <Bike size={23} />
        </div>

        <div>
          <span>DELIVERY PROMISE</span>

          <h2>
            Hot food.
            <br />
            <em>Right on time.</em>
          </h2>
        </div>

        <p>
          Orders from {restaurant.name} are prepared fresh and delivered in
          approximately {restaurant.deliveryTime}.
        </p>
      </section>
    </main>
  );
}

export default RestaurantDetails;
