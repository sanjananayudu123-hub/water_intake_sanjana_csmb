import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    name: "",
    age: "",
    gender: "",
    goal: 8,
  });

  const handleChange = (e) => {
    setUser({
      ...user,
      [e.target.name]: e.target.value,
    });
  };

  const startTracking = () => {
    if (!user.name || !user.age || !user.gender) {
      alert("Please fill all the details.");
      return;
    }

    localStorage.setItem("waterUser", JSON.stringify(user));

    navigate("/dashboard");
  };

  return (
    <div className="home-page">

      <div className="home-card">

        <h1>Welcome 👋</h1>

        <p>Enter your details to start tracking your daily water intake.</p>

        <input
          type="text"
          name="name"
          placeholder="Enter Full Name"
          value={user.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={user.age}
          onChange={handleChange}
        />

        <select
          name="gender"
          value={user.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
          <option value="Other">Other</option>
        </select>

        <input
          type="number"
          name="goal"
          value={user.goal}
          onChange={handleChange}
        />

        <button
          className="start-btn"
          onClick={startTracking}
        >
          Start Tracking
        </button>

      </div>

    </div>
  );
}

export default Home;