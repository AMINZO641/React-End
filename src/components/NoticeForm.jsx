// src/components/NoticeForm.jsx
import React, { useState } from "react";

const NoticeForm = ({ onAdd }) => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [date, setDate] = useState("");

  const submit = (e) => {
    e.preventDefault();
    if (!title || !message || !date) return;
    onAdd({ title, message, date });
    setTitle("");
    setMessage("");
    setDate("");
  };

  return (
    <form onSubmit={submit} className="space-y-2 mb-4">
      <input
        type="text"
        placeholder="Title"
        className="border p-2 w-full"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Date"
        className="border p-2 w-full"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      />
      <textarea
        placeholder="Message"
        className="border p-2 w-full"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Add Notice
      </button>
    </form>
  );
};

export default NoticeForm;
