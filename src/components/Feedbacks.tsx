import { FaUserAstronaut, FaLaptopCode, FaDiceD6, FaChalkboardUser } from "react-icons/fa6";

const feedbacks = [
    { name: "Paciente 1", role: "⭐⭐⭐⭐⭐", bio: "Sempre tentei emagrecer com dieta pronta e nunca dava certo. Com o Iarle foi diferente, ele ajustou tudo pra minha rotina, sem radicalismo. Hoje consigo seguir sem sofrimento e finalmente estou tendo resultado de verdade.", icon: FaUserAstronaut },
{ name: "Paciente 2", role: "⭐⭐⭐⭐⭐", bio: "Já treinava há anos, mas não via evolução no shape. O acompanhamento trouxe estratégia de verdade, principalmente na alimentação. Comecei a entender o que fazer e os resultados vieram de forma muito mais consistente.", icon: FaUserAstronaut },
{ name: "Paciente 3", role: "⭐⭐⭐⭐⭐", bio: "O que mais me surpreendeu foi a forma como ele conduz o processo. Não é só dieta, é estratégia e organização da rotina. Isso fez com que eu finalmente conseguisse manter constância, coisa que nunca tinha conseguido antes.", icon: FaUserAstronaut },
{ name: "Paciente 4", role: "⭐⭐⭐⭐⭐", bio: "Eu já tinha tentado várias vezes emagrecer e sempre acabava desistindo. O diferencial foi que o Iarle não passou algo impossível de seguir. Ele ajustou tudo pra minha realidade e isso fez com que eu finalmente conseguisse manter consistência.", icon: FaUserAstronaut },
];

export default function Team() {
    return (
        <section id="feedbacks">
        <div className="container">
        <h2 className="section-title">Depoimentos</h2>
        <div className="section-sub">A prova do que funciona</div>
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
