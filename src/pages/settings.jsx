import { useState, useEffect } from "react";

function Settings() {

  const [user, setUser] = useState({
    name: "",
    age: "",
    gender: "",
    goal: 8
  });

  useEffect(() => {

    const data = JSON.parse(localStorage.getItem("waterUser"));

    if (data) {
      setUser(data);
    }

  }, []);

  const handleChange = (e) => {

    setUser({
      ...user,
      [e.target.name]: e.target.value
    });

  };

  const saveChanges = () => {

    localStorage.setItem("waterUser", JSON.stringify(user));

    alert("Settings Saved Successfully");

  };

  const resetData = () => {

    localStorage.removeItem("waterUser");

    alert("All Data Reset");

    setUser({
      name: "",
      age: "",
      gender: "",
      goal: 8
    });

  };

  return (

    <div className="settings-container">

      <div className="settings-card">

        <h1>⚙ Settings</h1>

        <div className="form-group">

          <label>Full Name</label>

          <input
            type="text"
            name="name"
            value={user.name}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Age</label>

          <input
            type="number"
            name="age"
            value={user.age}
            onChange={handleChange}
          />

        </div>

        <div className="form-group">

          <label>Gender</label>

          <select
            name="gender"
            value={user.gender}
            onChange={handleChange}
          >
            <option>Male</option>
            <option>Female</option>
            <option>Other</option>
          </select>

        </div>

        <div className="form-group">

          <label>Daily Goal (Glasses)</label>

          <input
            type="number"
            name="goal"
            value={user.goal}
            onChange={handleChange}
          />

        </div>

        <div className="btn-section">

          <button
            className="save-btn"
            onClick={saveChanges}
          >
            💾 Save Changes
          </button>

          <button
            className="delete-btn"
            onClick={resetData}
          >
            🗑 Reset Data
          </button>

        </div>

      </div>

    </div>

  );

}

export default Settings;