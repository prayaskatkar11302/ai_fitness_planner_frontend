import { useState } from "react";
import { toast } from "react-toastify";
import API from "../services/api";

function FitnessForm({ setPlan }) {
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    fitnessGoal: "",
    activityLevel: "",
    workoutDaysPerWeek: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const generatePlan = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post(
        "/plans/generate",
        formData
      );

      setPlan(res.data.data);

      toast.success("Fitness plan generated successfully!");
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to generate plan."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card shadow">

      <div className="card-body">

        <h3 className="mb-4">
          Generate AI Fitness Plan
        </h3>

        <form onSubmit={generatePlan}>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Name</label>

              <input
                type="text"
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Age</label>

              <input
                type="number"
                className="form-control"
                name="age"
                value={formData.age}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Gender</label>

              <select
                className="form-select"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>

                <option>Male</option>

                <option>Female</option>

                <option>Other</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Height (cm)</label>

              <input
                type="number"
                className="form-control"
                name="height"
                value={formData.height}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Weight (kg)</label>

              <input
                type="number"
                className="form-control"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Fitness Goal</label>

              <select
                className="form-select"
                name="fitnessGoal"
                value={formData.fitnessGoal}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>

                <option>Weight Loss</option>

                <option>Muscle Gain</option>

                <option>General Fitness</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Activity Level</label>

              <select
                className="form-select"
                name="activityLevel"
                value={formData.activityLevel}
                onChange={handleChange}
                required
              >
                <option value="">Select</option>

                <option>Beginner</option>

                <option>Intermediate</option>

                <option>Advanced</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Workout Days / Week</label>

              <input
                type="number"
                className="form-control"
                name="workoutDaysPerWeek"
                value={formData.workoutDaysPerWeek}
                onChange={handleChange}
                required
              />
            </div>

          </div>

          <button
            className="btn btn-primary w-100"
            disabled={loading}
          >
            {loading
              ? "Generating..."
              : "Generate Fitness Plan"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default FitnessForm;