import React, { useState, useEffect } from 'react';

const LiveActivity = () => {
  const [activities, setActivities] = useState([]);

  // Simulate live feed
  useEffect(() => {
    const names = ["Alex M.", "Sarah K.", "John D.", "Mike R.", "Emma W."];
    const types = ["Deposit", "Withdrawal"];
    
    const interval = setInterval(() => {
      const randomName = names[Math.floor(Math.random() * names.length)];
      const randomType = types[Math.floor(Math.random() * types.length)];
      const amount = (Math.random() * 5000 + 100).toFixed(2);
      
      setActivities(prev => [{
        id: Date.now(),
        user: randomName,
        type: randomType,
        amount: `$${amount}`,
        time: "Just now"
      }, ...prev].slice(0, 5));
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="max-w-4xl mx-auto py-12">
      <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
        Live Activity Feed
      </h3>
      <div className="glass p-6 space-y-4">
        {activities.map((act) => (
          <div key={act.id} className="flex justify-between items-center border-b border-gray-800 pb-2 last:border-0">
            <div>
              <span className="font-bold text-blue-400">{act.user}</span>
              <span className="text-gray-400 ml-2">made a {act.type}</span>
            </div>
            <span className="font-mono text-white">{act.amount}</span>
          </div>
        ))}
        {activities.length === 0 && <p className="text-gray-500 text-center">Waiting for activity...</p>}
      </div>
    </div>
  );
};

export default LiveActivity;
