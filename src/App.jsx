import { Suspense, useState } from "react";
import "./App.css";
import AvailablePlayers from "./components/AvailablePlayers/AvailablePlayers";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import SelectedPlayers from "./components/SelectedPlayers/SelectedPlayers";
import NewsletterSubscribe from "./components/NewsletterSubscribe/NewsletterSubscribe";
import Footer from "./components/Footer/Footer";

const fetchPlayers = async () => {
  const res = await fetch("/fakeData.json");
  return res.json();
};

const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalance, setAvailableBalance] = useState(10000);
  const [purchasedPlayers, setPurchasedPlayers] = useState([]);

  const removePlayer = (p) => {
    const filteredData = purchasedPlayers.filter(
      (ply) => ply.playerId !== p.playerId
    );
    setPurchasedPlayers(filteredData);
    setAvailableBalance(availableBalance + p.biddingPrice);
  };

  return (
    <>
      <Navbar availableBalance={availableBalance} />
      <Hero />

      <div className="w-11/12 mx-auto my-7 flex justify-between items-center">
        <h1 className="text-xl font-semibold">
          {toggle
            ? "Available Players"
            : `Selected Players(${purchasedPlayers.length}/6)`}
        </h1>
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
            Selected <span>({purchasedPlayers.length})</span>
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
        <SelectedPlayers
          removePlayer={removePlayer}
          purchasedPlayers={purchasedPlayers}
        />
      )}

      <NewsletterSubscribe />
      <Footer />
    </>
  );
}

export default App;
