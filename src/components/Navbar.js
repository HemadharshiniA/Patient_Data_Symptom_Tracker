import React, { useContext } from "react";
import { PatientContext } from "../context/PatientContext";

function Navbar() {
  const patient = useContext(PatientContext);

  return (
    <div
        style={{
      backgroundColor: "#b5cae2",
      color: "black",
      padding: "15px 20px",
      borderRadius: "8px",
      marginBottom: "20px",
    }}
    >
      <h2>Patient Data & Symptom Tracker</h2>

      <h3>Welcome : {patient.name}</h3>
    </div>
  );
}

export default Navbar;