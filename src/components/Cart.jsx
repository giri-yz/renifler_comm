import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

function Cart({ isOpen, onClose, items, updateQuantity, removeItem, clearCart }) {
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    phone: '',
    address: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderStatus, setOrderStatus] = useState(null); // 'success', 'error', or null
  const [showCheckout, setShowCheckout] = useState(false);

  const calculateTotal = () => {
    return items.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCustomerInfo(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setOrderStatus(null);

    try {
      const orderData = {
        customerInfo,
        items: items.map(item => ({
          name: item.name,
          price: item.priceDisplay,
          quantity: item.quantity
        })),
        total: `$${calculateTotal()}`
      };

      const response = await fetch('/api/order', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        setOrderStatus('success');
        // Clear cart and form after successful order
        setTimeout(() => {
          clearCart();
          setCustomerInfo({ name: '', email: '', phone: '', address: '' });
          setShowCheckout(false);
          // Keep success message visible for 5 seconds then close cart
          setTimeout(() => {
            setOrderStatus(null);
            onClose();
          }, 5000);
        }, 2000);
      } else {
        setOrderStatus('error');
        console.error('Order error:', data.error);
      }
    } catch (error) {
      console.error('Error placing order:', error);
      setOrderStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0, 0, 0, 0.6)",
              backdropFilter: "blur(4px)",
              zIndex: 50,
            }}
          />

          {/* Cart Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            style={{
              position: "fixed",
              top: 0,
              right: 0,
              bottom: 0,
              width: "min(500px, 90vw)",
              background: "var(--white)",
              zIndex: 51,
              boxShadow: "-10px 0 40px rgba(0, 0, 0, 0.2)",
              display: "flex",
              flexDirection: "column",
            }}
          >
            {/* Header */}
            <div style={{
              padding: "2rem",
              borderBottom: "1px solid var(--gray-300)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              background: "var(--gray-100)",
            }}>
              <h2 style={{
                fontSize: "1.8rem",
                fontFamily: "'Cinzel', serif",
                fontWeight: "600",
                letterSpacing: "0.1rem",
                color: "var(--black)",
              }}>
                Your Cart
              </h2>
              <button
                onClick={onClose}
                style={{
                  background: "none",
                  border: "none",
                  fontSize: "1.8rem",
                  cursor: "pointer",
                  color: "var(--gray-600)",
                  transition: "color 0.3s ease",
                  padding: "0.5rem",
                  lineHeight: 1,
                }}
                onMouseEnter={(e) => e.target.style.color = "var(--black)"}
                onMouseLeave={(e) => e.target.style.color = "var(--gray-600)"}
              >
                ×
              </button>
            </div>

            {/* Success/Error Messages */}
            <AnimatePresence>
              {orderStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  style={{
                    background: "#1a4d2e",
                    color: "#a8e6a3",
                    padding: "1.5rem",
                    textAlign: "center",
                    fontSize: "1.1rem",
                    fontFamily: "'Cormorant Garamond', serif",
                    borderBottom: "2px solid #2d7a4e",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✓</div>
                  <div style={{ fontWeight: "600", marginBottom: "0.5rem" }}>Order Placed Successfully!</div>
                  <div style={{ fontSize: "0.95rem", opacity: 0.9 }}>
                    Our concierge team will contact you shortly regarding payment arrangements and delivery details.
                  </div>
                </motion.div>
              )}

              {orderStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  style={{
                    background: "#4d1a1a",
                    color: "#e6a3a3",
                    padding: "1.5rem",
                    textAlign: "center",
                    fontSize: "1.1rem",
                    fontFamily: "'Cormorant Garamond', serif",
                    borderBottom: "2px solid #7a2d2d",
                  }}
                >
                  <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>✗</div>
                  <div>Failed to place order. Please try again or contact us directly.</div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Cart Content */}
            <div style={{
              flex: 1,
              overflowY: "auto",
              padding: "1.5rem",
            }}>
              {items.length === 0 ? (
                <div style={{
                  textAlign: "center",
                  padding: "4rem 2rem",
                  color: "var(--gray-500)",
                }}>
                  <div style={{ fontSize: "4rem", marginBottom: "1rem", opacity: 0.5 }}>🛍️</div>
                  <p style={{
                    fontSize: "1.2rem",
                    fontFamily: "'Cormorant Garamond', serif",
                  }}>
                    Your cart is empty
                  </p>
                </div>
              ) : showCheckout ? (
                // Checkout Form
                <form onSubmit={handlePlaceOrder} style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  <h3 style={{
                    fontSize: "1.4rem",
                    fontFamily: "'Cinzel', serif",
                    marginBottom: "0.5rem",
                    letterSpacing: "0.08rem",
                  }}>
                    Customer Information
                  </h3>
                  
                  <input
                    type="text"
                    name="name"
                    placeholder="Full Name *"
                    value={customerInfo.name}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    style={{
                      padding: "1rem",
                      border: "1px solid var(--gray-400)",
                      fontSize: "1rem",
                      fontFamily: "'Cormorant Garamond', serif",
                      transition: "border-color 0.3s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--black)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--gray-400)"}
                  />

                  <input
                    type="email"
                    name="email"
                    placeholder="Email Address *"
                    value={customerInfo.email}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    style={{
                      padding: "1rem",
                      border: "1px solid var(--gray-400)",
                      fontSize: "1rem",
                      fontFamily: "'Cormorant Garamond', serif",
                      transition: "border-color 0.3s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--black)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--gray-400)"}
                  />

                  <input
                    type="tel"
                    name="phone"
                    placeholder="Phone Number *"
                    value={customerInfo.phone}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    style={{
                      padding: "1rem",
                      border: "1px solid var(--gray-400)",
                      fontSize: "1rem",
                      fontFamily: "'Cormorant Garamond', serif",
                      transition: "border-color 0.3s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--black)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--gray-400)"}
                  />

                  <textarea
                    name="address"
                    placeholder="Delivery Address *"
                    rows="3"
                    value={customerInfo.address}
                    onChange={handleInputChange}
                    required
                    disabled={isSubmitting}
                    style={{
                      padding: "1rem",
                      border: "1px solid var(--gray-400)",
                      fontSize: "1rem",
                      fontFamily: "'Cormorant Garamond', serif",
                      resize: "vertical",
                      transition: "border-color 0.3s ease",
                    }}
                    onFocus={(e) => e.target.style.borderColor = "var(--black)"}
                    onBlur={(e) => e.target.style.borderColor = "var(--gray-400)"}
                  />

                  <div style={{
                    display: "flex",
                    gap: "1rem",
                    marginTop: "1rem",
                  }}>
                    <button
                      type="button"
                      onClick={() => setShowCheckout(false)}
                      disabled={isSubmitting}
                      style={{
                        flex: 1,
                        padding: "1rem",
                        background: "transparent",
                        color: "var(--gray-600)",
                        border: "2px solid var(--gray-400)",
                        fontSize: "0.9rem",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        fontFamily: "'Cinzel', serif",
                        letterSpacing: "0.1rem",
                        fontWeight: "600",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) {
                          e.target.style.borderColor = "var(--black)";
                          e.target.style.color = "var(--black)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (!isSubmitting) {
                          e.target.style.borderColor = "var(--gray-400)";
                          e.target.style.color = "var(--gray-600)";
                        }
                      }}
                    >
                      BACK
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      style={{
                        flex: 2,
                        padding: "1rem",
                        background: isSubmitting ? "var(--gray-600)" : "var(--black)",
                        color: "var(--white)",
                        border: "none",
                        fontSize: "0.9rem",
                        cursor: isSubmitting ? "not-allowed" : "pointer",
                        fontFamily: "'Cinzel', serif",
                        letterSpacing: "0.1rem",
                        fontWeight: "600",
                        transition: "all 0.3s ease",
                      }}
                      onMouseEnter={(e) => {
                        if (!isSubmitting) e.target.style.background = "var(--gray-800)";
                      }}
                      onMouseLeave={(e) => {
                        if (!isSubmitting) e.target.style.background = "var(--black)";
                      }}
                    >
                      {isSubmitting ? "PLACING ORDER..." : "CONFIRM ORDER"}
                    </button>
                  </div>
                </form>
              ) : (
                // Cart Items
                <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      style={{
                        display: "flex",
                        gap: "1rem",
                        padding: "1rem",
                        border: "1px solid var(--gray-300)",
                        background: "var(--gray-50)",
                      }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        style={{
                          width: "80px",
                          height: "80px",
                          objectFit: "contain",
                        }}
                      />
                      <div style={{ flex: 1 }}>
                        <h4 style={{
                          fontSize: "1.1rem",
                          fontFamily: "'Cinzel', serif",
                          fontWeight: "600",
                          marginBottom: "0.5rem",
                        }}>
                          {item.name}
                        </h4>
                        <p style={{
                          fontSize: "1rem",
                          color: "var(--gray-600)",
                          marginBottom: "0.5rem",
                        }}>
                          {item.priceDisplay}
                        </p>
                        <div style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            style={{
                              width: "30px",
                              height: "30px",
                              background: "var(--gray-300)",
                              border: "none",
                              cursor: "pointer",
                              fontSize: "1.2rem",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            −
                          </button>
                          <span style={{
                            padding: "0 1rem",
                            fontFamily: "'Cinzel', serif",
                            fontWeight: "600",
                          }}>
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            style={{
                              width: "30px",
                              height: "30px",
                              background: "var(--gray-300)",
                              border: "none",
                              cursor: "pointer",
                              fontSize: "1.2rem",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                            }}
                          >
                            +
                          </button>
                          <button
                            onClick={() => removeItem(item.id)}
                            style={{
                              marginLeft: "auto",
                              background: "none",
                              border: "none",
                              color: "var(--gray-500)",
                              cursor: "pointer",
                              fontSize: "1.5rem",
                            }}
                          >
                            🗑️
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && !showCheckout && (
              <div style={{
                padding: "1.5rem 2rem",
                borderTop: "2px solid var(--gray-300)",
                background: "var(--gray-100)",
              }}>
                <div style={{
                  display: "flex",
                  justifyContent: "space-between",
                  marginBottom: "1.5rem",
                  fontSize: "1.3rem",
                  fontFamily: "'Cinzel', serif",
                  fontWeight: "600",
                }}>
                  <span>Total:</span>
                  <span>${calculateTotal()}</span>
                </div>
                <button
                  onClick={() => setShowCheckout(true)}
                  style={{
                    width: "100%",
                    padding: "1.2rem",
                    background: "var(--black)",
                    color: "var(--white)",
                    border: "none",
                    fontSize: "1rem",
                    cursor: "pointer",
                    fontFamily: "'Cinzel', serif",
                    letterSpacing: "0.15rem",
                    fontWeight: "600",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => e.target.style.background = "var(--gray-800)"}
                  onMouseLeave={(e) => e.target.style.background = "var(--black)"}
                >
                  PLACE ORDER
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

export default Cart;
