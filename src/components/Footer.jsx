import { Link } from 'react-router-dom'
import { motion } from "framer-motion";

function Footer() {
  const navLinks = [
    { name: "About", path: "/#about" },
    { name: "Products", path: "/#products" },
    { name: "Shop", path: "/shop" },
    { name: "Contact", path: "/#contact" }
  ];

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      style={{
        background: "#0a0a0a",
        color: "#a3a3a3",
        padding: "4rem 2rem 2rem",
        borderTop: "1px solid #1a1a1a",
        fontFamily: "'Cormorant Garamond', serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle gradient overlay */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: "linear-gradient(90deg, transparent, #404040, transparent)",
        opacity: 0.5,
      }} />

      <div style={{ maxWidth: "1400px", margin: "0 auto", position: "relative" }}>
        
        {/* Top Section - Brand + Ornament */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            marginBottom: "3rem",
            paddingBottom: "2rem",
            borderBottom: "1px solid #1a1a1a",
          }}
        >
          <div style={{
            color: "#404040",
            fontSize: "1.2rem",
            marginBottom: "1rem",
          }}>
            ✦
          </div>
          <h3 style={{
            fontSize: "2.5rem",
            fontFamily: "'Cinzel', serif",
            color: "#e5e5e5",
            marginBottom: "0.5rem",
            letterSpacing: "0.4rem",
            fontWeight: "300",
          }}>
            RЄӢÏFГЄR
          </h3>
          <div style={{
            width: "150px",
            height: "1px",
            background: "linear-gradient(90deg, transparent, #404040, transparent)",
            margin: "1rem auto",
            position: "relative",
          }}>
            <span style={{
              position: "absolute",
              left: "50%",
              top: "50%",
              transform: "translate(-50%, -50%)",
              color: "#404040",
              fontSize: "0.7rem",
            }}>◆</span>
          </div>
          <p style={{
            fontSize: "0.9rem",
            color: "#666666",
            fontStyle: "italic",
            letterSpacing: "0.15rem",
          }}>
            House of Fine Perfumery
          </p>
        </motion.div>

        {/* Middle Section - 3 Columns */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "3rem",
          marginBottom: "3rem",
          textAlign: "center",
        }}>
          
          {/* About */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: "0.75rem",
              fontFamily: "'Cinzel', serif",
              color: "#737373",
              marginBottom: "1.2rem",
              letterSpacing: "0.2rem",
              textTransform: "uppercase",
            }}>
              Our Craft
            </h4>
            <p style={{
              fontSize: "0.85rem",
              lineHeight: "1.7",
              color: "#595959",
            }}>
              Distinguished fragrances crafted with rare ingredients and contemporary artistry
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: "0.75rem",
              fontFamily: "'Cinzel', serif",
              color: "#737373",
              marginBottom: "1.2rem",
              letterSpacing: "0.2rem",
              textTransform: "uppercase",
            }}>
              Navigate
            </h4>
            <div style={{
              display: "flex",
              flexDirection: "column",
              gap: "0.7rem",
              alignItems: "center",
            }}>
              {navLinks.map((link) => (
                link.name === "Shop" ? (
                  <Link
                    key={link.name}
                    to={link.path}
                    style={{
                      color: "#737373",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "all 0.3s ease",
                      position: "relative",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#d4d4d4";
                      e.target.style.letterSpacing = "0.05rem";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "#737373";
                      e.target.style.letterSpacing = "0";
                    }}
                  >
                    {link.name}
                  </Link>
                ) : (
                  <a
                    key={link.name}
                    href={link.path}
                    style={{
                      color: "#737373",
                      textDecoration: "none",
                      fontSize: "0.9rem",
                      transition: "all 0.3s ease",
                      position: "relative",
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.color = "#d4d4d4";
                      e.target.style.letterSpacing = "0.05rem";
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.color = "#737373";
                      e.target.style.letterSpacing = "0";
                    }}
                  >
                    {link.name}
                  </a>
                )
              ))}
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
          >
            <h4 style={{
              fontSize: "0.75rem",
              fontFamily: "'Cinzel', serif",
              color: "#737373",
              marginBottom: "1.2rem",
              letterSpacing: "0.2rem",
              textTransform: "uppercase",
            }}>
              Connect
            </h4>
            
            <a 
              href="mailto:contact@renifler.in" 
              style={{
                color: "#737373",
                textDecoration: "none",
                fontSize: "0.9rem",
                transition: "all 0.3s ease",
                display: "block",
                marginBottom: "1rem",
              }}
              onMouseEnter={(e) => {
                e.target.style.color = "#d4d4d4";
                e.target.style.letterSpacing = "0.02rem";
              }}
              onMouseLeave={(e) => {
                e.target.style.color = "#737373";
                e.target.style.letterSpacing = "0";
              }}
            >
              contact@renifler.in
            </a>

            <div style={{
              fontSize: "0.8rem",
              lineHeight: "1.8",
              color: "#595959",
            }}>
              <a 
                href="tel:+919894068098" 
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                  display: "block",
                }}
                onMouseEnter={(e) => e.target.style.color = "#8c8c8c"}
                onMouseLeave={(e) => e.target.style.color = "#595959"}
              >
                +91 98940 68098
              </a>
              <a 
                href="tel:+919896067096" 
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                  display: "block",
                }}
                onMouseEnter={(e) => e.target.style.color = "#8c8c8c"}
                onMouseLeave={(e) => e.target.style.color = "#595959"}
              >
                +91 98960 67096
              </a>
              <a 
                href="tel:+919894068091" 
                style={{
                  color: "inherit",
                  textDecoration: "none",
                  transition: "color 0.3s ease",
                  display: "block",
                }}
                onMouseEnter={(e) => e.target.style.color = "#8c8c8c"}
                onMouseLeave={(e) => e.target.style.color = "#595959"}
              >
                +91 98940 68091
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            borderTop: "1px solid #1a1a1a",
            paddingTop: "1.5rem",
            textAlign: "center",
          }}
        >
          <p style={{
            fontSize: "0.75rem",
            color: "#525252",
            marginBottom: "0.3rem",
            letterSpacing: "0.05rem",
          }}>
            © 2026 RЄӢÏFГЄR Paris · All rights reserved
          </p>
          <p style={{
            fontSize: "0.7rem",
            color: "#404040",
            fontStyle: "italic",
          }}>
            Excellence in Olfactory Craftsmanship
          </p>
        </motion.div>
      </div>
    </motion.footer>
  );
}

export default Footer;