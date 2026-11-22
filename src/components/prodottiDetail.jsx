import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";

function ProdottiDetail() {

    const [prodotti, setProdotti] = useState([]);
    const { id } = useParams();
    const navigate = useNavigate();

    useEffect(loadProducts, []); //recupero i prodotti dall'API all'avvio della pagina.

    function loadProducts() {

        const url = `https://fakestoreapi.com/products/${id}`;

        fetch(url)
            .then(response => {
                if (!response.ok) { throw new Error("Chiamata non ok"); }
                return response.json();
            })
            .then(data => {
                console.log(data);
                setProdotti(data);
            })
            .catch(error => {
                console.error("qualcosa è andato storto");
                navigate("/prodotti");
            });
    }

    return (
        <>
            <main className="main">
                <div className="container">
                    <div className="product-detail-back">
                        <Link to="/prodotti" className="back-link">← Torna a tutti i prodotti</Link>
                    </div>

                    <article className="product-detail">
                        {/* Immagine / Media */}
                        <div className="product-detail-media">
                            <span className="product-detail-badge">Nuovo Arrivo</span>
                            <img
                                src={prodotti.image}
                                alt={prodotti.title}
                                className="product-detail-img"
                            />
                        </div>

                        {/* Scheda informativa dedicata */}
                        <div className="product-detail-info">
                            <span className="product-detail-category">{prodotti.category}</span>
                            <h1 className="product-detail-title">{prodotti.title}</h1>

                            <div className="product-detail-rating">
                                <span className="stars">★★★★☆</span>
                                <span className="rating-text">{prodotti.rating?.rate}({prodotti.rating?.count} recensioni verificate)</span>
                            </div>

                            <div className="product-detail-price-box">
                                <span className="product-detail-price">€ {prodotti.price}</span>
                                <span className="product-detail-original-price">€ 139.90</span>
                                <span className="product-detail-discount">-21%</span>
                            </div>

                            <p className="product-detail-description">
                                {prodotti.description}
                            </p>

                            {/* Selettore taglie */}
                            <div className="product-detail-options">
                                <span className="options-label">Seleziona Taglia:</span>
                                <div className="size-selector">
                                    <button type="button" className="size-btn">S</button>
                                    <button type="button" className="size-btn active">M</button>
                                    <button type="button" className="size-btn">L</button>
                                    <button type="button" className="size-btn">XL</button>
                                </div>
                            </div>

                            {/* Azioni */}
                            <div className="product-detail-actions">
                                <button type="button" className="btn btn-primary btn-large">
                                    Aggiungi al Carrello
                                </button>
                                <button type="button" className="btn btn-secondary btn-large">
                                    ♥ Aggiungi ai Preferiti
                                </button>
                            </div>

                            {/* Vantaggi e Garanzie */}
                            <ul className="product-detail-perks">
                                <li>✓ Spedizione gratuita per ordini superiori a 50€</li>
                                <li>✓ Reso facile entro 30 giorni</li>
                                <li>✓ Pagamenti sicuri al 100%</li>
                            </ul>
                        </div>
                    </article>
                </div>
            </main>
        </>
    );
}

export default ProdottiDetail;
