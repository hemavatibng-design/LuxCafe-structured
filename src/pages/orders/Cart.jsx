
import React, { useEffect, useState } from "react";
import {
  ShoppingCart,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle,
  AlertCircle,
  ShoppingBag,
} from "lucide-react";

import "../../assets/styles/Cart.css";


const products = [
  {
    id: 1,
    name: "Cappuccino",
    category: "Coffee",
    price: 180,
    description: "Rich espresso blended with steamed milk.",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=700",
    available: true,
  },
  {
    id: 2,
    name: "Cold Coffee",
    category: "Coffee",
    price: 150,
    description: "Chilled coffee with a smooth creamy finish.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    available: true,
  },
  {
    id: 3,
    name: "Chocolate Cake",
    category: "Desserts",
    price: 220,
    description: "Soft chocolate cake with rich chocolate layers.",
    image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",
    available: true,
  },
  {
    id: 4,
    name: "Veg Burger",
    category: "Snacks",
    price: 130,
    description: "Fresh vegetable patty with delicious sauces.",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700",
    available: true,
  },
  {
    id: 5,
    name: "Croissant",
    category: "Snacks",
    price: 120,
    description: "Buttery, flaky and freshly baked croissant.",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=700",
    available: true,
  },
  {
    id: 6,
    name: "Chocolate Milkshake",
    category: "Drinks",
    price: 190,
    description: "Thick chocolate milkshake topped with cream.",
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=700",
    available: true,
  },
  {
    id: 7,
    name: "Espresso",
    category: "Coffee",
    price: 100,
    description: "Strong and aromatic freshly brewed espresso.",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=700",
    available: true,
  },
  {
    id: 8,
    name: "Latte",
    category: "Coffee",
    price: 170,
    description: "Smooth espresso with creamy steamed milk.",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",
    available: true,
  },
  {
    id: 9,
    name: "Blueberry Cheesecake",
    category: "Desserts",
    price: 250,
    description: "Creamy cheesecake topped with fresh blueberries.",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?w=700",
    available: true,
  },
  {
    id: 10,
    name: "Red Velvet Cake",
    category: "Desserts",
    price: 230,
    description: "Soft red velvet cake with cream cheese frosting.",
    image: "https://images.unsplash.com/photo-1586788680434-30d324b2d46f?w=700",
    available: true,
  },
  {
    id: 11,
    name: "French Fries",
    category: "Snacks",
    price: 110,
    description: "Crispy golden fries seasoned with herbs.",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",
    available: true,
  },
  {
    id: 12,
    name: "Margherita Pizza",
    category: "Snacks",
    price: 280,
    description: "Classic pizza topped with cheese and basil.",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700",
    available: true,
  },
  {
    id: 13,
    name: "Paneer Sandwich",
    category: "Snacks",
    price: 160,
    description: "Grilled sandwich filled with spicy paneer.",
    image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",
    available: true,
  },
  {
    id: 14,
    name: "Strawberry Milkshake",
    category: "Drinks",
    price: 180,
    description: "Refreshing strawberry milkshake with creamy texture.",
    image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=700",
    available: true,
  },
  {
    id: 15,
    name: "Fresh Orange Juice",
    category: "Drinks",
    price: 120,
    description: "Freshly squeezed orange juice.",
    image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=700",
    available: true,
  },
  {
    id: 16,
    name: "Mojito",
    category: "Drinks",
    price: 140,
    description: "Refreshing mint and lemon cooler.",
    image: "https://images.unsplash.com/photo-1551538827-9c037cb4f32a?w=700",
    available: true,
  },
];

const categories = ["All", "Coffee", "Desserts", "Snacks", "Drinks"];


