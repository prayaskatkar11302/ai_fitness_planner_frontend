import { useState } from "react";
import FitnessForm from "../components/FitnessForm";
import FitnessPlanCard from "../components/FitnessPlanCard";

function Dashboard() {
  const [plan, setPlan] = useState(null);

  return (
    <div className="container mt-4">
      {!plan ? (
        <FitnessForm setPlan={setPlan} />
      ) : (
        <>
          <FitnessPlanCard plan={plan} />

          <div className="text-center mt-4">
            <button
              className="btn btn-primary"
              onClick={() => setPlan(null)}
            >
              Generate Another Plan
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;