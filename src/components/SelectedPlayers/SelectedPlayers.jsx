import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ purchasedPlayers, removePlayer }) => {
  return (
    <div className="w-11/12 mx-auto">
      <div className="mt-10 mb-28">
        {purchasedPlayers.map((player) => (
          <SelectedCard
            removePlayer={removePlayer}
            key={player.playerId}
            player={player}
          />
        ))}

        <button className="btn mt-5 bg-[#E7FE29] hover:bg-[#fbfe9e] duration-300 ease-in-out">
          Add More Player
        </button>
      </div>
    </div>
  );
};

export default SelectedPlayers;
