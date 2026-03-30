import { FaPaintbrush, FaCode, FaChartLine, FaCube } from "react-icons/fa6";

const services = [
    { icon: FaPaintbrush, title: "Brand Identity", desc: "From visual identity to tone of voice, we shape unforgettable brand worlds." },
{ icon: FaCode, title: "Web Development", desc: "High-performance, animated websites with smooth UX and future-proof code." },
{ icon: FaChartLine, title: "Growth Strategy", desc: "Data-driven marketing & SEO strategies that scale your business." },
{ icon: FaCube, title: "Motion & 3D", desc: "Immersive animations, product films, and interactive 3D experiences." },
];

export default function Services() {
    return (
        <section id="services">
        <div className="container">
        <h2 className="section-title">What we deliver</h2>
        <div className="section-sub">Precision crafted services to elevate your digital presence.</div>
        <div className="services-grid">
        {services.map((s, idx) => (
            <div key={idx} className="service-card">
            <div className="service-icon"><s.icon /></div>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
            </div>
        ))}
        </div>
        </div>
        </section>
    );
}
