import { useState, useEffect } from "react";
import WaterCard from "../components/WaterCard";
import ProgressBar from "../components/ProgressBar";

function Dashboard() {
  const [user, setUser] = useState({});
  const [glasses, setGlasses] = useState(0);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("waterUser"));

    if (data) {
      setUser(data);
    }
  }, []);

  const goal = Number(user.goal) || 8;

  const increase = () => {
    if (glasses < goal) {
      setGlasses(glasses + 1);
    }
  };

  const decrease = () => {
    if (glasses > 0) {
      setGlasses(glasses - 1);
    }
  };

  const reset = () => {
    setGlasses(0);
  };

  // Save today's intake to History
  const submitData = () => {
    const history = JSON.parse(localStorage.getItem("history")) || [];

    const today = new Date().toLocaleDateString("en-GB");

    const newRecord = {
      name: user.name,
      date: today,
      intake: glasses,
      goal: goal,
    };

    history.push(newRecord);

    localStorage.setItem("history", JSON.stringify(history));

    alert("Today's Water Intake Saved Successfully!");

    setGlasses(0);
  };

  return (
    <div className="dashboard">

      <h1>💧 Water Tracker Dashboard</h1>

      <div className="profile-card">

        <h2>User Details</h2>

        <p>
          <strong>Name :</strong> {user.name}
        </p>

        <p>
          <strong>Age :</strong> {user.age}
        </p>

        <p>
          <strong>Gender :</strong> {user.gender}
        </p>

        <p>
          <strong>Daily Goal :</strong> {goal} Glasses
        </p>

      </div>

      <WaterCard
        glasses={glasses}
        increase={increase}
        decrease={decrease}
      />

      <ProgressBar
        glasses={glasses}
        goal={goal}
      />

      <div className="button-group">

        <button
          className="reset-btn"
          onClick={reset}
        >
          🔄 Reset Today's Data
        </button>

        <button
          className="submit-btn"
          onClick={submitData}
        >
          💾 Submit Today's Intake
        </button>

      </div>

    </div>
  );
}

export default Dashboard;