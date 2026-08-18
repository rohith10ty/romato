import { Search, MapPin } from "lucide-react";

import "./SearchBar.css";

function SearchBar() {
  return (
    <div className="food-search-shell">
      <div className="food-search-location">
        <MapPin size={16} />

        <div>
          <span>Delivering to</span>
          <strong>Hyderabad</strong>
        </div>
      </div>

      <div className="food-search-divider"></div>

      <div className="food-search-input">
        <Search size={18} />

        <input
          type="text"
          placeholder="Search dishes, cuisines or restaurants..."
        />
      </div>

      <button>Search</button>
    </div>
  );
}

export default SearchBar;
