import React from "react";
import { useParams, useNavigate } from "react-router-dom";

function UserDetails() {
  const UsersData = [
    { id: 1, name: "Arya", role: "Frontend Developer" },
    { id: 2, name: "Bency", role: "Backend Developer" },
    { id: 3, name: "charlie", role: "Full Stack Developer" },
  ];

  const { id } = useParams();
  const navigate = useNavigate();

  const user = UsersData.find((u) => u.id === Number(id));

  if (!user) {
    return (
      <div className="p-10 text-center">
        <h2 className="text-xl font-bold">User not found</h2>
        <button
          onClick={() => navigate("/users")}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded"
        >
          Back
        </button>
      </div>
    );
  }

  return (
    <div className="p-10 flex justify-center">
      <div className="border rounded-lg shadow-lg p-8 w-96 text-center bg-white hover:shadow-xl transition">


        <div className="w-20 h-20 mx-auto bg-gradient-to-r from-blue-500 to-purple-500 text-white flex items-center justify-center rounded-full text-3xl font-bold">
          {user.name[0]}
        </div>


        <h1 className="text-2xl font-bold mt-4">{user.name}</h1>


        <p className="text-gray-500">{user.role}</p>




        <button
          onClick={() => navigate("/users")}
          className="mt-6 px-5 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          ← Back to Users
        </button>

      </div>
    </div>
  );
}

export default UserDetails;