import { useContext, useState } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/patientHistory.css";

const PatientHistory = () => {
  const { patients } = useContext(PatientsContext);

  const [search, setSearch] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);

  // Dummy previous visit history
  const historyData = [
    {
      id: 1,
      date: "05 Dec 2026",
      doctor: "Dr. Amit",
      notes: "Patient had fever and headache.",
      medicine: "Paracetamol",
      advice: "Take proper rest and drink water.",
    },
    {
      id: 2,
      date: "20 Nov 2026",
      doctor: "Dr. Neha",
      notes: "Patient had a cold and cough.",
      medicine: "Cough Syrup",
      advice: "Avoid cold drinks.",
    },
  ];

  const filteredPatients = patients.filter((patient) =>
    patient.name.toLowerCase().includes(search.toLowerCase()) ||
    patient.phone.includes(search)
  );

  return (
    <div className="history-container">
      <h1>Patient History</h1>
      <p>Search and view previous patient records.</p>

      <input
        type="text"
        placeholder="Search patient by name or phone..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="history-patient-list">
        {filteredPatients.map((patient) => (
          <div className="history-patient" key={patient.id}>
            <div>
              <h3>{patient.name}</h3>
              <p>{patient.phone}</p>
            </div>

            <button onClick={() => setSelectedPatient(patient)}>
              View History
            </button>
          </div>
        ))}
      </div>

      {selectedPatient && (
        <div className="history-details">
          <h2>{selectedPatient.name}</h2>
          <p>Phone: {selectedPatient.phone}</p>
          <p>Doctor: {selectedPatient.doctor}</p>

          <h2>Previous Visits</h2>

          {historyData.map((history, index) => (
            <div className="visit-card" key={index}>
              <h3>{history.date}</h3>
              <p><strong>Doctor:</strong> {history.doctor}</p>
              <p><strong>Notes:</strong> {history.notes}</p>
              <p><strong>Medicine:</strong> {history.medicine}</p>
              <p><strong>Advice:</strong> {history.advice}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientHistory;