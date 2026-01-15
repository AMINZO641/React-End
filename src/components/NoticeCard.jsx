import React from "react";

const NoticeCard = ({ notice, onDelete, isAdmin, onEdit }) => {
  return (
<>
    <div className="border p-4 rounded bg-white">
      <h3 className="font-semibold underline">{notice.title}</h3>
      <p className="text-gray-700">{notice.message}</p>
      <p className="text-green-800">{notice.date}</p>
      {isAdmin && (
        <div className="flex gap-2 mt-2">
        <button
          onClick={() => onDelete(notice.id)}
          className="text-white text-sm mt-2 bg-blue-400 border rounded"
        >
          Delete
        </button>

        <button
          onClick={() => onEdit(notice.id)}
          className="text-white text-sm mt-2 bg-blue-400 border rounded"
        >
          Edit
        </button>
      </div>
      )}
    </div>
</>
  );
};

export default NoticeCard;
