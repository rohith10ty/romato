import { useState } from "react";

import { Clock3, Heart, Star, Bike, ArrowUpRight } from "lucide-react";

import "./RestaurantCard.css";

function RestaurantCard({ restaurant, onView }) {
  const [favorite, setFavorite] = useState(false);

  return (
    <article className="restaurant-card">
      <div className="restaurant-card-image">
        <img src={restaurant.image} alt={restaurant.name} />

        <span className="restaurant-offer">{restaurant.offer}</span>

        <button
          className={
            favorite ? "restaurant-favorite active" : "restaurant-favorite"
          }
          onClick={() => setFavorite((prev) => !prev)}
        >
          <Heart size={17} fill={favorite ? "currentColor" : "none"} />
        </button>
      </div>

      <div className="restaurant-card-content">
        <div className="restaurant-card-heading">
          <div>
            <h3>{restaurant.name}</h3>

            <p>{restaurant.cuisine}</p>
          </div>

          <span className="restaurant-rating">
            <Star size={12} fill="currentColor" />

            {restaurant.rating}
          </span>
        </div>

        <div className="restaurant-meta">
          <span>
            <Clock3 size={13} />
            {restaurant.deliveryTime}
          </span>

          <span>
            <Bike size={13} />
            {restaurant.deliveryFee}
          </span>

          <span>{restaurant.priceRange}</span>
        </div>

        <button
          className="restaurant-view-button"
          onClick={() => onView(restaurant.id)}
        >
          View menu
          <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default RestaurantCard;
