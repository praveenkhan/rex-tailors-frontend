import { BrowserRouter, Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/ScrollToTop";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home        from "./pages/Home";
import Services    from "./pages/Services";
import ContactPage from "./pages/ContactPage";
import Gallery     from "./pages/Gallery";
import About       from "./pages/About";

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div style={styles.app}>
        <Navbar />
        <main style={styles.main}>
          <Routes>
            <Route path="/"         element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact"  element={<ContactPage />} />
            <Route path="/our-work" element={<Gallery />} />
            <Route path="/about"    element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

const styles = {
  app: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
  },
  main: {
    flex: 1,
  },
};

export default App;
