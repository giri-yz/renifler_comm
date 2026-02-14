import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import aeroVento from "../assets/aero_vento.png";
import amberDepth from "../assets/amber_depth.png";
import daringBloom from "../assets/daring_bloom.png";
import hushPetals from "../assets/hush_petals.png";
import sugarPlum from "../assets/sugar_plum.png";
import sereneDream from "../assets/serene_dream.png";
import ProductImage from "./ProductImage";
import Footer from "./Footer";
import Cart from "./Cart";

const FRAGRANCES = [
  {
    id: 1,
    name: "Aero Vento",
    price: 89,
    priceDisplay: "$89",
    description: "A fresh breeze of citrus and marine notes with subtle woody undertones.",
    image: aeroVento,
    borderStyle: "solid",
    shadowIntensity: "light"
  },
  {
    id: 2,
    name: "Amber Depth",
    price: 95,
    priceDisplay: "$95",
    description: "Rich amber and warm spices creating a deep, sensual experience.",
    image: amberDepth,
    borderStyle: "double",
    shadowIntensity: "medium"
  },
  {
    id: 3,
    name: "Daring Bloom",
    price: 105,
    priceDisplay: "$105",
    description: "Opulent florals and warm woods for quiet assurance.",
    image: daringBloom,
    borderStyle: "offset",
    shadowIntensity: "heavy"
  },
  {
    id: 4,
    name: "Hush Petals",
    price: 79,
    priceDisplay: "$79",
    description: "Delicate soft florals with gentle, calming notes.",
    image: hushPetals,
    borderStyle: "gradient",
    shadowIntensity: "light"
  },
  {
    id: 5,
    name: "Sugar Plum",
    price: 95,
    priceDisplay: "$95",
    description: "Luscious plum and delicate floral accords in graceful sweetness.",
    image: sugarPlum,
    borderStyle: "corners",
    shadowIntensity: "medium"
  },
  {
    id: 6,
    name: "Serene Dream",
    price: 89,
    priceDisplay: "$89",
    description: "Peaceful lavender and chamomile for ultimate relaxation.",
    image: sereneDream,
    borderStyle: "asymmetric",
    shadowIntensity: "heavy"
  },
];

// Shadow variations
const getShadow = (intensity, isHover = false) => {
  const shadows = {
    light: {
      normal: "0 2px 8px rgba(0, 0, 0, 0.04), 0 1px 2px rgba(0, 0, 0, 0.06)",
      hover: "0 8px 24px rgba(0, 0, 0, 0.08), 0 4px 8px rgba(0, 0, 0, 0.06)"
    },
    medium: {
      normal: "0 4px 12px rgba(0, 0, 0, 0.06), 0 2px 4px rgba(0, 0, 0, 0.08)",
      hover: "0 12px 32px rgba(0, 0, 0, 0.1), 0 6px 12px rgba(0, 0, 0, 0.08)"
    },
    heavy: {
      normal: "0 8px 16px rgba(0, 0, 0, 0.08), 0 4px 6px rgba(0, 0, 0, 0.1)",
      hover: "0 16px 48px rgba(0, 0, 0, 0.12), 0 8px 16px rgba(0, 0, 0, 0.1)"
    }
  };
  return isHover ? shadows[intensity].hover : shadows[intensity].normal;
};

