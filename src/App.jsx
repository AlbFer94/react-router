import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProdottiPage from "./pages/ProdottiPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProdottiDetailPage from "./pages/ProdottiDetailPage";



function App() {

  /* Ora che abbiamo un catalogo, il nostro ecommerce è praticamente pronto!
Possiamo prevedere una pagina per ogni prodotto usando le rotte parametriche.

Ogni prodotto sarà cliccabile (con <Link>) e rimanderà a /prodotti/id
Creiamo l'apposita rotta, in modo che legga l'id.
Creiamo l'apposita pagina, che recupera l'id e lo usa per effettuare una chiamata a: fakestoreapi.com/products/id
Infine fermiamoci pure ad ammirare il frutto di tanto lavoro  */
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={HomePage} />
        <Route path="/about" Component={AboutPage} />
        <Route path="/prodotti" Component={ProdottiPage} />
        <Route path="/prodotti/:id" Component={ProdottiDetailPage} />
        <Route path="*" Component={NotFoundPage} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;