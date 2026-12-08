
import { BrowserRouter, Route, Routes, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect } from "react";

import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import SelectedWork from "../components/SelectedWork.jsx";
import Disciplines from "../components/Disciplines.jsx";
import AboutExperience from "../components/AboutExperience.jsx";
import Footer from "../components/Footer.jsx";
// Home loads immediately; the other pages load when first visited.
const About = lazy(() => import("./About.jsx"));
const Work = lazy(() => import("./Work.jsx"));
const ProjectDetail = lazy(() => import("./ProjectDetail.jsx"));
const NotFound = lazy(() => import("./NotFound.jsx"));
import useDocumentTitle from "../hooks/useDocumentTitle.js";

function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      requestAnimationFrame(() => {
        document.querySelector(hash)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

function Home() {
  useDocumentTitle();

  return (
    <main id="home">
      <Hero />
      <SelectedWork />
      <Disciplines />
      <AboutExperience />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      {/* Lets keyboard users jump past the navigation */}
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <div id="main-content" tabIndex={-1}>
        <Suspense fallback={<main className="route-loading" aria-busy="true" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/work" element={<Work />} />
            <Route path="/about" element={<About />} />
            <Route path="/work/:id" element={<ProjectDetail />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </div>
      <Footer />
    </BrowserRouter>
  );
}