// Border style components
const BorderStyles = ({ style, isHover }) => {
  const borderColor = isHover ? "var(--gray-700)" : "var(--gray-400)";
  
  switch (style) {
    case "solid":
      return (
        <div style={{
          position: "absolute",
          inset: 0,
          border: `1px solid ${borderColor}`,
          pointerEvents: "none",
          transition: "border-color 0.4s ease"
        }} />
      );
      
    case "double":
      return (
        <>
          <div style={{
            position: "absolute",
            inset: 0,
            border: `1px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "border-color 0.4s ease"
          }} />
          <div style={{
            position: "absolute",
            inset: "6px",
            border: `1px solid ${isHover ? "var(--gray-500)" : "var(--gray-300)"}`,
            pointerEvents: "none",
            transition: "border-color 0.4s ease"
          }} />
        </>
      );
      
    case "offset":
      return (
        <>
          <div style={{
            position: "absolute",
            inset: 0,
            border: `1px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "all 0.4s ease"
          }} />
          <div style={{
            position: "absolute",
            top: "8px",
            left: "8px",
            right: "-8px",
            bottom: "-8px",
            border: `1px solid ${isHover ? "var(--gray-600)" : "var(--gray-300)"}`,
            pointerEvents: "none",
            zIndex: -1,
            transition: "all 0.4s ease"
          }} />
        </>
      );
      
    case "gradient":
      return (
        <div style={{
          position: "absolute",
          inset: 0,
          background: `linear-gradient(135deg, ${borderColor} 0%, ${isHover ? "var(--gray-500)" : "var(--gray-300)"} 100%)`,
          padding: "1px",
          pointerEvents: "none",
          transition: "all 0.4s ease",
          zIndex: 0,
        }}>
          <div style={{
            width: "100%",
            height: "100%",
            background: "white",
            position: "relative",
            zIndex: -1,
          }} />
        </div>
      );
      
    case "corners":
      return (
        <>
          {/* Top left */}
          <div style={{
            position: "absolute",
            top: "0",
            left: "0",
            width: "40px",
            height: "40px",
            borderTop: `2px solid ${borderColor}`,
            borderLeft: `2px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "all 0.4s ease"
          }} />
          {/* Top right */}
          <div style={{
            position: "absolute",
            top: "0",
            right: "0",
            width: "40px",
            height: "40px",
            borderTop: `2px solid ${borderColor}`,
            borderRight: `2px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "all 0.4s ease"
          }} />
          {/* Bottom left */}
          <div style={{
            position: "absolute",
            bottom: "0",
            left: "0",
            width: "40px",
            height: "40px",
            borderBottom: `2px solid ${borderColor}`,
            borderLeft: `2px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "all 0.4s ease"
          }} />
          {/* Bottom right */}
          <div style={{
            position: "absolute",
            bottom: "0",
            right: "0",
            width: "40px",
            height: "40px",
            borderBottom: `2px solid ${borderColor}`,
            borderRight: `2px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "all 0.4s ease"
          }} />
        </>
      );
      
    case "asymmetric":
      return (
        <>
          <div style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "50%",
            borderTop: `1px solid ${borderColor}`,
            borderLeft: `1px solid ${borderColor}`,
            borderRight: `1px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "border-color 0.4s ease"
          }} />
          <div style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "50%",
            borderBottom: `2px solid ${isHover ? "var(--gray-600)" : "var(--gray-400)"}`,
            borderLeft: `1px solid ${borderColor}`,
            borderRight: `1px solid ${borderColor}`,
            pointerEvents: "none",
            transition: "border-color 0.4s ease"
          }} />
        </>
      );
      
    default:
      return null;
  }
};

function Shop() {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('reniflerCart');
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('reniflerCart', JSON.stringify(cartItems));
  }, [cartItems]);

  const handleAddToCart = (fragrance) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(item => item.id === fragrance.id);
      
      if (existingItem) {
        return prevItems.map(item =>
          item.id === fragrance.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevItems, { ...fragrance, quantity: 1 }];
      }
    });
    
    // Show cart briefly when item is added
    setIsCartOpen(true);
  };

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity === 0) {
      setCartItems(prevItems => prevItems.filter(item => item.id !== id));
    } else {
      setCartItems(prevItems =>
        prevItems.map(item =>
          item.id === id ? { ...item, quantity: newQuantity } : item
        )
      );
    }
  };

  const removeItem = (id) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  return (
    <>
      {/* Cart Icon Button - Fixed position aligned with navbar */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        onClick={() => setIsCartOpen(true)}
        style={{
          position: "fixed",
          top: "1.5rem",
          right: "2rem",
          zIndex: 50,
          background: "transparent",
          color: "var(--gray-700)",
          border: "1px solid var(--gray-400)",
          borderRadius: "0",
          width: "48px",
          height: "48px",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(0, 0, 0, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: "1.5rem",
          transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 4px 12px rgba(0, 0, 0, 0.1)";
          e.currentTarget.style.background = "var(--white)";
          e.currentTarget.style.borderColor = "var(--gray-600)";
          e.currentTarget.querySelector('.cart-icon-svg').style.transform = "scale(1.05)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.06)";
          e.currentTarget.style.background = "transparent";
          e.currentTarget.style.borderColor = "var(--gray-400)";
          e.currentTarget.querySelector('.cart-icon-svg').style.transform = "scale(1)";
        }}
      >
        {/* Shopping Bag Icon */}
        <svg 
          className="cart-icon-svg"
          width="24" 
          height="24" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="1.5" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          style={{
            transition: "transform 0.3s ease",
          }}
        >
          {/* Shopping bag */}
          <path d="M6 9 L18 9 L17 20 C17 20.5 16.5 21 16 21 L8 21 C7.5 21 7 20.5 7 20 L6 9 Z"/>
          <path d="M9 9 L9 6 C9 4.3 10.3 3 12 3 C13.7 3 15 4.3 15 6 L15 9" strokeWidth="1.5"/>
        </svg>

        {/* Corner ornaments */}
        <div style={{
          position: "absolute",
          top: "3px",
          left: "3px",
          width: "10px",
          height: "10px",
          borderTop: "1px solid currentColor",
          borderLeft: "1px solid currentColor",
          opacity: 0.3,
        }} />
        <div style={{
          position: "absolute",
          bottom: "3px",
          right: "3px",
          width: "10px",
          height: "10px",
          borderBottom: "1px solid currentColor",
          borderRight: "1px solid currentColor",
          opacity: 0.3,
        }} />

        {/* Item count badge */}
        {getTotalItems() > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            style={{
              position: "absolute",
              top: "-6px",
              right: "-6px",
              background: "var(--black)",
              color: "var(--white)",
              border: "1px solid var(--gray-300)",
              borderRadius: "0",
              minWidth: "22px",
              height: "22px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "0.65rem",
              fontWeight: "600",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.3px",
              padding: "0 5px",
              boxShadow: "0 1px 4px rgba(0, 0, 0, 0.2)",
            }}>
            {getTotalItems()}
          </motion.span>
        )}
      </motion.button>

      {/* Cart Sidebar */}
      <Cart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        updateQuantity={updateQuantity}
        removeItem={removeItem}
        clearCart={clearCart}
      />

      <motion.section
        id="shop"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        style={{
          minHeight: "100vh",
          paddingTop: "8rem",
          paddingBottom: "4rem",
          paddingLeft: "2rem",
          paddingRight: "2rem",
          background: "var(--gray-100)",
          position: "relative",
        }}
      >
        <div style={{ maxWidth: "1400px", margin: "0 auto" }}>
          {/* Header Section */}
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            viewport={{ once: true }}
            style={{ textAlign: "center", marginBottom: "4rem" }}
          >
            <div style={{ 
              color: "var(--gray-500)", 
              fontSize: "1.8rem", 
              marginBottom: "1rem" 
            }}>
              ✦
            </div>
            <h2 style={{
              fontSize: "3.5rem",
              marginBottom: "2rem",
              fontFamily: "'Cinzel', serif",
              color: "var(--black)",
              fontWeight: "600",
              letterSpacing: "0.15rem",
            }}>
              Shop Fragrances
            </h2>
            <div style={{
              width: "200px",
              height: "2px",
              background: "linear-gradient(90deg, transparent, var(--gray-500), transparent)",
              margin: "1.5rem auto",
              position: "relative",
            }}>
              <span style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                color: "var(--gray-500)",
              }}>
                ◆
              </span>
            </div>
            <p style={{
              fontSize: "1.2rem",
              color: "var(--gray-800)",
              fontFamily: "'Cormorant Garamond', serif",
              fontWeight: "400",
              maxWidth: "800px",
              margin: "0 auto",
            }}>
              Discover our curated collection of signature fragrances, each crafted with rare ingredients and timeless elegance.
            </p>
          </motion.div>

          {/* Products Grid */}
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))",
            gap: "2.5rem",
          }}>
            {FRAGRANCES.map((fragrance, index) => (
              <motion.article
                key={fragrance.id}
                initial={{ y: 50, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredCard(fragrance.id)}
                onMouseLeave={() => setHoveredCard(null)}
                style={{
                  background: "var(--white)",
                  borderRadius: "0",
                  overflow: "hidden",
                  boxShadow: getShadow(fragrance.shadowIntensity, hoveredCard === fragrance.id),
                  position: "relative",
                  transition: "all 0.5s cubic-bezier(0.4, 0, 0.2, 1)",
                  transform: hoveredCard === fragrance.id ? "translateY(-12px)" : "translateY(0)",
                }}
              >
                {/* Border Treatment */}
                <BorderStyles 
                  style={fragrance.borderStyle} 
                  isHover={hoveredCard === fragrance.id}
                />

                {/* Product Image */}
                <div style={{ position: "relative", zIndex: 2 }}>
                  <ProductImage 
                    src={fragrance.image}
                    alt={fragrance.name}
                    containerClassName="w-full"
                    normalScale={1.05}
                    hoverScale={1.10}
                    transitionDuration={500}
                  />
                  <div style={{
                    position: "absolute",
                    top: "20px",
                    right: "20px",
                    background: hoveredCard === fragrance.id ? "var(--black)" : "var(--white)",
                    color: hoveredCard === fragrance.id ? "var(--white)" : "var(--black)",
                    padding: "1rem 1.5rem",
                    fontSize: "1.1rem",
                    fontWeight: "600",
                    fontFamily: "'Cinzel', serif",
                    letterSpacing: "0.05rem",
                    border: `1px solid ${hoveredCard === fragrance.id ? "var(--black)" : "var(--gray-300)"}`,
                    transition: "all 0.4s ease",
                    zIndex: 10,
                  }}>
                    {fragrance.priceDisplay}
                  </div>
                </div>

                {/* Product Details */}
                <div style={{ padding: "2.5rem", position: "relative", zIndex: 2 }}>
                  <h3 style={{
                    fontSize: "2rem",
                    marginBottom: "1rem",
                    fontFamily: "'Cinzel', serif",
                    color: "var(--black)",
                    fontWeight: "600",
                    letterSpacing: "0.08rem",
                    transition: "letter-spacing 0.3s ease",
                    ...(hoveredCard === fragrance.id && {
                      letterSpacing: "0.12rem"
                    })
                  }}>
                    {fragrance.name}
                  </h3>
                  
                  {/* Decorative line */}
                  <div style={{
                    width: hoveredCard === fragrance.id ? "80px" : "60px",
                    height: "1px",
                    background: hoveredCard === fragrance.id ? "var(--black)" : "var(--gray-400)",
                    margin: "1rem 0",
                    transition: "all 0.4s ease"
                  }} />

                  <p style={{
                    fontSize: "1.05rem",
                    color: "var(--gray-600)",
                    fontFamily: "'Cormorant Garamond', serif",
                    lineHeight: "1.7",
                    marginBottom: "2rem",
                  }}>
                    {fragrance.description}
                  </p>
                  
                  <button 
                    onClick={() => handleAddToCart(fragrance)}
                    aria-label={`Add ${fragrance.name} to cart`}
                    style={{
                      width: "100%",
                      padding: "1.1rem",
                      background: hoveredCard === fragrance.id ? "var(--black)" : "transparent",
                      color: hoveredCard === fragrance.id ? "var(--white)" : "var(--black)",
                      border: `2px solid ${hoveredCard === fragrance.id ? "var(--black)" : "var(--gray-600)"}`,
                      borderRadius: "0",
                      fontSize: "0.95rem",
                      cursor: "pointer",
                      fontFamily: "'Cinzel', serif",
                      letterSpacing: "0.15rem",
                      fontWeight: "600",
                      transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                      position: "relative",
                      overflow: "hidden",
                    }}
                  >
                    <span style={{ position: "relative", zIndex: 1 }}>
                      ADD TO CART
                    </span>
                  </button>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </motion.section>
      
      <Footer />
    </>
  );
}

export default Shop;