import React, { createContext } from "react";

export const PatientContext = createContext();

export const PatientProvider = ({ children }) => {
  const patient = {
    name: "Keerthi",
    email: "keerthi@gmail.com",
  };

  return (
    <PatientContext.Provider value={patient}>
      {children}
    </PatientContext.Provider>
  );
};