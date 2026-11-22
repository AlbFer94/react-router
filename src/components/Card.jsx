import { useState } from "react";
import Button from "./Button";

function Card(props) {

    const cardEelements =
    {
        id: props.id,
        title: props.title,
        price: props.price,
        description: props.description,
        category: props.category,
        image: props.image
    }


    const [toggle, setToggle] = useState(false);
    const [isFav, setIsFav] = useState(false);

    function expand() {
        setToggle(!toggle);
    }

    function addToFavorite() {
        setIsFav(!isFav);
    }



    return (
        <article className="card">
            {cardEelements.isNew && <span className="card-badge">New</span>}

            <button onClick={addToFavorite} type="button" className={`card-fav ${isFav ? "card-fav-active" : ""}`} aria-label="Aggiungi ai preferiti">
                {isFav ? "♥" : "♡"}
            </button>

            <div className="card-image">
                <img src={cardEelements.image} alt={cardEelements.title} />
            </div>

            <div className="card-body">
                <h3 className="card-title">{cardEelements.title}</h3>

                {toggle && <p className="card-description">{cardEelements.description}</p>}

                <p className="card-price">€ {cardEelements.price.toFixed(2)}</p>

                <Button onClick={expand} variant={false} label={toggle ? "Mostra Meno" : "Scopri di Più"} />

                <Button variant={true} label="Aggiungi al Carrello" />
            </div>
        </article>
    );
}

export default Card;