import AppNavbar from "@/components/AppNavbar";
import Card from "@/components/Card";
import { useEffect, useState } from "react";
import { Link } from 'react-router';
import { useContext } from "react";
import LowPriceContext from "@/context/LowPriceContext";

function ProdottiPage() {
    const datiGlobali = useContext(LowPriceContext);

    /* A questo punto, nella pagina dei prodotti possiamo recuperare un array di prodotti da: fakestoreapi.com/products.
  Salviamoli in uno state che verrà iterato in pagina, mostrando varie card.
  Mostriamo almeno "title", "price" e "image". */

    const [prodotti, setProdotti] = useState([]);

    useEffect(loadProducts, []); //recupero i prodotti dall'API all'avvio della pagina.

    function loadProducts() {

        const url = 'https://fakestoreapi.com/products';

        fetch(url)
            .then(response => {
                if (!response.ok) { throw new Error("Chiamata non ok"); }
                return response.json();
            })
            .then(data => {
                setProdotti(data);
            })
            .catch(error => {
                console.error("qualcosa è andato storto");
            });
    }

    function onLowPrice() {
        const arrayFiltrato = prodotti.filter(item => item.price <= 30);

        datiGlobali.setLowPrice(true);
        setProdotti(arrayFiltrato);
    }

    function resettaFiltri() {
        datiGlobali.setLowPrice(false);
        loadProducts();
    }

    return (
        <>
            <AppNavbar />
            <main className="main">
                <div className="container">

                    <h1 className="section-title">I Nostri Prodotti</h1>
                    <button onClick={onLowPrice}>Filtra</button>
                    <button onClick={resettaFiltri}>Resetta Filtri</button>

                    <div className="cards-grid">
                        {/* qui vanno le cards */}
                        {prodotti.map((item, index) =>
                            <Link key={index} to={`/prodotti/${item.id}`}>
                                <Card
                                    key={item.id}
                                    title={item.title}
                                    price={item.price}
                                    description={item.description}
                                    category={item.category}
                                    image={item.image}
                                />
                            </Link>
                        )}

                    </div>
                </div>
            </main>

        </>
    )
}

export default ProdottiPage;