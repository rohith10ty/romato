export const categories = [
  {
    id: 1,
    name: "Biryani",
    emoji: "🍛",
    count: 42,
  },
  {
    id: 2,
    name: "Pizza",
    emoji: "🍕",
    count: 28,
  },
  {
    id: 3,
    name: "Burgers",
    emoji: "🍔",
    count: 31,
  },
  {
    id: 4,
    name: "Indian",
    emoji: "🍲",
    count: 64,
  },
  {
    id: 5,
    name: "Chinese",
    emoji: "🥡",
    count: 36,
  },
  {
    id: 6,
    name: "Desserts",
    emoji: "🍰",
    count: 22,
  },
  {
    id: 7,
    name: "Healthy",
    emoji: "🥗",
    count: 18,
  },
  {
    id: 8,
    name: "South Indian",
    emoji: "🥘",
    count: 47,
  },
];

export const restaurants = [
  {
    id: 1,
    name: "Nawaab's Table",
    cuisine: "Biryani · Mughlai · North Indian",
    rating: 4.8,
    reviews: "2.4K",
    deliveryTime: "25–30 min",
    deliveryFee: "₹29",
    priceRange: "₹₹",
    featured: true,
    offer: "20% OFF",
    minimumOrder: 199,
    image:
      "https://images.pexels.com/photos/28674660/pexels-photo-28674660.jpeg?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 2,
    name: "Casa Napoli",
    cuisine: "Italian · Pizza · Pasta",
    rating: 4.7,
    reviews: "1.8K",
    deliveryTime: "30–35 min",
    deliveryFee: "₹39",
    priceRange: "₹₹₹",
    featured: true,
    offer: "FREE DELIVERY",
    minimumOrder: 299,
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 3,
    name: "The Green Fork",
    cuisine: "Healthy · Salads · Bowls",
    rating: 4.9,
    reviews: "1.2K",
    deliveryTime: "20–25 min",
    deliveryFee: "₹25",
    priceRange: "₹₹",
    featured: false,
    offer: "15% OFF",
    minimumOrder: 199,
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 4,
    name: "Bombay Street Co.",
    cuisine: "Street Food · Indian · Snacks",
    rating: 4.6,
    reviews: "3.1K",
    deliveryTime: "20–30 min",
    deliveryFee: "₹19",
    priceRange: "₹",
    featured: false,
    offer: "₹100 OFF",
    minimumOrder: 149,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 5,
    name: "Spice Route",
    cuisine: "South Indian · Andhra · Breakfast",
    rating: 4.8,
    reviews: "2.7K",
    deliveryTime: "25–30 min",
    deliveryFee: "₹24",
    priceRange: "₹₹",
    featured: true,
    offer: "25% OFF",
    minimumOrder: 179,
    image:
      "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=1600&q=85",
  },
  {
    id: 6,
    name: "Burger District",
    cuisine: "Burgers · American · Fast Food",
    rating: 4.7,
    reviews: "1.9K",
    deliveryTime: "20–25 min",
    deliveryFee: "₹29",
    priceRange: "₹₹",
    featured: false,
    offer: "BUY 1 GET 1",
    minimumOrder: 199,
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1600&q=85",
  },
];

