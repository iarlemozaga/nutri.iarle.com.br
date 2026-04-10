"use client";

import { useState } from "react";
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaPaperPlane, FaInstagram, FaBehance, FaLinkedinIn } from "react-icons/fa";

export default function Contact() {
    const [formData, setFormData] = useState({ name: "", email: "", message: "" });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        alert("✨ Obrigado! Sua mensagem foi enviada. We'll be in touch soon.");
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <section id="contact">
        <div className="container">
        <div className="contact-wrapper">
        <div className="contact-info">
        <h3>Cansado(a) <br />de se <span style={{ color: "#ff5e7e" }}>frustrar?</span>.</h3>
        <p>Vamos juntos com base em estratégia e sem restrições atingir seus resultados.</p>
        <div className="contact-details">
        <p><FaEnvelope /> 🌿 Planos alimentares personalizados</p>
        <p><FaPhoneAlt /> 🥗 Reeducação alimentar sem sofrimento</p>
        <p><FaMapMarkerAlt /> 📊 Acompanhamento nutricional contínuo</p>
        </div>
        <div className="social-icons" style={{ justifyContent: "flex-start" }}>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaBehance /></a>
        <a href="#"><FaLinkedinIn /></a>
        </div>
        <button type="submit" className="btn-submit">Send message <FaPaperPlane /></button>
        </form>
        </div>
        </div>
        </section>
    );
}
