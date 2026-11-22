import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProdottiPage from "./pages/ProdottiPage";
import NotFoundPage from "./pages/NotFoundPage";



function App() {
  /* Creiamo almeno 3 pagine principali, che per il momento mostreranno del semplice testo
  Homepage (/)
  Chi siamo (/about)
  Prodotti (/prodotti)
  Implementiamo una Navbar visibile in tutte le pagine per navigare tra di esse */




  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" Component={HomePage} />
        <Route path="/about" Component={AboutPage} />
        <Route path="/prodotti" Component={ProdottiPage} />
        <Route path="*" Component={NotFoundPage} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;