"use client";

import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaInstagram,
  FaBehance,
  FaLinkedinIn,
} from "react-icons/fa";

export default function Contact() {
  const meuLinkWhatsApp = "https://contato.iarle.com.br";

  return (
    <section id="contact">
      <div className="container">
        <div className="contact-wrapper">
          <div className="contact-info">
            <h3>
              Pare de tentar.<br />
              Comece a aplicar estratégia <span style={{ color: "#00aa00" }}>agora</span>
            </h3>
            <p>
              Vamos juntos com base em estratégia e sem restrições atingir seus
              resultados.
            </p>
            <div className="contact-details">
              <p>
                <FaEnvelope /> 🌿 Planos alimentares personalizados
              </p>
              <p>
                <FaPhoneAlt /> 🥗 Reeducação alimentar sem sofrimento
              </p>
              <p>
                <FaMapMarkerAlt /> 📊 Acompanhamento nutricional contínuo
              </p>
            </div>
            <div
              className="social-icons"
              style={{ justifyContent: "flex-start" }}
            >
              <a href="#">
                <FaInstagram />
              </a>
              <a href="#">
                <FaBehance />
              </a>
              <a href="#">
                <FaLinkedinIn />
              </a>
            </div>
            <button
              onClick={() => window.open(meuLinkWhatsApp, "_blank")}
              className="btn-submit"
            >
              Entre em contato! <FaPaperPlane />
            </button>
          </div>{" "}
          {/* fecha contact-info */}
        </div>{" "}
        {/* fecha contact-wrapper */}
      </div>{" "}
      {/* fecha container */}
    </section>
  );
}
