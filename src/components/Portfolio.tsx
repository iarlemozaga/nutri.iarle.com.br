const projects = [
    { title: "NeoVerse Labs", category: "Interactive platform + AI integration", img: "https://picsum.photos/id/20/600/400" },
{ title: "Iarle x Nike", category: "AR Campaign & immersive retail", img: "https://picsum.photos/id/26/600/400" },
{ title: "Fusion Festival", category: "Brand identity & motion design", img: "https://picsum.photos/id/91/600/400" },
];

export default function Portfolio() {
    return (
        <section id="work">
        <div className="container">
        <h2 className="section-title">Selected projects</h2>
        <div className="section-sub">Digital artifacts that define modern culture.</div>
        <div className="portfolio-grid">
        {projects.map((p, idx) => (
            <div key={idx} className="portfolio-item">
            <div className="portfolio-img" style={{ backgroundImage: `url(${p.img})` }}></div>
            <div className="portfolio-overlay">
            <h4>{p.title}</h4>
            <p>{p.category}</p>
            </div>
            </div>
        ))}
        </div>
        </div>
        </section>
    );
}
