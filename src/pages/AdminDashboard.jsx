import React, { useEffect, useState } from "react";
import { getNotices, addNotice, deleteNotice, updateNotice } from "../services/api";
import NoticeCard from "../components/NoticeCard";
import NoticeForm from "../components/NoticeForm";
import { Link } from "react-router-dom";

const AdminDashboard = () => {
  const [notices, setNotices] = useState([]);

  const fetchNotices = async () => {
    const data = await getNotices();
    setNotices(data);
  };

  useEffect(() => {
    fetchNotices();
  }, []);

  const handleAdd = async (notice) => {
    await addNotice(notice);
    fetchNotices();
  };

  const handleDelete = async (id) => {
    await deleteNotice(id);
    fetchNotices();
  };

  const handleEdit = async (id, updatedNotice) => {
    await updateNotice(id, updatedNotice);
    fetchNotices();
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Admin Panel</h2>
        <ul className="flex flex-col space-y-3 text-sm">
          <Link to="/signin" className="opacity-80">logout</Link>
          <Link to="/notices" className="opacity-80">Notices</Link>
          <Link to="/" className="opacity-80">Home</Link>
          
        </ul>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="text-2xl font-bold mb-6">Manage Notices</h1>

        {/* Add Notice */}
        <div className="bg-white p-6 rounded shadow mb-8">
          <NoticeForm onAdd={handleAdd} />
        </div>

        {/* Notices */}
        {notices.length === 0 ? (
          <p className="text-gray-500">No notices yet</p>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notices.map((n) => (
              <NoticeCard
                key={n.id}
                notice={n}
                onDelete={handleDelete}
                onEdit={handleEdit}
                isAdmin
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