function AddToCart() {
  // Each user gets a separate cart.
  // Your login page should save the logged-in user's ID as luxCafeUser.
  const userId = localStorage.getItem("luxCafeUser") || "guest";
  const cartStorageKey = `luxCafeCart_${userId}`;

  const [selectedCategory, setSelectedCategory] = useState("All");

  const [cart, setCart] = useState(() => {
    try {
      const savedCart = localStorage.getItem(cartStorageKey);
      return savedCart ? JSON.parse(savedCart) : [];
    } catch {
      return [];
    }
  });

  const [message, setMessage] = useState(null);

  // Save cart whenever it changes.
  useEffect(() => {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  }, [cart, cartStorageKey]);

  // Show success or error messages.
  const showMessage = (text, type = "success") => {
    setMessage({ text, type });

    window.setTimeout(() => {
      setMessage(null);
    }, 3000);
  };

  // Filter products by category.
  const filteredProducts =
    selectedCategory === "All"
      ? products
      : products.filter(
          (product) => product.category === selectedCategory
        );

  // Add product to cart with duplicate checking.
  const addToCart = (product) => {
    if (!product.available) {
      showMessage("Sorry, this product is currently unavailable.", "error");
      return;
    }

    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      setCart((previousCart) =>
        previousCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );

      showMessage(`${product.name} quantity increased.`);
    } else {
      setCart((previousCart) => [
        ...previousCart,
        {
          ...product,
          priceAtAdd: product.price,
          quantity: 1,
        },
      ]);

      showMessage(`${product.name} added to your cart.`);
    }
  };

  // Update quantity.
  const updateQuantity = (id, change) => {
    setCart((previousCart) =>
      previousCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  // Remove one item from cart.
  const removeItem = (id) => {
    const item = cart.find((product) => product.id === id);

    setCart((previousCart) =>
      previousCart.filter((product) => product.id !== id)
    );

    if (item) {
      showMessage(`${item.name} removed from your cart.`, "error");
    }
  };

  // Clear all cart items.
  const clearCart = () => {
    if (cart.length === 0) return;

    const confirmClear = window.confirm(
      "Are you sure you want to clear your cart?"
    );

    if (confirmClear) {
      setCart([]);
      showMessage("Your cart has been cleared.");
    }
  };

  // Cart calculations use the saved price snapshot.
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.priceAtAdd * item.quantity,
    0
  );

  const delivery = cart.length > 0 ? 30 : 0;
  const grandTotal = subtotal + delivery;

  // Demo checkout.
  const handleCheckout = () => {
    if (cart.length === 0) {
      showMessage("Your cart is empty.", "error");
      return;
    }

    alert(
      `Thank you for choosing LUXMOR CAFÉ!\n\nItems: ${totalItems}\nSubtotal: ₹${subtotal}\nDelivery: ₹${delivery}\nGrand Total: ₹${grandTotal}\n\nThis is a demo checkout.`
    );
  };

  return (
    <div className="cafe-page">
      {/* NAVBAR */}
      <nav className="navbar">
        <h1>
          LUXMOR <span>CAFÉ</span>
        </h1>

        <button
          className="cart-heading"
          onClick={() =>
            document
              .getElementById("your-cart")
              ?.scrollIntoView({ behavior: "smooth" })
          }
        >
          <ShoppingCart size={17} />
          Your Cart ({totalItems})
        </button>
      </nav>

      {/* HERO SECTION */}
      <section className="welcome">
        <p>WELCOME TO LUXMOR CAFÉ</p>
        <h2>Discover Your Taste</h2>
        <span>Freshly prepared. Beautifully served.</span>
      </section>

      {/* NOTIFICATION */}
      {message && (
        <div className={`cart-message ${message.type}`}>
          {message.type === "success" ? (
            <CheckCircle size={18} />
          ) : (
            <AlertCircle size={18} />
          )}

          <span>{message.text}</span>

          <button
            type="button"
            onClick={() => setMessage(null)}
            aria-label="Close message"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* MAIN CONTENT */}
      <main className="main-content">
        {/* MENU SECTION */}
        <section className="menu-section">
          <div className="section-label">OUR SELECTION</div>
          <h2>Explore Our Menu</h2>

          {/* CATEGORY FILTER */}
          <div className="categories">
            {categories.map((category) => (
              <button
                key={category}
                className={
                  selectedCategory === category ? "active" : ""
                }
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          {/* PRODUCT CARDS */}
          <div className="product-grid">
            {filteredProducts.map((product) => (
              <article className="product-card" key={product.id}>
                <div className="product-image">
                  <img src={product.image} alt={product.name} />

                  <span className="product-category">
                    {product.category}
                  </span>
                </div>

                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p>{product.description}</p>

                  <div className="availability-status">
                    <span
                      className={
                        product.available ? "available" : "unavailable"
                      }
                    >
                      {product.available ? "Available" : "Unavailable"}
                    </span>
                  </div>

                  <div className="product-bottom">
                    <strong>₹{product.price}</strong>

                    <button
                      type="button"
                      onClick={() => addToCart(product)}
                      disabled={!product.available}
                    >
                      <Plus size={14} />
                      Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CART SECTION */}
        <aside className="cart-section" id="your-cart">
          <div className="cart-title-row">
            <h2>
              <ShoppingBag size={23} />
              Your Cart
            </h2>

            {cart.length > 0 && (
              <button
                className="clear-cart-btn"
                type="button"
                onClick={clearCart}
              >
                Clear All
              </button>
            )}
          </div>

          <div className="cart-count">
            {totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"} IN YOUR BAG
          </div>

          {/* EMPTY CART */}
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingCart size={42} strokeWidth={1.2} />
              <p>Your cart is empty</p>
              <span>Add something delicious to get started.</span>
                <button
                  type="button"
                  className="continue-shopping"
                  onClick={() =>
                    document
                      .querySelector(".menu-section")
                      ?.scrollIntoView({ behavior: "smooth" })
                  }
                >
                  Explore Menu
                </button>
            </div>
          ) : (
            <>
              {/* CART ITEMS */}
              <div className="cart-items">
                {cart.map((item) => (
                  <div className="cart-item" key={item.id}>
                    <img src={item.image} alt={item.name} />

                    <div className="cart-item-info">
                      <h4>{item.name}</h4>

                      <p>₹{item.priceAtAdd} each</p>

                      <strong className="item-total">
                        ₹{item.priceAtAdd * item.quantity}
                      </strong>

                      <div className="quantity">
                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, -1)}
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          <Minus size={13} />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          onClick={() => updateQuantity(item.id, 1)}
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          <Plus size={13} />
                        </button>

                        <button
                          type="button"
                          className="delete-btn"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* ORDER SUMMARY */}
              <div className="cart-total">
                <div>
                  <span>Total Items</span>
                  <strong>{totalItems}</strong>
                </div>

                <div>
                  <span>Subtotal</span>
                  <strong>₹{subtotal}</strong>
                </div>

                <div>
                  <span>Delivery Charge</span>
                  <strong>₹{delivery}</strong>
                </div>

                <div className="grand-total">
                  <span>Grand Total</span>
                  <strong>₹{grandTotal}</strong>
                </div>
              </div>

              <button
                type="button"
                className="checkout-btn"
                onClick={handleCheckout}
                disabled={cart.length === 0}
              >
                PROCEED TO CHECKOUT
              </button>
            </>
          )}
        </aside>
      </main>

      {/* FOOTER */}
      <footer className="cafe-footer">
        <h3>LUXMOR CAFÉ</h3>
        <p>Good coffee. Good food. Good moments.</p>
        <span>© 2026 LUXMOR CAFÉ. All rights reserved.</span>
      </footer>
    </div>
  );
}

export default AddToCart;
