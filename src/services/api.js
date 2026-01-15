const API_URL = "http://localhost:3001/notices";

export const getNotices = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const addNotice = async (notice) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(notice),
  });
  return res.json();
};

export const updateNotice = async (id, updatedNotice) => {
  return fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedNotice),
  });
   return res.json();
};

export const deleteNotice = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
};

