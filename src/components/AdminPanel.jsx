import React from 'react';

const AdminPanel = () => {
  // In a real app, protect this route with admin check
  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Admin Dashboard</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
        <div className="glass p-6">
          <h2 className="text-xl font-bold mb-4">Manage Users</h2>
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-gray-700">
                <th className="pb-2">User</th>
                <th className="pb-2">Balance</th>
                <th className="pb-2">Action</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">user@example.com</td>
                <td>$1,200.00</td>
                <td><button className="text-red-400 text-sm">Suspend</button></td>
              </tr>
              <tr>
                <td className="py-2">alex@gmail.com</td>
                <td>$5,000.00</td>
                <td><button className="text-red-400 text-sm">Suspend</button></td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="glass p-6">
          <h2 className="text-xl font-bold mb-4">Approve Deposits</h2>
          <div className="space-y-4">
            <div className="bg-gray-900 p-4 rounded">
              <p className="font-bold">Deposit: $1,000 (BTC)</p>
              <p className="text-sm text-gray-400">From: user@example.com</p>
              <div className="mt-2 flex gap-2">
                <button className="bg-green-600 px-3 py-1 rounded text-sm">Approve</button>
                <button className="bg-red-600 px-3 py-1 rounded text-sm">Reject</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
