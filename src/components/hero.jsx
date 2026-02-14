import { motion } from "framer-motion";

function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "85vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textAlign: "center",
        background: "var(--black)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle ornamental background pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `radial-gradient(circle at 20% 50%, rgba(255, 255, 255, 0.08) 0%, transparent 50%),
                         radial-gradient(circle at 80% 50%, rgba(255, 255, 255, 0.08) 0%, transparent 50%)`,
        opacity: 0.8,
      }} />

      {/* Decorative corner ornaments */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 2, delay: 1 }}
        style={{
          position: "absolute",
          top: "10%",
          left: "10%",
          width: "150px",
          height: "150px",
          border: "2px solid var(--white)",
          borderRight: "none",
          borderBottom: "none",
        }}
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 0.2, scale: 1 }}
        transition={{ duration: 2, delay: 1.2 }}
        style={{
          position: "absolute",
          bottom: "10%",
          right: "10%",
          width: "150px",
          height: "150px",
          border: "2px solid var(--white)",
          borderLeft: "none",
          borderTop: "none",
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 2, ease: "easeOut" }}
        style={{ position: "relative", zIndex: 1 }}
      >
        {/* Crown icon */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 0.5 }}
          style={{
            fontSize: "2.5rem",
            color: "var(--white)",
            marginBottom: "0.75rem",
            textShadow: "none",
          }}
        >
          ♔
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: "0.2rem" }}
          animate={{ opacity: 1, letterSpacing: "0.8rem" }}
          transition={{ duration: 2.5, delay: 0.8 }}
          style={{
            fontSize: "6rem",
            fontWeight: "300",
            fontFamily: "'Cinzel', serif",
            color: "var(--white)",
            textShadow: "0 0 20px rgba(255, 255, 255, 0.3)",
            marginBottom: "0.75rem",
          }}
        >
          RЄӢÏFГЄR
        </motion.h1>

        {/* Decorative divider */}
        <motion.div
          initial={{ width: 0, opacity: 0 }}
          animate={{ width: "300px", opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          style={{
            height: "1px",
            background: "linear-gradient(90deg, transparent, var(--white), transparent)",
            margin: "1.5rem auto",
            position: "relative",
          }}
        >
          <span style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--white)",
            fontSize: "0.8rem",
          }}>◆</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          style={{
            fontSize: "1.5rem",
            letterSpacing: "0.3rem",
            color: "var(--white)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "300",
            fontStyle: "italic",
          }}
        >
          Choose the essence of elegance
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2.3 }}
          style={{
            marginTop: "0.25rem",
            fontSize: "1rem",
            letterSpacing: "0.2rem",
            color: "var(--white)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "400",
          }}
        >
          Manufactured by Fragra International
        </motion.p>
      </motion.div>
    </section>
  );
}

export default Hero;