import React from 'react';
import { useNavigate } from 'react-router-dom';

// Define plans data here or import it
const plans = [
  { name: "Starter", min: 100, max: 1000, yield: "2%", color: "border-gray-600" },
  { name: "Growth", min: 2000, max: 5000, yield: "3%", color: "border-blue-500" },
  { name: "Elite", min: 5000, max: Infinity, yield: "5% Daily (4 Days)", color: "border-yellow-500" }
];

const Plans = ({ user }) => { // <--- Add user prop here
  const navigate = useNavigate();

  const handleSelectPlan = (planName) => {
    if (user) {
      // If logged in, go directly to Dashboard
      navigate('/dashboard');
    } else {
      // If not logged in, go to Register/Login
      navigate('/register');
    }
  };

  return (
    <div className="py-12">
      <h2 className="text-3xl font-bold text-center mb-12">Investment Plans</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {plans.map((plan, idx) => (
          <div key={idx} className={`card-plan ${plan.color.replace('border-', 'border-t-')}`}>
            <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
            <p className="text-gray-400 mb-4">Min: ${plan.min} | Max: ${plan.max === Infinity ? 'Unlimited' : plan.max}</p>
            <p className="text-3xl font-bold text-green-400 mb-6">{plan.yield} Yield</p>
            
            <button 
              onClick={() => handleSelectPlan(plan.name)}
              className="w-full btn-primary"
            >
              Select Plan
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
