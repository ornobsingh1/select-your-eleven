import { Suspense } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";

const fetchPlayers = async () => {
  const res = await fetch("/fakeData.json");
  return res.json();
};

function App() {
  const playersPromise = fetchPlayers();
  return (
    <>
      <Navbar />
      <Hero />
      <Suspense
        fallback={<span className="loading loading-bars loading-lg"></span>}
      >
        <AvailablePlayers playersPromise={playersPromise} />
      </Suspense>
    </>
  );
}

export default App;
