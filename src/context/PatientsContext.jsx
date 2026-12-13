import { createContext, useEffect, useState } from "react";
import patientsData from "../data/patients";

export const PatientsContext = createContext();

export const PatientsProvider = ({ children }) => {

  // Step 1: localStorage se data read karna
  const [patients, setPatients] = useState(() => {
    const savedPatients = localStorage.getItem("patients");

    if (savedPatients) {
      return JSON.parse(savedPatients);
    }

    return patientsData;
  });

  // Step 2: Jab bhi patients change honge,
  // localStorage mein updated data save hoga
  useEffect(() => {
    localStorage.setItem("patients", JSON.stringify(patients));
  }, [patients]);

  return (
    <PatientsContext.Provider value={{ patients, setPatients }}>
      {children}
    </PatientsContext.Provider>
  );
};