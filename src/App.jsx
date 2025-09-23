import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";

const fetchPlayers = async () => {
  const res = await fetch("/fakeData.json");
  return res.json();
};

const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(100000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  return (
    <>
      <Navbar availableBalance={availableBalance} />
      <Hero />

      <div className="border-2 border-red-300 w-11/12 mx-auto my-7 flex justify-between items-center">
        <h1 className="text-xl font-semibold">Available Players</h1>
        <div className="flex gap-3">
          <button
            onClick={() => setToggle(true)}
            className={`btn ${toggle && "bg-[#E7FE29]"}`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`btn ${toggle || "bg-[#E7FE29]"}`}
          >
            Selected <span>(0)</span>
          </button>
        </div>
      </div>

      {toggle ? (
        <Suspense
          fallback={<span className="loading loading-bars loading-lg"></span>}
        >
          <AvailablePlayers
            setPurchasedPlayers={setPurchasedPlayers}
            purchasedPlayers={purchasedPlayers}
            availableBalance={availableBalance}
            setAvailableBalance={setAvailableBalance}
            playersPromise={playersPromise}
          />
        </Suspense>
      ) : (
        <SelectedPlayers purchasedPlayers={purchasedPlayers} />
      )}
    </>
  );
}

export default App;
