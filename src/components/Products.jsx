import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";
import sugarPlumImg from '../assets/sugar_plum.png';
import daringBloomImg from '../assets/daring_bloom.png';

function Products() {
  const products = [
    { 
      name: "Sugar Plum", 
      price: "$89", 
      description: "A refined harmony of luscious plum and gentle floral accords, Sugar Plum embraces the skin with a soft, indulgent sweetness. Subtle yet memorable, it lingers gracefully, offering an experience of quiet luxury and enduring sophistication.",
      notes: "Plum · Floral · Sweetness"
    },
    { 
      name: "Daring Bloom", 
      price: "$95", 
      description: "A confident interplay of opulent florals and warm woods, Daring Bloom reveals itself with measured boldness. Exquisitely balanced and deeply composed, it is crafted for those whose presence is felt without being announced.",
      notes: "Floral · Wood · Bold"
    },
  ];

  const navigate = useNavigate();

  return (
    <motion.section
      id="products"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      style={{
        minHeight: "100vh",
        padding: "6rem 2rem",
        background: "var(--gray-100)",
        position: "relative",
      }}
    >
      {/* Background pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(0, 0, 0, 0.02) 35px, rgba(0, 0, 0, 0.02) 70px)`,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <div style={{ color: "var(--gray-500)", fontSize: "1.8rem", marginBottom: "1rem" }}>✦</div>
          <h2 style={{ 
            fontSize: "4.5rem", 
            marginBottom: "1rem",
            fontFamily: "'Cinzel', serif",
            color: "var(--black)",
            fontWeight: "600",
            letterSpacing: "0.15rem",
          }}>
            Luxury Perfumes
          </h2>
          <div style={{
            width: "150px",
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gray-500), transparent)",
            margin: "2rem auto",
            position: "relative",
          }}>
            <span style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              color: "var(--gray-500)",
            }}>◆</span>
          </div>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            fontSize: "1.4rem",
            lineHeight: "2.2",
            color: "var(--gray-800)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "400",
            textAlign: "center",
            marginBottom: "3rem",
            maxWidth: "800px",
            marginLeft: "auto",
            marginRight: "auto",
          }}
        >
          RЄӢÏFГЄR presents an exclusive collection of sophisticated fragrances for men and women, crafted by master perfumers in France. Using only the rarest and finest raw materials, each composition is meticulously balanced to achieve elegance, longevity, and depth.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          style={{ textAlign: "center", marginBottom: "4rem" }}
        >
          <button style={{
            padding: "1rem 2rem",
            background: "var(--black)",
            color: "var(--white)",
            border: "2px solid var(--gray-600)",
            borderRadius: "0",
            fontSize: "1rem",
            cursor: "pointer",
            fontFamily: "'Cinzel', serif",
            letterSpacing: "0.2rem",
            fontWeight: "600",
            transition: "all 0.4s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "var(--gray-600)";
            e.target.style.color = "var(--black)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "var(--black)";
            e.target.style.color = "var(--white)";
          }}
          onClick={() => navigate('/shop')}
          >
            SHOP NOW
          </button>
        </motion.div>

        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", 
          gap: "3rem",
          padding: "0 1rem",
        }}>
          {products.map((product, index) => (
            <motion.div
              key={index}
              initial={{ y: 80, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              style={{
                background: "var(--white)",
                padding: "3rem 2rem",
                border: "1px solid var(--gray-500)",
                borderRadius: "0",
                textAlign: "center",
                boxShadow: "0 10px 40px rgba(0, 0, 0, 0.1)",
                position: "relative",
                transition: "all 0.4s ease",
              }}
            >
              {/* Corner ornaments */}
              <div style={{
                position: "absolute",
                top: "15px",
                left: "15px",
                width: "30px",
                height: "30px",
                borderTop: "2px solid var(--black)",
                borderLeft: "2px solid var(--black)",
              }} />
              <div style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                width: "30px",
                height: "30px",
                borderTop: "2px solid var(--black)",
                borderRight: "2px solid var(--black)",
              }} />
              <div style={{
                position: "absolute",
                bottom: "15px",
                left: "15px",
                width: "30px",
                height: "30px",
                borderBottom: "2px solid var(--black)",
                borderLeft: "2px solid var(--black)",
              }} />
              <div style={{
                position: "absolute",
                bottom: "15px",
                right: "15px",
                width: "30px",
                height: "30px",
                borderBottom: "2px solid var(--black)",
                borderRight: "2px solid var(--black)",
              }} />

              {/* Improved image container */}
              <div style={{
                width: "100%",
                maxWidth: "220px",
                height: "280px",
                margin: "0 auto 2rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                overflow: "hidden",
                background: "linear-gradient(135deg, rgba(0,0,0,0.02) 0%, transparent 100%)",
                borderRadius: "8px",
                padding: "1rem",
              }}>
                <img 
                  src={product.name === "Sugar Plum" ? sugarPlumImg : product.name === "Daring Bloom" ? daringBloomImg : "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"} 
                  alt={product.name} 
                  style={{ 
                    width: "100%",
                    height: "100%",
                    objectFit: "contain",
                    filter: "drop-shadow(0 8px 20px rgba(0,0,0,0.15))",
                  }} 
                />
              </div>

              <h3 style={{ 
                fontSize: "2rem", 
                marginBottom: "1rem",
                fontFamily: "'Cinzel', serif",
                color: "var(--black)",
                fontWeight: "600",
                letterSpacing: "0.1rem",
              }}>
                {product.name}
              </h3>

              <p style={{ 
                color: "var(--gray-500)", 
                fontSize: "0.9rem",
                marginBottom: "1.5rem",
                fontFamily: "'Cormorant Garamond', serif",
                fontStyle: "italic",
                letterSpacing: "0.1rem",
              }}>
                {product.notes}
              </p>

              <div style={{
                width: "60px",
                height: "1px",
                background: "var(--black)",
                margin: "1.5rem auto",
              }} />

              <p style={{ 
                color: "var(--gray-800)", 
                marginBottom: "1.5rem",
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "1.1rem",
                lineHeight: "1.8",
              }}>
                {product.description}
              </p>

              <p style={{ 
                fontSize: "2rem", 
                fontWeight: "300",
                color: "var(--black)",
                fontFamily: "'Cinzel', serif",
                marginBottom: "1.5rem",
                letterSpacing: "0.05rem",
              }}>
                {product.price}
              </p>

<button
  style={{
    padding: "1rem 2.5rem",
    background: "transparent",
    color: "var(--black)",
    border: "2px solid var(--black)",
    borderRadius: "0",
    fontSize: "0.9rem",
    cursor: "pointer",
    fontFamily: "'Cinzel', serif",
    letterSpacing: "0.15rem",
    fontWeight: "500",
    transition: "all 0.4s ease",
  }}
  onMouseEnter={(e) => {
    e.target.style.background = "var(--black)";
    e.target.style.color = "var(--white)";
    e.target.style.borderColor = "var(--black)";
  }}
  onMouseLeave={(e) => {
    e.target.style.background = "transparent";
    e.target.style.color = "var(--black)";
    e.target.style.borderColor = "var(--black)";
  }}
  onClick={() => navigate('/shop')}  // Add this line
>
  ACQUIRE
</button>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
} 

export default Products;