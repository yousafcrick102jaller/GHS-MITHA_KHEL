import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import Hero from "./Components/Hero";
import About from "./Pages/About";
import Gallery from "./Pages/Gallery";
import Contact from "./Pages/Contact";
import Result from "./Components/Result";
import BoardResult from "./components/BoardResult";
import Team from "./components/Team";
import "./App.css";

function App() {
    const loaderStorageKey = "ghs-mitha-khel-loader-shown";
    const [showLoader, setShowLoader] = useState(
        () => sessionStorage.getItem(loaderStorageKey) !== "true",
    );
    const [loaderExiting, setLoaderExiting] = useState(false);

    useEffect(() => {
        const clearLoaderFlag = () => {
            sessionStorage.removeItem(loaderStorageKey);
        };

        window.addEventListener("beforeunload", clearLoaderFlag);
        return () => {
            window.removeEventListener("beforeunload", clearLoaderFlag);
        };
    }, [loaderStorageKey]);

    useEffect(() => {
        if (!showLoader) {
            return;
        }

        sessionStorage.setItem(loaderStorageKey, "true");
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        const timer = window.setTimeout(() => {
            setLoaderExiting(true);
        }, 2500);

        return () => {
            window.clearTimeout(timer);
            document.body.style.overflow = previousOverflow;
        };
    }, [loaderStorageKey, showLoader]);

    const handleLoaderAnimationEnd = (event) => {
        if (
            event.target === event.currentTarget &&
            event.animationName === "loader-fade-out"
        ) {
            setShowLoader(false);
        }
    };

    return (
        <>
            {showLoader && (
                <div
                    className={`loader-screen${loaderExiting ? " loader-screen--exiting" : ""}`}
                    role="status"
                    aria-live="polite"
                    aria-label="Loading GHS Mitha Khel"
                    onAnimationEnd={handleLoaderAnimationEnd}
                >
                    <div className="loader-content">
                        <img
                            className="loader-logo"
                            src="/info/G_H_S%20LOGO.jpg"
                            alt="GHS Mitha Khel school crest"
                        />
                        <p className="loader-name">GHS Mitha Khel</p>
                        <div className="loader-track" aria-hidden="true">
                            <div className="loader-bar" />
                        </div>
                    </div>
                </div>
            )}
            <BrowserRouter>
                <Header />
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/gallery" element={<Gallery />} />
                    <Route path="/contact" element={<Contact />} />
                    <Route path="/result" element={<Result />} />
                    <Route path="/board-result" element={<BoardResult />} />
                    <Route path="/team" element={<Team />} />
                </Routes>
                <Footer />
            </BrowserRouter>
        </>
    );
}
export default App;