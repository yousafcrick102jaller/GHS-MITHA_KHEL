import Header from "./Components/Header.jsx";
import Hero from "./Components/Hero.jsx";
import "./App.css";
function App() {
    return (
        <div className="app-shell">
            <Header />
            <main>
                <Hero />
            </main>
        </div>
    )
}
export default App;