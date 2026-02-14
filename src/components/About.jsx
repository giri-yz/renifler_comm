import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";

function About() {
  const navigate = useNavigate();

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 2rem",
        background: "var(--gray-100)",
        position: "relative",
      }}
    >
      {/* Subtle dot pattern overlay - much lighter and less intrusive */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(circle, var(--gray-300) 1px, transparent 1px)`,
        backgroundSize: "40px 40px",
        opacity: 0.3,
        pointerEvents: "none",
      }} />

      <div style={{ maxWidth: "900px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            color: "var(--gray-500)",
            fontSize: "1.5rem",
            marginBottom: "1rem",
          }}
        >
          
        </motion.div>

        <motion.h2 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "3.5rem", 
            marginBottom: "0.6rem",
            fontFamily: "'Cinzel', serif",
            color: "var(--black)",
            fontWeight: "600",
            letterSpacing: "0.15rem",
          }}
        >
          Exclusivity, Defined by Craft
        </motion.h2>

        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: "200px" }}
          transition={{ duration: 1.2, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gray-500), transparent)",
            margin: "1.5rem auto 3rem",
            position: "relative",
          }}
        >
          <span style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--gray-500)",
          }}>◆</span>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "1.35rem", 
            lineHeight: "1.8",
            color: "var(--black)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "500",
            textAlign: "justify",
            textAlignLast: "center",
          }}
        >
          RЄӢЇFГЄR creates fragrances of quiet luxury, composed with exceptional ingredients and uncompromising attention to detail. Each creation reflects a devotion to artistry, refinement, and timeless sophistication.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          style={{ 
            marginTop: "3rem",
            display: "flex",
            justifyContent: "center",
            alignItems: "center"
          }}
        >
          <button style={{
            padding: "0.8rem 1.5rem",
            background: "var(--black)",
            color: "var(--white)",
            border: "2px solid var(--gray-600)",
            borderRadius: "0",
            fontSize: "1.2rem",
            cursor: "pointer",
            fontFamily: "'Cinzel', serif",
            letterSpacing: "0.15rem",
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
      </div>
    </motion.section>
  );
}

export default About;