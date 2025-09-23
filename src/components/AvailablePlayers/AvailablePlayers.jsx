import { use } from "react";
import Player from "../Player/Player";

const AvailablePlayers = ({
  playersPromise,
  availableBalance,
  setAvailableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  const players = use(playersPromise);
  console.log(players);
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-20 w-11/12 mx-auto">
      {players.map((player) => (
        <Player
          setPurchasedPlayers={setPurchasedPlayers}
          purchasedPlayers={purchasedPlayers}
          availableBalance={availableBalance}
          setAvailableBalance={setAvailableBalance}
          key={player.playerId}
          player={player}
        />
      ))}
    </div>
  );
};

export default AvailablePlayers;
