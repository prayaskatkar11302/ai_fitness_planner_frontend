import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

import API from "../services/api";

function History() {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const res = await API.get("/plans");
      console.log(res.data);
      setPlans(res.data.plans || []);
      console.log(plans);
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to fetch plans."
      );
    } finally {
      setLoading(false);
    }
  };

  const deletePlan = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this plan?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/plans/${id}`);

      toast.success("Plan deleted successfully.");

      setPlans((prev) => prev.filter((plan) => plan._id !== id));
    } catch (error) {
      toast.error(
        error.response?.data?.message || "Failed to delete plan."
      );
    }
  };

  return (
    <>

      <div className="container mt-4">

        <h2 className="mb-4">Fitness Plan History</h2>

        {loading ? (
          <h5>Loading...</h5>
        ) : plans?.length === 0 ? (
          <div className="alert alert-info">
            No fitness plans found.
          </div>
        ) : (
          <table className="table table-bordered table-hover align-middle">

            <thead className="table-dark">

              <tr>

                <th>#</th>

                <th>Name</th>

                <th>Goal</th>

                <th>Date</th>

                <th>Actions</th>

              </tr>

            </thead>

            <tbody>

              {plans?.map((plan, index) => (

                <tr key={plan._id}>

                  <td>{index + 1}</td>

                  <td>{plan.fitnessDetails.name || "N/A"}</td>

                  <td>{plan.fitnessDetails.fitnessGoal || "N/A"}</td>

                  <td>
                    {new Date(
                      plan.createdAt
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    <div className="d-flex flex-wrap gap-2">

                      <Link
                        to={`/plan/${plan._id}`}
                        className="btn btn-primary btn-sm"
                      >
                        View
                      </Link>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deletePlan(plan._id)}
                      >
                        Delete
                      </button>

                    </div>
                  </td>

                </tr>

              ))}

            </tbody>

          </table>
        )}

      </div>
    </>
  );
}

export default History;