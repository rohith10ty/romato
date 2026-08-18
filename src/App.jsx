import { useEffect, useState } from "react";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import Offers from "./pages/Offers";
import Orders from "./pages/Orders";

import { foods, restaurants } from "./data/foodData";

import "./App.css";

function App() {
  const getHash = () => window.location.hash.replace("#/", "");

  const getCurrentPage = () => {
    const hash = getHash();

    if (hash.startsWith("restaurant/")) {
      return "restaurant-details";
    }

    return hash || "home";
  };

  const [currentPage, setCurrentPage] = useState(getCurrentPage);

  const [cart, setCart] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("");

  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(getCurrentPage());

      window.scrollTo({
        top: 0,
        left: 0,
      });
    };

    window.addEventListener("hashchange", handleHashChange);

    return () => {
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, []);

  const handleNavigate = (page) => {
    window.location.hash = `/${page}`;

    setCurrentPage(page);

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "smooth",
    });
  };

  const getRestaurantId = () => {
    const hash = getHash();

    if (!hash.startsWith("restaurant/")) {
      return null;
    }

    return Number(hash.replace("restaurant/", ""));
  };

  const selectedRestaurant = restaurants.find(
    (restaurant) => restaurant.id === getRestaurantId(),
  );

  const selectedRestaurantFoods = foods.filter(
    (food) => food.restaurantId === getRestaurantId(),
  );

  const handleAddToCart = (food) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === food.id);

      if (existing) {
        return prev.map((item) =>
          item.id === food.id
            ? {
                ...item,
                quantity: item.quantity + 1,
              }
            : item,
        );
      }

      return [
        ...prev,
        {
          ...food,
          quantity: 1,
        },
      ];
    });
  };

  const handleIncrease = (foodId) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === foodId
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item,
      ),
    );
  };

  const handleDecrease = (foodId) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === foodId
            ? {
                ...item,
                quantity: item.quantity - 1,
              }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemove = (foodId) => {
    setCart((prev) => prev.filter((item) => item.id !== foodId));
  };

  const handlePlaceOrder = (checkoutData) => {
    const orderId = `FST${Date.now().toString().slice(-7)}`;

    const order = {
      orderId,
      items: [...cart],
      createdAt: new Date().toISOString(),
      ...checkoutData,
    };

    setLastOrder(order);

    setCart([]);

    handleNavigate("order-success");
  };

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <Home
            onNavigate={handleNavigate}
            cart={cart}
            onAddToCart={handleAddToCart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );

      case "restaurants":
        return <Restaurants onNavigate={handleNavigate} />;

      case "restaurant-details":
        return (
          <RestaurantDetails
            restaurant={selectedRestaurant}
            restaurantFoods={selectedRestaurantFoods}
            cart={cart}
            onAddToCart={handleAddToCart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onNavigate={handleNavigate}
          />
        );

      case "cart":
        return (
          <Cart
            cart={cart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            onRemove={handleRemove}
            onNavigate={handleNavigate}
          />
        );

      case "checkout":
        return (
          <Checkout
            cart={cart}
            onNavigate={handleNavigate}
            onPlaceOrder={handlePlaceOrder}
          />
        );

      case "order-success":
        return <OrderSuccess order={lastOrder} onNavigate={handleNavigate} />;

      case "offers":
        return <Offers onNavigate={handleNavigate} />;

      case "orders":
        return <Orders order={lastOrder} onNavigate={handleNavigate} />;

      default:
        return (
          <Home
            onNavigate={handleNavigate}
            cart={cart}
            onAddToCart={handleAddToCart}
            onIncrease={handleIncrease}
            onDecrease={handleDecrease}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
          />
        );
    }
  };

  const hideFooter = currentPage === "order-success";

  return (
    <div className="app">
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
      />

      {renderPage()}

      {!hideFooter && <Footer onNavigate={handleNavigate} />}
    </div>
  );
}

export default App;
