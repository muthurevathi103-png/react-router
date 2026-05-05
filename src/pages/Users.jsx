import React from "react";
import { Link } from "react-router-dom";

function Users() {
  const users = [
    { id: 1, name: "Arya" },
    { id: 2, name: "Bency"},
    { id: 3, name: "Charlie" },
  ];

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold mb-6">Users List</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`/users/${user.id}`}
            className="border rounded-lg shadow-md p-5 hover:shadow-xl transition bg-white block"
          >
            <h2 className="text-xl font-semibold">{user.name}</h2>
           

            <p className="mt-3 text-blue-600">View Profile →</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default Users;