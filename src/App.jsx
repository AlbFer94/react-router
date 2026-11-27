import { BrowserRouter, Routes, Route } from "react-router";
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProdottiPage from "./pages/ProdottiPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProdottiDetailPage from "./pages/ProdottiDetailPage";
import LowPriceContext from "./context/LowPriceContext";
import { useState } from "react";



function App() {

  const [lowPrice, setLowPrice] = useState(true);

  const datiDaCondividere = {
    lowPrice,
    setLowPrice,
  }

  return (
    <LowPriceContext.Provider value={datiDaCondividere}>
      <BrowserRouter>
        <Routes>
          <Route path="/" Component={HomePage} />
          <Route path="/about" Component={AboutPage} />
          <Route path="/prodotti" Component={ProdottiPage} />
          <Route path="/prodotti/:id" Component={ProdottiDetailPage} />
          <Route path="*" Component={NotFoundPage} />
        </Routes>
      </BrowserRouter>
    </LowPriceContext.Provider>
  );
}

export default App;