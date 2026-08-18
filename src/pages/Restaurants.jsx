import { useMemo, useState } from "react";

import {
  ArrowLeft,
  Search,
  SlidersHorizontal,
  RotateCcw,
  Clock3,
  Bike,
  Star,
  SearchX,
} from "lucide-react";

import RestaurantCard from "../components/RestaurantCard";

import { restaurants } from "../data/foodData";

import "./Restaurants.css";

const cuisineFilters = ["All", "Biryani", "Italian", "Healthy", "Indian"];

const deliveryFilters = [
  "Any time",
  "Under 25 min",
  "Under 30 min",
  "Under 35 min",
];

const feeFilters = ["Any fee", "Under ₹25", "Under ₹40"];

const ratingFilters = ["Any rating", "4.5+", "4.7+", "4.8+"];

function Restaurants({ onNavigate }) {
  const [search, setSearch] = useState("");

  const [cuisine, setCuisine] = useState("All");

  const [deliveryTime, setDeliveryTime] = useState("Any time");

  const [deliveryFee, setDeliveryFee] = useState("Any fee");

  const [rating, setRating] = useState("Any rating");

  const getMaxDeliveryTime = (value) => {
    const numbers = value.match(/\d+/g);

    if (!numbers) {
      return 999;
    }

    return Number(numbers[numbers.length - 1]);
  };

  const getDeliveryFee = (value) => {
    const number = value.match(/\d+/);

    return number ? Number(number[0]) : 0;
  };

  const filteredRestaurants = useMemo(() => {
    return restaurants.filter((restaurant) => {
      const searchMatch =
        restaurant.name.toLowerCase().includes(search.toLowerCase()) ||
        restaurant.cuisine.toLowerCase().includes(search.toLowerCase());

      const cuisineMatch =
        cuisine === "All" ||
        restaurant.cuisine.toLowerCase().includes(cuisine.toLowerCase());

      const maxTime = getMaxDeliveryTime(restaurant.deliveryTime);

      let deliveryMatch = true;

      if (deliveryTime === "Under 25 min") {
        deliveryMatch = maxTime <= 25;
      }

      if (deliveryTime === "Under 30 min") {
        deliveryMatch = maxTime <= 30;
      }

      if (deliveryTime === "Under 35 min") {
        deliveryMatch = maxTime <= 35;
      }

      const fee = getDeliveryFee(restaurant.deliveryFee);

      let feeMatch = true;

      if (deliveryFee === "Under ₹25") {
        feeMatch = fee <= 25;
      }

      if (deliveryFee === "Under ₹40") {
        feeMatch = fee <= 40;
      }

      let ratingMatch = true;

      if (rating === "4.5+") {
        ratingMatch = restaurant.rating >= 4.5;
      }

      if (rating === "4.7+") {
        ratingMatch = restaurant.rating >= 4.7;
      }

      if (rating === "4.8+") {
        ratingMatch = restaurant.rating >= 4.8;
      }

      return (
        searchMatch && cuisineMatch && deliveryMatch && feeMatch && ratingMatch
      );
    });
  }, [search, cuisine, deliveryTime, deliveryFee, rating]);

  const resetFilters = () => {
    setSearch("");
    setCuisine("All");
    setDeliveryTime("Any time");
    setDeliveryFee("Any fee");
    setRating("Any rating");
  };

  const handleRestaurantView = (restaurantId) => {
    window.location.hash = `/restaurant/${restaurantId}`;
  };

  return (
    <main className="restaurants-page">
      <section className="restaurants-hero">
        <div>
          <button
            className="restaurants-back"
            onClick={() => onNavigate("home")}
          >
            <ArrowLeft size={14} />
            Home
          </button>

          <span className="restaurants-eyebrow">DISCOVER RESTAURANTS</span>

          <h1>
            Find food
            <br />
            worth
            <em> ordering.</em>
          </h1>
        </div>

        <div className="restaurants-hero-copy">
          <p>
            Explore nearby restaurants, compare delivery times and discover
            something new for your next meal.
          </p>

          <div className="restaurants-summary">
            <div>
              <strong>{restaurants.length}</strong>

              <span>Restaurants</span>
            </div>

            <div>
              <strong>4.8</strong>

              <span>Avg rating</span>
            </div>

            <div>
              <strong>28 min</strong>

              <span>Avg delivery</span>
            </div>
          </div>
        </div>
      </section>

      <section className="restaurant-search-section">
        <div className="restaurant-search-input">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search restaurants or cuisines..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        <button className="restaurant-reset-top" onClick={resetFilters}>
          <RotateCcw size={14} />
          Reset
        </button>
      </section>

      <section className="restaurant-cuisine-tabs">
        {cuisineFilters.map((item) => (
          <button
            key={item}
            className={cuisine === item ? "active" : ""}
            onClick={() => setCuisine(item)}
          >
            {item}
          </button>
        ))}
      </section>

      <section className="restaurant-filter-panel">
        <div className="restaurant-filter-heading">
          <SlidersHorizontal size={17} />

          <div>
            <strong>Refine results</strong>

            <span>Narrow down your choices</span>
          </div>
        </div>

        <FilterSelect
          icon={<Clock3 size={14} />}
          label="Delivery time"
          value={deliveryTime}
          onChange={setDeliveryTime}
          options={deliveryFilters}
        />

        <FilterSelect
          icon={<Bike size={14} />}
          label="Delivery fee"
          value={deliveryFee}
          onChange={setDeliveryFee}
          options={feeFilters}
        />

        <FilterSelect
          icon={<Star size={14} />}
          label="Rating"
          value={rating}
          onChange={setRating}
          options={ratingFilters}
        />

        <button className="restaurant-filter-reset" onClick={resetFilters}>
          Reset all
        </button>
      </section>

      <section className="restaurant-results">
        <div className="restaurant-results-heading">
          <div>
            <span>AVAILABLE NOW</span>

            <h2>Restaurants near you</h2>
          </div>

          <p>
            {filteredRestaurants.length}{" "}
            {filteredRestaurants.length === 1 ? "result" : "results"}
          </p>
        </div>

        {filteredRestaurants.length > 0 ? (
          <div className="restaurant-listing-grid">
            {filteredRestaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onView={handleRestaurantView}
              />
            ))}
          </div>
        ) : (
          <div className="restaurant-empty-state">
            <div>
              <SearchX size={34} />
            </div>

            <span>NO MATCHES</span>

            <h2>
              Nothing fits
              <br />
              <em>this search.</em>
            </h2>

            <p>
              Try changing your cuisine, delivery time, rating or search query.
            </p>

            <button onClick={resetFilters}>Reset filters</button>
          </div>
        )}
      </section>
    </main>
  );
}

function FilterSelect({ icon, label, value, onChange, options }) {
  return (
    <label className="restaurant-filter-select">
      <span>
        {icon}
        {label}
      </span>

      <select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export default Restaurants;
