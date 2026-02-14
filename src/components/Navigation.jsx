import { Link } from "react-router-dom";

function Navigation({ showHeader }) {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100%",
        zIndex: 50,
        transition: "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)",
        opacity: showHeader ? 1 : 0,
        transform: showHeader ? "translateY(0)" : "translateY(-100%)",
        pointerEvents: showHeader ? "auto" : "none",
        background: "rgba(255, 255, 255, 0.95)",
        backdropFilter: "blur(20px) saturate(180%)",
        WebkitBackdropFilter: "blur(20px) saturate(180%)",
        borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
        boxShadow: "0 1px 3px rgba(0, 0, 0, 0.02), 0 1px 2px rgba(0, 0, 0, 0.04)",
        padding: "0",
      }}
    >
      <div style={{
        maxWidth: "1400px",
        margin: "0 auto",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "1.25rem 2.5rem",
      }}>
        {/* Logo */}
        <Link 
          to="/" 
          style={{
            fontSize: "1.5rem",
            fontFamily: "'Cinzel', serif",
            fontWeight: 600,
            letterSpacing: "0.3rem",
            color: "var(--black)",
            textDecoration: "none",
            transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
            position: "relative",
            padding: "0.25rem 0",
          }}
          onMouseEnter={(e) => {
            e.target.style.color = "var(--gray-600)";
            e.target.style.letterSpacing = "0.35rem";
          }}
          onMouseLeave={(e) => {
            e.target.style.color = "var(--black)";
            e.target.style.letterSpacing = "0.3rem";
          }}
        >
          RЄӢÏFГЄR
        </Link>

        {/* Navigation Links */}
        <ul style={{
          display: "flex",
          gap: "3rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          alignItems: "center"
        }}>
          {[
            { label: "Home", to: "/" },
            { label: "About", to: "/#about" },
            { label: "Beauty", to: "/#beauty" },
            { label: "Discover", to: "/#discover" },
            { label: "Products", to: "/#products" },
            { label: "Shop", to: "/shop" },
            { label: "Contact", to: "/#contact" },
          ].map((item, index) => (
            <li key={item.label}>
              <Link
                to={item.to}
                style={{
                  color: "var(--gray-600)",
                  fontSize: "0.95rem",
                  fontWeight: 500,
                  letterSpacing: "0.08rem",
                  textDecoration: "none",
                  transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
                  position: "relative",
                  fontFamily: "'Cormorant Garamond', serif",
                  padding: "0.5rem 0",
                  display: "inline-block",
                }}
                onMouseEnter={(e) => {
                  e.target.style.color = "var(--black)";
                  e.target.style.letterSpacing = "0.12rem";
                  // Add subtle underline
                  e.target.style.borderBottom = "1px solid var(--black)";
                  e.target.style.paddingBottom = "0.4rem";
                }}
                onMouseLeave={(e) => {
                  e.target.style.color = "var(--gray-600)";
                  e.target.style.letterSpacing = "0.08rem";
                  e.target.style.borderBottom = "1px solid transparent";
                  e.target.style.paddingBottom = "0.5rem";
                }}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

export default Navigation;