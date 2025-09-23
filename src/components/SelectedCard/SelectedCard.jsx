const SelectedCard = ({ player, removePlayer }) => {
  const handleRemove = () => {
    removePlayer(player);
  };
  return (
    <div className="flex justify-between items-center border rounded-xl mt-4">
      <div className="flex justify-center items-center">
        <img
          className="w-36 h-24 object-cover rounded-xl p-3 mr-4"
          src={player.image}
          alt=""
        />
        <div>
          <p className="text-xs md:text-base font-medium">
            Name: <span className="text-gray-600">{player.name}</span>
          </p>
          <p className="text-xs md:text-base font-medium">
            Batting: <span className="text-gray-600">{player.battingType}</span>
          </p>
          <p className="text-xs md:text-base font-medium">
            Bowling: <span className="text-gray-600">{player.bowlingType}</span>
          </p>
        </div>
      </div>
      <div className="p-3">
        <div className="flex justify-end mr-2 mb-2">
          <button
            onClick={handleRemove}
            className="btn px-3 hover:bg-red-600 duration-300 ease-in-out hover:text-white"
          >
            <i className="fa-solid fa-trash-can"></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default SelectedCard;
