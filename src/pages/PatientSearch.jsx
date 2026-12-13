import { useState, useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/patientSearch.css";

const PatientSearch = () => {
  const { patients } = useContext(PatientsContext);

  const [search, setSearch] = useState("");

  const filteredPatients = patients.filter((patient) => {
    return (
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone.includes(search)
    );
  });

  return (
    <div className="search-container">
      <h1>Patient Search</h1>
      <p>Search patient by name or phone number.</p>

      <input
        type="text"
        placeholder="Enter patient name or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="patient-results">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <div className="patient-card" key={patient.id}>
              <h3>{patient.name}</h3>

              <p>Phone: {patient.phone}</p>
              <p>Doctor: {patient.doctor}</p>
              <p>Total Visits: {patient.visits ?? 1}</p>
              <p>Last Visit: {patient.lastVisit ?? "Today"}</p>
            </div>
          ))
        ) : (
          <p>No patient found</p>
        )}
      </div>
    </div>
  );
};

export default PatientSearch;