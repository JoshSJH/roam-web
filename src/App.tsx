import { Link, Route, Routes } from "react-router";
import { Header } from "./components/layout/Header";
import { Footer } from "./components/layout/Footer";
import { RouteEffects } from "./components/layout/RouteEffects";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Adopt } from "./pages/Adopt";
import { Cats } from "./pages/Cats";
import { Contact } from "./pages/Contact";
import { Donate } from "./pages/Donate";
export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div id="home" />
      <RouteEffects />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/adopt" element={<Adopt />} />
          <Route path="/cats" element={<Cats />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/donate" element={<Donate />} />
          <Route
            path="*"
            element={
              <div className="container section not-found">
                <p className="eyebrow">Page not found</p>
                <h1>Let’s find your way back.</h1>
                <p>The page you’re looking for isn’t here.</p>
                <Link className="text-link" to="/">
                  Return to the homepage
                </Link>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
