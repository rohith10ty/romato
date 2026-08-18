import { ArrowRight, ArrowUpRight, Clock3, Sparkles, Star } from "lucide-react";

import SearchBar from "../components/SearchBar";
import CategoryCard from "../components/CategoryCard";
import RestaurantCard from "../components/RestaurantCard";
import FoodCard from "../components/FoodCard";

import { categories, foods, restaurants } from "../data/foodData";

import "./Home.css";

function Home({
  onNavigate,
  cart,
  onAddToCart,
  onIncrease,
  onDecrease,
  selectedCategory,
  setSelectedCategory,
}) {
  const getQuantity = (foodId) => {
    const item = cart.find((cartItem) => cartItem.id === foodId);

    return item ? item.quantity : 0;
  };

  const handleRestaurantView = (restaurantId) => {
    window.location.hash = `/restaurant/${restaurantId}`;
  };

  return (
    <main className="food-home">
      <section className="food-hero">
        <div className="food-hero-grid"></div>

        <div className="food-hero-copy">
          <div className="food-hero-badge">
            <Sparkles size={14} />
            Fresh picks near you
          </div>

          <h1>
            Good food,
            <br />
            delivered
            <br />
            <em>beautifully.</em>
          </h1>

          <p>
            Discover restaurants, local favourites and dishes worth ordering
            again — all in one place.
          </p>

          <SearchBar />

          <div className="food-hero-meta">
            <span>
              <Clock3 size={14} />
              25–35 min avg delivery
            </span>

            <span>
              <Star size={14} fill="currentColor" />
              4.7 average rating
            </span>
          </div>
        </div>

        <div className="food-hero-art">
          <div className="food-hero-orange-circle"></div>

          <div className="food-plate">
            <div className="food-plate-inner">
              <span className="food-leaf one"></span>
              <span className="food-leaf two"></span>
              <span className="food-tomato one"></span>
              <span className="food-tomato two"></span>
              <span className="food-cheese"></span>
            </div>
          </div>

          <div className="food-floating-card food-floating-card-rating">
            <span>Popular today</span>

            <strong>4.9 ★</strong>
          </div>

          <div className="food-floating-card food-floating-card-delivery">
            <span>Fast delivery</span>

            <strong>28 min</strong>
          </div>
        </div>
      </section>

      <section className="food-category-section">
        <SectionHeading
          eyebrow="WHAT ARE YOU CRAVING?"
          title="Pick a"
          accent="category."
          action="View all"
        />

        <div className="food-category-grid">
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              active={selectedCategory === category.name}
              onClick={setSelectedCategory}
            />
          ))}
        </div>
      </section>

      <section className="food-restaurants-section">
        <SectionHeading
          eyebrow="POPULAR NEAR YOU"
          title="Restaurants people"
          accent="love."
          action="See all restaurants"
          onAction={() => onNavigate("restaurants")}
        />

        <div className="food-restaurants-grid">
          {restaurants.map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
              onView={handleRestaurantView}
            />
          ))}
        </div>
      </section>

      <section className="food-promo-section">
        <div className="food-promo-copy">
          <span>ROMA FIRST</span>

          <h2>
            Your first order
            <br />
            tastes
            <em> better.</em>
          </h2>

          <p>
            Get 30% off your first ROMATO order up to ₹150. Use the code at
            checkout.
          </p>

          <div>
            <strong>FIRST30</strong>

            <button onClick={() => onNavigate("restaurants")}>
              Order now
              <ArrowUpRight size={15} />
            </button>
          </div>
        </div>

        <div className="food-promo-art">
          <span className="promo-ring ring-one"></span>
          <span className="promo-ring ring-two"></span>

          <div className="promo-discount">
            <small>UP TO</small>
            <strong>30%</strong>
            <span>OFF</span>
          </div>
        </div>
      </section>

      <section className="food-recommended-section">
        <SectionHeading
          eyebrow="HANDPICKED FOR YOU"
          title="Worth adding"
          accent="to cart."
          action="Explore menu"
          onAction={() => onNavigate("restaurants")}
        />

        <div className="recommended-food-grid">
          {foods.slice(0, 4).map((food) => (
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
      </section>

      <section className="food-home-intro">
        <div>
          <span>01</span>
          <small>DISCOVER</small>
        </div>

        <h2>
          Your cravings,
          <br />
          <em>sorted.</em>
        </h2>

        <div>
          <p>
            Browse food by category, explore popular restaurants, discover
            recommendations and build your order without leaving the flow.
          </p>

          <button onClick={() => onNavigate("restaurants")}>
            Explore restaurants
            <ArrowUpRight size={15} />
          </button>
        </div>
      </section>
    </main>
  );
}

function SectionHeading({ eyebrow, title, accent, action, onAction }) {
  return (
    <div className="food-section-heading">
      <div>
        <span>{eyebrow}</span>

        <h2>
          {title}
          <br />
          <em>{accent}</em>
        </h2>
      </div>

      {action && (
        <button onClick={onAction}>
          {action}

          <ArrowRight size={15} />
        </button>
      )}
    </div>
  );
}

export default Home;
