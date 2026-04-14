import { FaTwitter, FaInstagram, FaDribbble, FaGithub, FaHeart } from "react-icons/fa";

export default function Footer() {
    return (
        <footer>
        <div className="container">
        <div className="social-icons">
        <a href="https://instagram.com/iarle.nutri"><FaInstagram /></a>
        <a href="https://links.iarle.com.br"><FaDribbble /></a>
        <a href="https://gitlab.com/iarlemozaga/nutri.iarle.com.br"><FaGithub /></a>
        </div>
        <p>© 2026 Iarle Nutricionista. Todos os direitos reservados</p>
        </div>
        </footer>
    );
}
