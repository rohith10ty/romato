import "./CategoryCard.css";

function CategoryCard({ category, active, onClick }) {
  return (
    <button
      className={active ? "category-card active" : "category-card"}
      onClick={() => onClick(category.name)}
    >
      <div className="category-emoji">{category.emoji}</div>

      <div>
        <strong>{category.name}</strong>

        <span>{category.count} places</span>
      </div>
    </button>
  );
}

export default CategoryCard;
