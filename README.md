# 🍽️ ROMATO — Food Delivery App

Romato is a modern and responsive food delivery web application built using **React, Vite, Tailwind CSS, and JavaScript**.

The project provides a complete food-ordering UI experience where users can explore restaurants, browse menus, add food items to their cart, manage quantities, proceed through checkout, and view an order confirmation.

The application is designed with a clean, modern interface and reusable React components while remaining responsive across mobile, tablet, laptop, and desktop devices.

---

## ✨ Features

### 🏠 Home Page

- Modern responsive landing page
- Sticky navigation bar
- Location selector
- Restaurant and food search
- Food categories
- Popular restaurants
- Recommended dishes
- Promotional offers
- Responsive footer

### 🍴 Restaurant Listings

- Browse available restaurants
- Restaurant cards with images
- Cuisine information
- Ratings
- Delivery time
- Delivery fee
- Price range
- Favorite restaurant button
- Search restaurants
- Category and filter options

### 🏪 Restaurant Details

- Restaurant banner and information
- Rating and reviews
- Delivery information
- Menu categories
- Food menu items
- Veg / Non-veg indicators
- Add-to-cart functionality

### 🍕 Food Items

Each food item includes:

- Food image
- Food name
- Description
- Price
- Rating
- Veg / Non-veg indicator
- Quantity controls
- Add to Cart button

### 🛒 Shopping Cart

- View selected food items
- Increase item quantity
- Decrease item quantity
- Remove items
- Dynamic cart count
- Subtotal calculation
- Delivery fee
- Taxes
- Total order amount
- Proceed to Checkout

### 💳 Checkout

- Delivery address
- Contact information
- Order summary
- Payment method selection
- Promo code UI
- Price breakdown
- Place Order functionality

### ✅ Order Confirmation

- Order success message
- Order ID
- Estimated delivery time
- Ordered items
- Total amount
- Track Order button
- Back to Home button

---

## 🛠️ Technology Stack

- **React.js**
- **Vite**
- **JavaScript (ES6+)**
- **Tailwind CSS**
- **Lucide React**
- **React Icons**
- **Git**
- **GitHub**

---

## ⚛️ React Concepts Used

The application demonstrates several important React concepts:

- Functional Components
- Reusable Components
- Props
- `useState`
- `useEffect`
- Event Handling
- Conditional Rendering
- Array `.map()`
- Cart State Management
- Dynamic Calculations
- Component-based architecture

---

## 🧩 Reusable Components

The project uses reusable components such as:

```text
Navbar
SearchBar
CategoryCard
RestaurantCard
FoodCard
CartItem
OrderSummary
Footer
```

This helps reduce repeated code and keeps the application easier to maintain.

---

## 📱 Responsive Design

Romato is designed to work across multiple screen sizes:

| Device  | Screen Size |
| ------- | ----------- |
| Mobile  | 320px+      |
| Tablet  | 768px+      |
| Laptop  | 1024px+     |
| Desktop | 1440px+     |

Layouts, cards, navigation, forms, restaurant listings, cart sections, and checkout screens adapt according to the available screen size.

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project

```bash
cd food-delivery-app
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

The application will run locally using the URL displayed by Vite, typically:

```text
http://localhost:5173
```

---

## 📦 Production Build

To create a production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

---

## 📂 Project Structure

```text
food-delivery-app/
│
├── public/
│
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── SearchBar.jsx
│   │   ├── CategoryCard.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── FoodCard.jsx
│   │   ├── CartItem.jsx
│   │   ├── OrderSummary.jsx
│   │   └── Footer.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Restaurants.jsx
│   │   ├── RestaurantDetails.jsx
│   │   ├── Cart.jsx
│   │   ├── Checkout.jsx
│   │   └── OrderConfirmation.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎨 UI / UX

The Romato interface focuses on:

- Clean typography
- Minimal color usage
- Spacious layouts
- Modern restaurant cards
- Food-focused imagery
- Consistent buttons and controls
- Smooth hover interactions
- Clear visual hierarchy
- Easy navigation
- Mobile-friendly layouts

---

## 🔄 User Flow

```text
Home
  ↓
Browse Restaurants
  ↓
Restaurant Details
  ↓
Choose Food
  ↓
Add to Cart
  ↓
Manage Cart
  ↓
Checkout
  ↓
Place Order
  ↓
Order Confirmation
```

---

## 🌐 Deployment

The application can be deployed using:

- Netlify
- Vercel

### Live Demo

```text
Add your deployed website URL here
```

### GitHub Repository

```text
Add your GitHub repository URL here
```

---

## 📌 Future Improvements

Possible future enhancements include:

- User authentication
- Backend integration
- Real restaurant API
- Online payment gateway
- User profiles
- Saved delivery addresses
- Restaurant favorites
- Food wishlist
- Order history
- Real-time order tracking
- Dark mode
- Toast notifications
- Skeleton loading states
- Database integration

---

## 👨‍💻 Developer

**Rohith Naidu**

MERN Stack Developer

---

## 📄 License

This project was created as part of frontend development training and is intended for educational and portfolio purposes.
