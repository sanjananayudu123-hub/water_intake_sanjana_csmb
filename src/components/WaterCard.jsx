function WaterCard({ glasses, increase, decrease }) {

  return (

    <div className="water-card">

      <h1>{glasses}</h1>

      <h3>Glasses Consumed Today</h3>

      <div className="btn-group">

        <button className="plus-btn" onClick={increase}>
          +
        </button>

        <button className="minus-btn" onClick={decrease}>
          -
        </button>

      </div>

    </div>

  );

}

export default WaterCard;