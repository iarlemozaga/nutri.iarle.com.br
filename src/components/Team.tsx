import { FaUserAstronaut, FaLaptopCode, FaDiceD6, FaChalkboardUser } from "react-icons/fa6";

const feedbacks = [
    { name: "Teste1", role: "Creative Director", bio: "15+ years pushing creative boundaries, ex-London & São Paulo.", icon: FaUserAstronaut },
{ name: "Teste2", role: "Tech Lead", bio: "Full-stack architect, WebGL & animation enthusiast.", icon: FaLaptopCode },
{ name: "Test3", role: "Motion Director", bio: "Cinema 4D & After Effects wizard, award-winning short films.", icon: FaDiceD6 },
{ name: "Test4", role: "Strategy Head", bio: "Data storytelling & brand growth specialist.", icon: FaChalkboardUser },
];

export default function Team() {
    return (
        <section id="feedbacks">
        <div className="container">
        <h2 className="section-title">Depoimentos</h2>
        <div className="section-sub">A prova do que funciona .</div>
        <div className="feedbacks-grid">
        {feedbacks.map((m, idx) => (
            <div key={idx} className="feedbacks-member">
            <div className="member-avatar"><m.icon /></div>
            <h3>{m.name}</h3>
            <div className="feedbacks-role">{m.role}</div>
            <p className="feedbacks-bio">{m.bio}</p>
            </div>
        ))}
        </div>
        </div>
        </section>
    );
}
