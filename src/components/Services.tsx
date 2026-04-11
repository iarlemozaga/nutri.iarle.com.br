import { FaUserDoctor, FaClipboardList, FaChartLine, FaMobileScreenButton } from "react-icons/fa6";

const services = [
    { icon: FaUserDoctor, title: "Consulta completa", desc: "Avaliação estratégica e individualizada, considerando sua rotina, histórico e objetivos para estruturar um plano realmente aplicável no dia a dia." },
{ icon: FaClipboardList, title: "Prescrição imediata", desc: "Entrega de estratégia alimentar personalizada, baseada em ciência e adaptada à sua realidade, já pronta para aplicação após a consulta." },
{ icon: FaChartLine, title: "Acompanhamento semanal", desc: "Ajustes contínuos e direcionamento estratégico para manter consistência, corrigir falhas e garantir evolução ao longo do processo." },
{ icon: FaMobileScreenButton, title: "Monitoramento remoto", desc: "Suporte e acompanhamento à distância para garantir aplicação do método na rotina, com ajustes rápidos conforme sua evolução." },
];

export default function Services() {
    return (
        <section id="services">
        <div className="container">
        <h2 className="section-title">Como funciona o atendimento?</h2>
        <div className="section-sub">Estratégia nutricional baseada em ciência, adaptada à sua rotina para gerar resultados consistentes.</div>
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
