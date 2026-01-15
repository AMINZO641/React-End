import React, { useEffect, useState } from "react";
import { getNotices } from "../services/api";
import NoticeCard from "../components/NoticeCard";

const Notices = () => {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchNotices = async () => {
    try {
      const data = await getNotices();
      setNotices(data);
    } catch (err) {
      console.error("Cannot fetch notices yet:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  return (
    <div
      className="min-h-screen bg-cover bg-center p-8"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/premium-vector/abstract-blue-background-design_998164-39.jpg?w=900')",
      }}
    >
      <div className="max-w-6xl mx-auto bg-gray-200 backdrop-blur rounded-2xl p-8">
        <h1 className="text-3xl font-bold mb-4 text-gray-900">
          Community Notices
        </h1>

        <p className="mb-8 text-gray-800 max-w-2xl">
          Stay informed with the latest community announcements, events,
          and important updates shared by our administrators.
        </p>

        {loading ? (
          <p className="text-gray-500">Loading notices...</p>
        ) : notices.length === 0 ? (
          <p className="text-gray-500">No notices available</p>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((n) => (
              <NoticeCard key={n.id} notice={n} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Notices;
