import React from "react";

function FitnessPlanCard({ plan }) {

  const renderList = (items) => {

    if (!items) return null;

    if (Array.isArray(items)) {

      return (
        <ul className="list-group">

          {items.map((item,index)=>(

            <li
              key={index}
              className="list-group-item"
            >
              {item}
            </li>

          ))}

        </ul>
      );

    }


    return (
      <p>{items}</p>
    );

  };


  return (

    <div className="card shadow mt-4">


      <div className="card-header bg-success text-white">

        <h3>
          🏋️ Your AI Fitness Plan
        </h3>

      </div>


      <div className="card-body">


        <h5 className="mb-3">
          👤 User Details
        </h5>


        <div className="row">


          <div className="col-md-6">

            <p>
              <b>Name:</b> {plan.fitnessDetails?.name}
            </p>

            <p>
              <b>Age:</b> {plan.fitnessDetails?.age}
            </p>

            <p>
              <b>Gender:</b> {plan.fitnessDetails?.gender}
            </p>

            <p>
              <b>Height:</b> {plan.fitnessDetails?.height} cm
            </p>


          </div>



          <div className="col-md-6">


            <p>
              <b>Weight:</b> {plan.fitnessDetails?.weight} kg
            </p>


            <p>
              <b>Goal:</b> {plan.fitnessDetails?.fitnessGoal}
            </p>


            <p>
              <b>Activity:</b> {plan.fitnessDetails?.activityLevel}
            </p>


            <p>
              <b>Workout Days:</b> {plan.fitnessDetails?.workoutDaysPerWeek}
            </p>


          </div>


        </div>


        <hr/>


        <h4>
          🏋️ Workout Plan
        </h4>

        {renderList(plan.workoutPlan)}



        <hr/>


        <h4>
          🥗 Diet Suggestions
        </h4>

        {renderList(plan.dietSuggestions)}



        <hr/>


        <h4>
          🔥 Daily Calories
        </h4>

        <div className="alert alert-warning">

          {plan.dailyCalorieRecommendation}

        </div>



        <hr/>



        <h4>
          📅 Weekly Schedule
        </h4>

        {renderList(plan.weeklyFitnessSchedule)}



        <hr/>



        <h4>
          💡 Fitness Tips
        </h4>

        {renderList(plan.fitnessTips)}



        <hr/>



        <h4>
          🚀 Motivation
        </h4>


        <div className="alert alert-success">

          {plan.weeklyMotivationMessage}

        </div>



        <hr/>



        <small className="text-muted">

          Generated On:{" "}

          {new Date(
            plan.createdAt
          ).toLocaleString()}

        </small>


      </div>


    </div>

  );

}


export default FitnessPlanCard;