export const foods = [
  {
    id: 1,
    restaurantId: 1,
    name: "Hyderabadi Dum Biryani",
    restaurant: "Nawaab's Table",
    description:
      "Slow-cooked basmati rice layered with aromatic spices and tender chicken.",
    price: 329,
    rating: 4.9,
    veg: false,
    category: "Biryani",
    image:
      "https://images.pexels.com/photos/16020573/pexels-photo-16020573.jpeg?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Chicken Tikka Platter",
    restaurant: "Nawaab's Table",
    description:
      "Char-grilled chicken tikka served with mint chutney, onions and lemon.",
    price: 349,
    rating: 4.8,
    veg: false,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 3,
    restaurantId: 1,
    name: "Paneer Malai Tikka",
    restaurant: "Nawaab's Table",
    description:
      "Soft paneer cubes marinated in cream, spices and herbs, grilled until smoky.",
    price: 289,
    rating: 4.7,
    veg: true,
    category: "Starters",
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 4,
    restaurantId: 2,
    name: "Truffle Margherita",
    restaurant: "Casa Napoli",
    description:
      "Wood-fired pizza with tomato, mozzarella, basil and aromatic truffle oil.",
    price: 389,
    rating: 4.8,
    veg: true,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 5,
    restaurantId: 2,
    name: "Creamy Alfredo Pasta",
    restaurant: "Casa Napoli",
    description:
      "Fettuccine tossed in parmesan cream sauce with herbs, garlic and pepper.",
    price: 359,
    rating: 4.7,
    veg: true,
    category: "Pasta",
    image:
      "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 6,
    restaurantId: 2,
    name: "Spicy Chicken Pizza",
    restaurant: "Casa Napoli",
    description:
      "Wood-fired pizza topped with spicy chicken, mozzarella and roasted peppers.",
    price: 449,
    rating: 4.8,
    veg: false,
    category: "Pizza",
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 7,
    restaurantId: 3,
    name: "Avocado Power Bowl",
    restaurant: "The Green Fork",
    description:
      "Avocado, quinoa, roasted vegetables, greens and sesame dressing.",
    price: 289,
    rating: 4.9,
    veg: true,
    category: "Bowls",
    image:
      "https://images.pexels.com/photos/38706556/pexels-photo-38706556.jpeg?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 8,
    restaurantId: 3,
    name: "Mediterranean Salad",
    restaurant: "The Green Fork",
    description:
      "Fresh greens, olives, cucumber, tomato, feta and lemon herb dressing.",
    price: 259,
    rating: 4.8,
    veg: true,
    category: "Salads",
    image:
      "https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 9,
    restaurantId: 3,
    name: "Grilled Chicken Bowl",
    restaurant: "The Green Fork",
    description:
      "Grilled chicken, brown rice, vegetables and house-made herb dressing.",
    price: 329,
    rating: 4.8,
    veg: false,
    category: "Bowls",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 10,
    restaurantId: 4,
    name: "Mumbai Vada Pav",
    restaurant: "Bombay Street Co.",
    description:
      "Crispy potato fritter, chutneys and green chilli inside a buttered pav.",
    price: 129,
    rating: 4.7,
    veg: true,
    category: "Street Food",
    image:
      "https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 11,
    restaurantId: 4,
    name: "Loaded Pav Bhaji",
    restaurant: "Bombay Street Co.",
    description:
      "Spiced mashed vegetables served with buttered pav, onions and lemon.",
    price: 189,
    rating: 4.7,
    veg: true,
    category: "Street Food",
    image:
      "https://images.pexels.com/photos/7625089/pexels-photo-7625089.jpeg?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 12,
    restaurantId: 4,
    name: "Cheese Masala Toast",
    restaurant: "Bombay Street Co.",
    description:
      "Mumbai-style toasted sandwich loaded with vegetables, masala and cheese.",
    price: 169,
    rating: 4.6,
    veg: true,
    category: "Snacks",
    image:
      "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 13,
    restaurantId: 5,
    name: "Andhra Meals",
    restaurant: "Spice Route",
    description:
      "Traditional Andhra meal with rice, dal, curry, rasam, curd and pickle.",
    price: 249,
    rating: 4.8,
    veg: true,
    category: "Meals",
    image:
      "https://images.pexels.com/photos/13243817/pexels-photo-13243817.jpeg?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 14,
    restaurantId: 5,
    name: "Masala Dosa",
    restaurant: "Spice Route",
    description:
      "Crispy dosa filled with spiced potato masala, served with chutney and sambar.",
    price: 149,
    rating: 4.9,
    veg: true,
    category: "Breakfast",
    image:
      "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 15,
    restaurantId: 5,
    name: "Chicken Andhra Curry",
    restaurant: "Spice Route",
    description:
      "Fiery Andhra-style chicken curry cooked with curry leaves and roasted spices.",
    price: 319,
    rating: 4.8,
    veg: false,
    category: "Main Course",
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=1000&q=85",
  },

  {
    id: 16,
    restaurantId: 6,
    name: "Double Smash Burger",
    restaurant: "Burger District",
    description:
      "Double grilled patties, cheddar, caramelised onions and house sauce.",
    price: 319,
    rating: 4.7,
    veg: false,
    category: "Burgers",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 17,
    restaurantId: 6,
    name: "Crispy Chicken Burger",
    restaurant: "Burger District",
    description:
      "Crispy chicken fillet with lettuce, pickles, cheese and smoky mayo.",
    price: 289,
    rating: 4.8,
    veg: false,
    category: "Burgers",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=1000&q=85",
  },
  {
    id: 18,
    restaurantId: 6,
    name: "Loaded Fries",
    restaurant: "Burger District",
    description:
      "Crispy fries topped with cheese sauce, jalapeños and house seasoning.",
    price: 179,
    rating: 4.6,
    veg: true,
    category: "Sides",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=1000&q=85",
  },
];
