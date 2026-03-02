import { Route, Routes } from "react-router-dom";
import Footer from "./Components/Footer/Footer";
import Haeder from "./Components/Header/Haeder";
import HomePage from "./Pages/HomePage";
import ProductListingPage from "./Pages/ProductListingPage";
import ProductDetail from "./Pages/ProductDetail";
import HotOffersPage from "./Pages/HotOffersPage";
import GiftBoxesPage from "./Pages/GiftBoxesPage";
import HelpPage from "./Pages/HelpPage";

// Route configuration — add new routes here
const appRoutes = [
  { path: "/", element: <HomePage /> },
  { path: "/products", element: <ProductListingPage /> },
  { path: "/products/product-details", element: <ProductDetail /> },
  { path: "/hot-offers", element: <HotOffersPage /> },
  { path: "/gift-boxes", element: <GiftBoxesPage /> },
  { path: "/help", element: <HelpPage /> },
];


function App() {
  return (
    <>
      <Haeder />

      <main className="compnents-container flex flex-col gap-5 py-3.75 px-20">
        <Routes>
          {appRoutes.map(({ path, element }) => (
            <Route key={path} path={path} element={element} />
          ))}
        </Routes>
      </main>

      <Footer />
    </>
  );
}

export default App;
