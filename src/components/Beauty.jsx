import { motion } from "framer-motion";

function Beauty() {
  return (
    <motion.section
      id="beauty"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 1.5 }}
      viewport={{ once: true }}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "4rem 2rem",
        background: "var(--gray-100)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Elegant background pattern */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(0, 0, 0, 0.03) 0%, transparent 50%),
          radial-gradient(circle at 80% 70%, rgba(0, 0, 0, 0.02) 0%, transparent 50%)
        `,
      }} />

      {/* Decorative corner elements */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        whileInView={{ opacity: 0.15, scale: 1 }}
        transition={{ duration: 1.5, delay: 0.3 }}
        viewport={{ once: true }}
        style={{
          position: "absolute",
          top: "8%",
          right: "8%",
          width: "200px",
          height: "200px",
          border: "2px solid var(--gray-500)",
          borderLeft: "none",
          borderBottom: "none",
        }}
      />

      <div style={{ 
        maxWidth: "1100px", 
        textAlign: "center",
        position: "relative",
        zIndex: 1,
      }}>
        {/* Ornamental flourish */}
        <motion.div
          initial={{ scale: 0, rotate: -90 }}
          whileInView={{ scale: 1, rotate: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            color: "var(--gray-500)",
            fontSize: "2.5rem",
            marginBottom: "2rem",
          }}
        >
          
        </motion.div>

        {/* Main heading */}
        <motion.h2
          initial={{ y: 40, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "4rem", 
            marginBottom: "1rem",
            fontFamily: "'Cinzel', serif",
            color: "var(--black)",
            fontWeight: "600",
            letterSpacing: "0.15rem",
            lineHeight: "1.2",
          }}
        >
          Beauty Worth Treasuring
        </motion.h2>

        {/* Decorative divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.3, delay: 0.6 }}
          viewport={{ once: true }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gray-500), transparent)",
            margin: "2rem auto",
            maxWidth: "400px",
            position: "relative",
          }}
        >
          <span style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--gray-500)",
            fontSize: "1.2rem",
          }}>◆</span>
        </motion.div>

        {/* Main description */}
        <motion.p
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "1.5rem", 
            lineHeight: "1.8",
            color: "var(--gray-800)",
            fontFamily: "'Cormorant Garamond', serif",
            fontWeight: "400",
            marginBottom: "2rem",
            maxWidth: "900px",
            margin: "0 auto 3rem",
          }}
        >
          <span style={{  color: "var(--black)" }}>RЄӢÏFГЄR</span> fragrances embody 
          the poetry of nature and the precision of luxury, offering a sensory experience that is 
          intimate, enduring, and profoundly elegant.
        </motion.p>

        {/* Feature highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          viewport={{ once: true }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
            gap: "2rem",
            marginTop: "3rem",
            maxWidth: "1000px",
            margin: "3rem auto 0",
          }}
        >
          {[
            { icon: "✦", title: "Rare Ingredients", desc: "Sourced from the world's finest ateliers" },
            { icon: "⚘", title: "Artisan Craft", desc: "Hand-blended by master perfumers" },
            { icon: "♔", title: "Timeless Elegance", desc: "Fragrances that transcend fleeting trends" },
          ].map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.2 + (index * 0.15) }}
              viewport={{ once: true }}
              style={{
                padding: "1.5rem 1.2rem",
                background: "var(--white)",
                border: "1px solid var(--gray-400)",
                position: "relative",
              }}
            >
              {/* Corner accents */}
              <div style={{
                position: "absolute",
                top: "10px",
                left: "10px",
                width: "20px",
                height: "20px",
                borderTop: "2px solid var(--gray-500)",
                borderLeft: "2px solid var(--gray-500)",
              }} />
              <div style={{
                position: "absolute",
                bottom: "10px",
                right: "10px",
                width: "20px",
                height: "20px",
                borderBottom: "2px solid var(--gray-500)",
                borderRight: "2px solid var(--gray-500)",
              }} />

              <div style={{
                color: "var(--gray-500)",
                fontSize: "2rem",
                marginBottom: "1rem",
              }}>
                {feature.icon}
              </div>
              <h3 style={{
                fontSize: "1.3rem",
                fontFamily: "'Cinzel', serif",
                color: "var(--black)",
                marginBottom: "0.6rem",
                letterSpacing: "0.1rem",
              }}>
                {feature.title}
              </h3>
              <p style={{
                fontSize: "1.05rem",
                color: "var(--gray-800)",
                fontFamily: "'Cormorant Garamond', serif",
                lineHeight: "1.5",
              }}>
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom ornament */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 1.8 }}
          viewport={{ once: true }}
          style={{
            marginTop: "4rem",
            color: "var(--gray-500)",
            fontSize: "1.5rem",
          }}
        >
          
        </motion.div>
      </div>
    </motion.section>
  );
}

export default Beauty;