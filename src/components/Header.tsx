"use client";

import { useState } from "react";
import { FaBars } from "react-icons/fa";

export default function Header() {
    const [menuOpen, setMenuOpen] = useState(false);

    const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
        e.preventDefault();
        setMenuOpen(false);
        const element = document.getElementById(id);
        if (element) element.scrollIntoView({ behavior: "smooth" });
    };

    return (
        <header>
        <div className="container navbar">
        <div className="logo">Iarle<span>Nutricionista</span></div>
        <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
        <li><a href="#home" onClick={(e) => handleLinkClick(e, "home")}>Home</a></li>
        <li><a href="#services" onClick={(e) => handleLinkClick(e, "services")}>Services</a></li>
        {/* <li><a href="#work" onClick={(e) => handleLinkClick(e, "work")}>Work</a></li>*/}
        <li><a href="#team" onClick={(e) => handleLinkClick(e, "team")}>Team</a></li>
        <li><a href="#contact" onClick={(e) => handleLinkClick(e, "contact")}>Contact</a></li>
        </ul>
        <div className="menu-btn" onClick={() => setMenuOpen(!menuOpen)}>
        <FaBars />
        </div>
        </div>
        </header>
    );
}
