import Header from "./Components/Header";
import { Routes, Route } from "react-router-dom";
import Footer from "./Components/Footer";
import Landingpage from "./Components/Landingpage";
import CategoryPage from "./Pages/CategoryPage";
// import ColExamples from "./ColExamples";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Landingpage />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
      </Routes>
      <Footer />
    </>
  );
}
export default App;
