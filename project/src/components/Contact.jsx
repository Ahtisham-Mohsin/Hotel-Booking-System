import React, { useState } from "react";
import { contactAPI } from "../services/apiService";
import "./Contact.css";

const Contact = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setLoading(true);

    try {
      const response = await contactAPI.create({ name, email, message });
      if (response.success) {
        setSuccess("Message sent successfully! We'll get back to you soon.");
        setName("");
        setEmail("");
        setMessage("");
      }
    } catch (err) {
      setError("Failed to send message. Please try again.");
      console.error("Contact form error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="contactp" id="contact">
      <div className="hea">
        <h1>Contact Us</h1>
        <p>Have questions or want to make a reservation? We'd love to hear from you!</p>
      </div>

      <div className="contact-container">
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            {success && <div className="success-message">{success}</div>}
            {error && <div className="error-message">{error}</div>}
            
            <div className="group">
              <input 
                type="text" 
                placeholder="Your Name" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                required 
                disabled={loading}
              />
              <input 
                type="email" 
                placeholder="Your Email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
                disabled={loading}
              />
            </div>
            <textarea 
              rows="5" 
              placeholder="Your Message" 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              required
              disabled={loading}
            ></textarea>
            <button type="submit" className="contact-btn" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>

        <div className="contact-info">
          <p><strong>Address:</strong> RoyalStay Hotel, Lahore</p>
          <p><strong>Phone:</strong> +92 300 1234567</p>
          <p><strong>Email:</strong> info@royalstay.com</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;