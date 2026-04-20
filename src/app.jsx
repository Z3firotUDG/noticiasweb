import { BrowserRouter, Routes, Route } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import Home from "./pages/Home";
import Category from "./pages/Category";
import Article from "./pages/Article";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/categoria/:name" element={<Category />} />
          <Route path="/articulo/:id" element={<Article />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
