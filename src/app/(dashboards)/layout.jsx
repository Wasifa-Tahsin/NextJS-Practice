import React from "react";

export default function DashboardLayout({ children }) {
  return (
    <div className="min-h-screen grid grid-cols-12">
      {/* Sidebar */}
      <aside className="col-span-3 bg-gray-800 text-white p-6">
        <h2 className="text-xl font-bold mb-6">Dashboard</h2>
        <ul className="space-y-3">
          <li className="hover:text-blue-400 cursor-pointer">User List</li>
          <li className="hover:text-blue-400 cursor-pointer">Orders</li>
          <li className="hover:text-blue-400 cursor-pointer">Reports</li>
          <li className="hover:text-blue-400 cursor-pointer">Settings</li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="col-span-9 bg-gray-100 p-8">{children}</main>
    </div>
  );
}
