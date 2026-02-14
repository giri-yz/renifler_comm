import { useNavigate } from 'react-router-dom'
import { motion } from "framer-motion";

function Discover() {
  const navigate = useNavigate();

  return (
    <motion.section
      id="discover"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "6rem 2rem",
        background: "var(--gray-900)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Luxury pattern background */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(circle at 30% 40%, rgba(255, 255, 255, 0.05) 0%, transparent 50%)`,
        opacity: 0.8,
      }} />

      <div style={{ maxWidth: "1000px", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            color: "var(--gray-400)",
            fontSize: "2.5rem",
            marginBottom: "2rem",
          }}
        >
          ⚜
        </motion.div>

        <motion.h2 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "4.5rem", 
            marginBottom: "1.5rem",
            fontFamily: "'Cinzel', serif",
            color: "var(--gray-400)",
            fontWeight: "600",
            letterSpacing: "0.2rem",
            textShadow: "none",
          }}
        >
          Discover Your Signature Scent
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          viewport={{ once: true }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gray-400), transparent)",
            margin: "2.5rem auto",
            maxWidth: "600px",
            position: "relative",
          }}
        >
          <span style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--gray-400)",
            fontSize: "1.2rem",
          }}>◆</span>
        </motion.div>

        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "1.5rem", 
            lineHeight: "2.4",
            color: "var(--gray-300)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "300",
            marginBottom: "2rem",
          }}
        >
          RЄӢÏFГЄR unveils a refined world of haute perfumery, where rare ingredients and contemporary craftsmanship converge to create enduring olfactory signatures. From luminous citrus facets to profound, sensual musks, each fragrance is composed in elegant layers that unfold with time, revealing depth, character, and distinction. Follow your senses to the RЄӢÏFГЄR scent that becomes unmistakably yours.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
          viewport={{ once: true }}
          style={{ display: "flex", justifyContent: "center", gap: "2rem", flexWrap: "wrap" }}
        >
          <button style={{
            padding: "1.2rem 2rem",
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
            boxShadow: "0 4px 20px rgba(0, 0, 0, 0.2)",
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = "translateY(-3px)";
            e.target.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.4)";
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = "translateY(0)";
            e.target.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.2)";
          }}
          onClick={() => navigate('/shop')}
          >
            SHOP FRAGRANCES
          </button>
          <button style={{
            padding: "1.2rem 2rem",
            background: "transparent",
            color: "var(--gray-400)",
            border: "2px solid var(--gray-400)",
            borderRadius: "0",
            fontSize: "1rem",
            cursor: "pointer",
            fontFamily: "'Cinzel', serif",
            letterSpacing: "0.2rem",
            fontWeight: "600",
            transition: "all 0.4s ease",
          }}
          onMouseEnter={(e) => {
            e.target.style.background = "var(--gray-400)";
            e.target.style.color = "var(--white)";
          }}
          onMouseLeave={(e) => {
            e.target.style.background = "transparent";
            e.target.style.color = "var(--gray-400)";
          }}
          >
            LEARN MORE
          </button>
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Discover;