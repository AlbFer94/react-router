import AppNavbar from "@/components/AppNavbar";

function AboutPage() {
    return (
        <>
            <AppNavbar />
            <main className="main container">
                <h1 className="section-title">Chi Siamo</h1>

                <section>
                    <p style={{ fontSize: "1.1rem", lineHeight: "1.6", color: "#333" }}>
                        Fondata con la passione per la moda e la cura dei dettagli, la nostra boutique online nasce per offrire capi d'abbigliamento moderni, versatili e di alta qualità adatti ad ogni occasione.
                    </p>
                    <p style={{ marginTop: "1rem", lineHeight: "1.6", color: "#555" }}>
                        Crediamo che vestirsi bene significhi sentirsi a proprio agio ed esprimere la propria personalità. Per questo collaboriamo con fornitori fidati e selezioniamo materiali resistenti, confortevoli e prodotti nel rispetto dell'ambiente.
                    </p>
                </section>

                <img
                    src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1200&q=80"
                    alt="Atelier di moda e tessuti"
                    className="hero-image"
                />

                <section style={{ marginTop: "3rem" }}>
                    <h2 className="section-title">I Nostri Valori</h2>
                    <div className="cards-grid">
                        <div className="card">
                            <div className="card-body">
                                <h3>Qualità & Design</h3>
                                <p className="card-description">
                                    Tessuti ricercati e tagli curati nei minimi dettagli per capi che uniscono comfort ed eleganza.
                                </p>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-body">
                                <h3>Moda Sostenibile</h3>
                                <p className="card-description">
                                    Attenzione all'etica produttiva e preferenza per materiali ecologici e durevoli nel tempo.
                                </p>
                            </div>
                        </div>

                        <div className="card">
                            <div className="card-body">
                                <h3>Clienti al Centro</h3>
                                <p className="card-description">
                                    Spedizioni veloci, resi facili entro 30 giorni e assistenza dedicata per ogni esigenza.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
        </>
    );
}

export default AboutPage;
