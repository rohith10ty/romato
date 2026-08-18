import { Minus, Plus, Star } from "lucide-react";

import "./FoodCard.css";

function FoodCard({ food, quantity, onAdd, onIncrease, onDecrease }) {
  return (
    <article className="food-card">
      <div className="food-card-image">
        <img src={food.image} alt={food.name} />

        <div className={food.veg ? "food-type veg" : "food-type nonveg"}>
          <span></span>
        </div>
      </div>

      <div className="food-card-content">
        <span className="food-restaurant-name">{food.restaurant}</span>

        <h3>{food.name}</h3>

        <p>{food.description}</p>

        <div className="food-card-rating">
          <Star size={12} fill="currentColor" />

          {food.rating}
        </div>

        <div className="food-card-bottom">
          <strong>₹{food.price}</strong>

          {quantity > 0 ? (
            <div className="food-quantity">
              <button onClick={() => onDecrease(food.id)}>
                <Minus size={14} />
              </button>

              <span>{quantity}</span>

              <button onClick={() => onIncrease(food.id)}>
                <Plus size={14} />
              </button>
            </div>
          ) : (
            <button className="food-add-button" onClick={() => onAdd(food)}>
              <Plus size={14} />
              Add
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default FoodCard;
