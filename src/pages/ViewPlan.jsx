import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { toast } from "react-toastify";

import FitnessPlanCard from "../components/FitnessPlanCard";
import API from "../services/api";

function ViewPlan() {
  const { id } = useParams();

  const [plan, setPlan] = useState(null);

  useEffect(() => {
    fetchPlan();
  }, []);

  const fetchPlan = async () => {
    try {
      const res = await API.get(`/plans/${id}`);

      setPlan(res.data.plan || res.data.data || null);

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Failed to load fitness plan."
      );
    }
  };


  const downloadPDF = async () => {
    try {

      const token = localStorage.getItem("token");


      const response = await API.get(
        `/plans/download/${id}`,
        {
          headers:{
            Authorization:`Bearer ${token}`
          },
          responseType:"blob"
        }
      );


      const file = new Blob(
        [response.data],
        {
          type:"application/pdf"
        }
      );


      const fileURL = window.URL.createObjectURL(file);


      const link = document.createElement("a");

      link.href = fileURL;

      link.download = "fitness-plan.pdf";

      document.body.appendChild(link);

      link.click();


      link.remove();


    } catch(error){

      toast.error(
        error.response?.data?.message ||
        "PDF download failed."
      );

    }
  };


  return (
    <>

      <div className="container mt-4">


        {plan ? (
          <FitnessPlanCard plan={plan}/>
        ) : (
          <h4>Loading...</h4>
        )}


        {plan && (
          <button
            className="btn btn-success mt-3"
            onClick={downloadPDF}
          >
            Download PDF
          </button>
        )}


      </div>


    </>
  );
}


export default ViewPlan;