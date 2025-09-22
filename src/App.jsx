import "./App.css";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";

function App() {
  return (
    <>
      <header className="w-11/12 mx-auto">
        <Navbar />
        <Hero />
      </header>
      <main></main>
    </>
  );
}

export default App;
