import { FaTwitter, FaInstagram, FaDribbble, FaGithub, FaHeart } from "react-icons/fa";

export default function Footer() {
    return (
        <footer>
        <div className="container">
        <div className="social-icons">
        <a href="#"><FaTwitter /></a>
        <a href="#"><FaInstagram /></a>
        <a href="#"><FaDribbble /></a>
        <a href="#"><FaGithub /></a>
        </div>
        <p>© 2026 Iarle Nutricionista</p>
        </div>
        </footer>
    );
}
