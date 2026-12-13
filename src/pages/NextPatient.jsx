import { useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/nextPatient.css";

const NextPatient = () => {
  const { patients, setPatients } = useContext(PatientsContext);

  const currentPatient = patients.find(
    (patient) => patient.status === "Chal Raha"
  );

  const waitingPatients = patients.filter(
    (patient) => patient.status === "Waiting"
  );

  // Next patient
  const handleNext = () => {
    if (waitingPatients.length === 0) {
      alert("No waiting patients");
      return;
    }

    const nextPatient = waitingPatients[0];

    const updatedPatients = patients.map((patient) => {
      if (patient.status === "Chal Raha") {
        return { ...patient, status: "Completed" };
      }

      if (patient.id === nextPatient.id) {
        return { ...patient, status: "Chal Raha" };
      }

      return patient;
    });

    setPatients(updatedPatients);
  };

  // Skip current patient
  const handleSkip = () => {
    if (!currentPatient) return;

    const updatedPatients = patients.map((patient) => {
      if (patient.id === currentPatient.id) {
        return { ...patient, status: "Skipped" };
      }

      return patient;
    });

    setPatients(updatedPatients);
  };

  return (
    <div className="doctor-container">
      <h1>Doctor Dashboard</h1>
      <p>Manage your patient queue</p>

      <div className="current-patient">
        <h2>Currently Running</h2>

        {currentPatient ? (
          <>
            <h1>Token #{currentPatient.token}</h1>
            <h3>{currentPatient.name}</h3>
            <p>{currentPatient.phone}</p>
          </>
        ) : (
          <p>No patient currently running</p>
        )}

        <div className="doctor-actions">
          <button onClick={handleNext}>NEXT PATIENT</button>

          <button onClick={handleSkip}>SKIP</button>
        </div>
      </div>

      <div className="upcoming-patients">
        <h2>Upcoming Patients</h2>

        {waitingPatients.slice(0, 3).map((patient) => (
          <div className="upcoming-card" key={patient.id}>
            <span>Token #{patient.token}</span>
            <span>{patient.name}</span>
          </div>
        ))}

        {waitingPatients.length === 0 && <p>No upcoming patients</p>}
      </div>
    </div>
  );
};

export default NextPatient;