"use client";

import { useState } from "react";
import { FaBars } from "react-icons/fa";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
  ) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header>
      <div className="container navbar">
        <div className="logo">
          Iarle<span>Nutricionista</span>
        </div>
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
          <li>
            <a href="#home" onClick={(e) => handleLinkClick(e, "home")}>
              Início
            </a>
          </li>
          <li>
          <a href="sobre" onClick={(e) => handleLinkClick(e, "sobre")}>
          Sobre
          </a>
          </li>
          <li>
            <a href="#services" onClick={(e) => handleLinkClick(e, "services")}>
              Planos
            </a>
          </li>
          {/* <li><a href="#work" onClick={(e) => handleLinkClick(e, "work")}>Work</a></li>*/}
          <li>
            <a
              href="#feedbacks"
              onClick={(e) => handleLinkClick(e, "feedbacks")}
            >
              Feedbacks
            </a>
          </li>
          <li>
            <a href="#contact" onClick={(e) => handleLinkClick(e, "contact")}>
              Contato
            </a>
          </li>
        </ul>
        <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
          <FaBars />
        </div>
      </div>
    </header>
  );
}
