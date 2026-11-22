import { NavLink } from "react-router";
import Logo from "./Logo";

function AppNavbar() {

    return (
        <header className="header">
            <div className="container header-container">
                <div id="logo-titolo">
                    <Logo titolo="React Practice" sottotesto="Progetto sandBox per React-Routes" />
                </div>

                <nav>

                    <ul className="nav-list">
                        <li>
                            <NavLink to="/">Home</NavLink>
                        </li>
                        <li>
                            <NavLink to="/about">Chi Siamo</NavLink>
                        </li>
                        <li>
                            <NavLink to="/prodotti">I Nostri Prodotti</NavLink>
                        </li>
                        <li>
                            <button type="button" className="cart-link">
                                Carrello
                            </button>
                        </li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export default AppNavbar;
