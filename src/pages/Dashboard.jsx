import React from 'react'
import { Link ,Outlet } from 'react-router-dom'

function Dashboard() {
  return (
     <div className="p-10">
      <h1 className="text-3xl mb-4">Dashboard</h1>

      <Link
        to="settings"
        className="px-4 py-2 bg-green-500 text-white rounded"
      >
        Go to Settings
      </Link>

      <div className="mt-6 border p-4">
        <Outlet />
      </div>
    </div>
  )
}

export default Dashboard