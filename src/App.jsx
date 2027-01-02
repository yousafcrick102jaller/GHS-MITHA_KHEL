import Header from "./Components/Header.jsx";
import Hero from "./Components/Hero.jsx";
import Footer from "./Components/Footer.jsx";
import "./App.css";
function App() {
    return (
        <div className="app-shell">
            <Header />
            <main>
                <Hero />
            </main>
            <Footer />
        </div>
    )
}
export default App;