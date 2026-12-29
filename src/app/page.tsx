import "./landing.css";

export default function Home() {
  return (
<main className="hero" aria-labelledby="headline">
  <div className="scene"><img src="/landing/kakatiya-thoranam.jpg" alt="Cinematic architectural illustration inspired by Kakatiya Kala Thoranam, showing the entire gateway and stone sculpture" fetchPriority="high" /></div>
  <header className="identity">
    <img className="seal" src="/landing/iia-tc-seal.webp" alt="Official Indian Institute of Architects Telangana Chapter seal" width="2048" height="2048" />
    <div className="brand"><span className="brand-name">Indian Institute of Architects</span><span className="chapter">Telangana Chapter</span></div>
  </header>
  <section className="message">
    <div className="rule" aria-hidden="true"></div>
    <h1 id="headline"><span>Rooted in Legacy.</span><em>Designed for Tomorrow.</em></h1>
    <p className="copy"><span>Honouring our architectural heritage.</span><span>Enabling meaningful connections.</span><span>Creating new possibilities for the profession.</span></p>
  </section>
  <div className="status"><div className="rule" aria-hidden="true"></div>A new digital experience<br /> is taking shape.<div className="contact">For enquiries and communication<br /><a href="mailto:reach@iiatelangana.com">reach@iiatelangana.com</a></div></div>
  <div className="credit">Architectural illustration inspired by Kakatiya Kala Thoranam</div>
</main>
  );
}
