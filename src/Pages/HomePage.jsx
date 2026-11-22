import AppNavbar from "@/components/AppNavbar";

function HomePage() {
    return (
        <>
            <AppNavbar />
            <main className="main container">
                <h1 className="section-title">Nuova Collezione Abbigliamento</h1>
                <p>
                    Scopri le ultime tendenze di moda e i nuovi arrivi della nostra collezione: stile, eleganza e comfort per ogni occasione.
                </p>
                <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80"
                    alt="Negozio di abbigliamento e collezione moda"
                    className="hero-image"
                />
            </main>
        </>
    );
}

export default HomePage;
