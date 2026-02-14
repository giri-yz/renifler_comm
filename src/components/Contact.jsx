import { motion } from "framer-motion";
import { useState } from "react";

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success', 'error', or null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Dynamic API base URL
    const API_BASE = "/api";
    
    console.log('🌍 Environment:', import.meta.env.PROD ? 'Production' : 'Development');
    console.log('🔗 API Base URL:', API_BASE);
    console.log('📤 Form data being sent:', formData);

    try {
      const response = await fetch(`${API_BASE}/contact`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      console.log('📡 Response status:', response.status);
      console.log('📡 Response headers:', response.headers);

      const data = await response.json();
      console.log('📥 Response data:', data);

      if (response.ok && data.success) {
        console.log('✅ Form submission successful');
        setSubmitStatus('success');
        // Reset form
        setFormData({
          name: '',
          email: '',
          message: ''
        });
        // Clear success message after 5 seconds
        setTimeout(() => setSubmitStatus(null), 5000);
      } else {
        console.log('❌ Form submission failed:', data.error);
        setSubmitStatus('error');
        console.error('Error:', data.error);
      }
    } catch (error) {
      console.error('💥 Network error submitting form:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.section
      id="contact"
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
      }}
    >
      <div style={{ maxWidth: "700px", width: "100%", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ scale: 0 }}
          whileInView={{ scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            color: "var(--gray-400)",
            fontSize: "2rem",
            marginBottom: "2rem",
          }}
        >
          ✉
        </motion.div>

        <motion.h2 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          viewport={{ once: true }}
          style={{ 
            fontSize: "4rem", 
            textAlign: "center",
            marginBottom: "1rem",
            fontFamily: "'Cinzel', serif",
            color: "var(--gray-400)",
            fontWeight: "600",
            letterSpacing: "0.15rem",
          }}
        >
          Questions or Orders
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
          viewport={{ once: true }}
          style={{
            height: "2px",
            background: "linear-gradient(90deg, transparent, var(--gray-400), transparent)",
            margin: "2rem auto 3rem",
            maxWidth: "300px",
            position: "relative",
          }}
        >
          <span style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            transform: "translate(-50%, -50%)",
            color: "var(--gray-400)",
          }}>◆</span>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.7 }}
          viewport={{ once: true }}
          style={{
            textAlign: "center",
            color: "var(--gray-300)",
            marginBottom: "3rem",
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "1.2rem",
            fontStyle: "italic",
          }}
        >
          Our fragrance specialists are at your service for any inquiries regarding our collections or services. We invite you to connect with us for personalized assistance.
        </motion.p>

        {/* Status Messages */}
        {submitStatus === 'success' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "#1a4d2e",
              color: "#a8e6a3",
              padding: "1rem",
              borderRadius: "4px",
              marginBottom: "2rem",
              textAlign: "center",
              border: "1px solid #2d7a4e",
            }}
          >
            ✓ Your message has been sent successfully! We'll get back to you soon.
          </motion.div>
        )}

        {submitStatus === 'error' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              background: "#4d1a1a",
              color: "#e6a3a3",
              padding: "1rem",
              borderRadius: "4px",
              marginBottom: "2rem",
              textAlign: "center",
              border: "1px solid #7a2d2d",
            }}
          >
            ✗ Failed to send message. Please try again or contact us directly.
          </motion.div>
        )}

        <motion.form 
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1, delay: 0.9 }}
          viewport={{ once: true }}
          style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}
          onSubmit={handleSubmit}
        >
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
            required
            disabled={isSubmitting}
            style={{
              padding: "1.2rem 1.5rem",
              background: "var(--gray-800)",
              border: "1px solid var(--gray-500)",
              borderRadius: "0",
              fontSize: "1.1rem",
              fontFamily: "'Cormorant Garamond', serif",
              color: "var(--gray-300)",
              transition: "all 0.3s ease",
              opacity: isSubmitting ? 0.6 : 1,
            }}
            onFocus={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-300)";
            }}
            onBlur={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-500)";
            }}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
            disabled={isSubmitting}
            style={{
              padding: "1.2rem 1.5rem",
              background: "var(--gray-800)",
              border: "1px solid var(--gray-500)",
              borderRadius: "0",
              fontSize: "1.1rem",
              fontFamily: "'Cormorant Garamond', serif",
              color: "var(--gray-300)",
              transition: "all 0.3s ease",
              opacity: isSubmitting ? 0.6 : 1,
            }}
            onFocus={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-300)";
            }}
            onBlur={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-500)";
            }}
          />
          <textarea
            name="message"
            placeholder="Your Message"
            rows="6"
            value={formData.message}
            onChange={handleChange}
            required
            disabled={isSubmitting}
            style={{
              padding: "1.2rem 1.5rem",
              background: "var(--gray-800)",
              border: "1px solid var(--gray-500)",
              borderRadius: "0",
              fontSize: "1.1rem",
              fontFamily: "'Cormorant Garamond', serif",
              color: "var(--gray-300)",
              resize: "vertical",
              transition: "all 0.3s ease",
              opacity: isSubmitting ? 0.6 : 1,
            }}
            onFocus={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-300)";
            }}
            onBlur={(e) => {
              e.target.style.background = "var(--gray-800)";
              e.target.style.borderColor = "var(--gray-500)";
            }}
          ></textarea>
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              padding: "1.2rem",
              background: isSubmitting ? "var(--gray-700)" : "var(--black)",
              color: "var(--white)",
              border: "2px solid var(--gray-500)",
              borderRadius: "0",
              fontSize: "1rem",
              cursor: isSubmitting ? "not-allowed" : "pointer",
              fontFamily: "'Cinzel', serif",
              letterSpacing: "0.2rem",
              fontWeight: "600",
              transition: "all 0.4s ease",
              boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
              opacity: isSubmitting ? 0.6 : 1,
            }}
            onMouseEnter={(e) => {
              if (!isSubmitting) {
                e.target.style.transform = "translateY(-2px)";
                e.target.style.boxShadow = "0 8px 30px rgba(0, 0, 0, 0.5)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isSubmitting) {
                e.target.style.transform = "translateY(0)";
                e.target.style.boxShadow = "0 4px 20px rgba(0, 0, 0, 0.3)";
              }
            }}
          >
            {isSubmitting ? "SENDING..." : "SEND"}
          </button>
        </motion.form>
      </div>
    </motion.section>
  );
}

export default Contact;