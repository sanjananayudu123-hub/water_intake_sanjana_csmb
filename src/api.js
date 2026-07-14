const API_URL = "https://user-backend-1-9thf.onrender.com/api/water";

export async function getWaterLogs() {
  const response = await fetch(API_URL);
  return await response.json();
}

export async function getWaterLog(id) {
  const response = await fetch(`${API_URL}/${id}`);
  return await response.json();
}

export async function addWaterLog(data) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function updateWaterLog(id, data) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return await response.json();
}

export async function deleteWaterLog(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  return await response.json();
}

export async function resetToday() {
  const response = await fetch(`${API_URL}/reset/today`, {
    method: "PUT",
  });

  return await response.json();
}

export default API_URL;
