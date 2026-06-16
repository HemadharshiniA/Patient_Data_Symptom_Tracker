// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         {/* <img src={logo} className="App-logo" alt="logo" /> */}
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React, {useContext, useEffect, useRef, useState,} from "react";

import axios from "axios";

import Navbar from "./components/Navbar";
import { PatientContext } from "./context/PatientContext";

function App() {
  console.log("Component Rendered");

  // useContext
  const patient = useContext(PatientContext);

  // useEffect API
  const [users, setUsers] = useState([]);

  // Symptoms List
  const [symptoms, setSymptoms] = useState([]);

  // useRef input
  const symptomRef = useRef();

  // useState experiment
  const [stateInput, setStateInput] = useState("");

  // useRef experiment
  const refInput = useRef();

  // API Call Only Once
  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setUsers(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

   // WRONG PRACTICE (Only for learning)
// axios.get("https://jsonplaceholder.typicode.com/users")
//   .then((response) => {
//     console.log(response.data);
//   });

  // Auto Focus
  useEffect(() => {
    symptomRef.current.focus();
  }, []);

  // Add Symptom
  const addSymptom = () => {
    const value = symptomRef.current.value;

    if (value.trim() === "") {
      return;
    }

    setSymptoms([...symptoms, value]);

    // Clear input manually
    symptomRef.current.value = "";

    symptomRef.current.focus();
  };

  return (
        <div style={{
        maxWidth: "900px",
        margin: "30px auto",
        padding: "10px",
        fontFamily: "Arial, sans-serif",
        backgroundColor: "#f8f9fa",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
      >
      <Navbar />

      <hr />

      {/* Patient Info */}
      <h2>Patient Information (useContext)</h2>

      <p>
        <b>Name :</b> {patient.name}
      </p>

      <p>
        <b>Email :</b> {patient.email}
      </p>

      <hr />

      {/* API Data */}
      <h2>Patient List (Axios + useEffect)</h2>

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>

      <hr />

      {/* Symptom Input */}
      <h2>Symptom Input (useRef)</h2>

     <input
        type="text"
        ref={symptomRef}
        placeholder="Enter symptom"
        style={{
          padding: "8px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <button onClick={addSymptom}
        style={{
          marginLeft: "10px",
          padding: "8px 15px",
          backgroundColor: "#90bceb",
          color: "black",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
        >
          Add Symptom
        </button>

      <hr />

      {/* Symptoms List */}
      <h2>Symptoms List (useState)</h2>

      <ul>
        {symptoms.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>

      <hr />

      {/* useState vs useRef */}
      <h2>useState vs useRef Experiment</h2>

      <h3>Input using useState</h3>

      <input
        type="text"
        value={stateInput}
        onChange={(e) => setStateInput(e.target.value)}
        placeholder="Type here"
         style={{
          padding: "8px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <p>{stateInput}</p>

      <br />

      <h3>Input using useRef</h3>

      <input
        type="text"
        ref={refInput}
        placeholder="Type here"
         style={{
          padding: "8px",
          width: "250px",
          borderRadius: "5px",
          border: "1px solid #ccc",
        }}
      />

      <br />
      <br />

      <button
        onClick={() => {
          alert(refInput.current.value);
        }}
         style={{
          marginLeft: "10px",
          padding: "8px 15px",
          backgroundColor: "#90bceb",
          color: "black",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Show Ref Value
      </button>
    </div>
  );
}

export default App;
