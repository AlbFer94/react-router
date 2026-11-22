import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./Pages/HomePage";
import AboutPage from "./Pages/AboutPage";
import ProdottiPage from "./Pages/ProdottiPage";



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
      </Routes>
    </BrowserRouter>
  );
}

export default App;