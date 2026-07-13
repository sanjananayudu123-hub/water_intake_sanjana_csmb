import { useEffect, useState } from "react";

function History() {

  const [history, setHistory] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("history")) || [];
    setHistory(data);
  }, []);

  const getColor = (intake) => {
    if (intake >= 7) return "green-dot";
    if (intake >= 5) return "yellow-dot";
    return "red-dot";
  };

  return (
    <div className="history-container">

      <h1>📅 Water History</h1>

      <table className="history-table">

        <thead>
          <tr>
            <th>User Name</th>
            <th>Date</th>
            <th>Water Intake</th>
            <th>Goal</th>
          </tr>
        </thead>

        <tbody>

          {history.length === 0 ? (
            <tr>
              <td colSpan="4">No Records Found</td>
            </tr>
          ) : (
            history.map((item, index) => (
              <tr key={index}>

                <td>{item.name}</td>

                <td>{item.date}</td>

                <td>
                  <span className={getColor(item.intake)}></span>
                  {item.intake} Glasses
                </td>

                <td>{item.goal} Glasses</td>

              </tr>
            ))
          )}

        </tbody>

      </table>

    </div>
  );
}

export default History;