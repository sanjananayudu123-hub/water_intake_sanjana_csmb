function ProgressBar({ glasses, goal }) {

  const progress = (glasses / goal) * 100;

  return (

    <div className="progress-section">

      <div className="progress">

        <div
          className="progress-fill"
          style={{ width: `${progress}%` }}
        ></div>

      </div>

      <h3>
        {glasses} / {goal} Glasses
      </h3>

    </div>

  );

}

export default ProgressBar;