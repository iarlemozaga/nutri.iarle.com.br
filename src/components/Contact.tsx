"use client";

import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaInstagram, FaBehance, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("✨ Thanks! Your message has been sent. We'll be in touch soon.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact">
        <div className="container">
        <div className="contact-wrapper">
        <div className="contact-info">
        <h3>Let's create <br />something <span style={{ color: "#ff5e7e" }}>unforgettable</span>.</h3>
        <p>Whether you have a bold idea or a full brief, we're ready to bring it to life.</p>
        <div className="contact-details">
        <p><FaEnvelope /> contato@iarle.com.br</p>
        <p><FaPhoneAlt /> +55 (11) 99999-8888</p>
        <p><FaMapMarkerAlt /> Rio de Janeiro</p>
        </div>
        <div className="social-icons" style={{ justifyContent: "flex-start" }}>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaBehance /></a>
        <a href="#"><FaLinkedinIn /></a>
        </div>
        </div>
        <form onSubmit={handleSubmit}>
        <div className="form-group">
        <input type="text" placeholder="Your name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
        </div>
        <div className="form-group">
        <input type="email" placeholder="Email address" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} required />
        </div>
        <div className="form-group">
        <textarea rows={4} placeholder="Tell us about your project..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}></textarea>
        </div>
        <button type="submit" className="btn-submit">Send message <FaPaperPlane /></button>
        </form>
        </div>
        </div>
        </section>
    );
}
