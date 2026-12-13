import { useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/tvScreen.css";

const TVScreen = () => {
  const { patients } = useContext(PatientsContext);

  const currentPatient = patients.find(
    (patient) => patient.status === "Chal Raha"
  );

  const waitingPatients = patients.filter(
    (patient) => patient.status === "Waiting"
  );

  return (
    <div className="tv-container">
      <header className="tv-header">
        <h1>ABC Clinic</h1>
        <p>Welcome to Our Clinic</p>
      </header>

      <div className="tv-current">
        <h2>NOW SERVING</h2>

        {currentPatient ? (
          <>
            <h1>#{currentPatient.token}</h1>
            <h2>{currentPatient.name}</h2>
          </>
        ) : (
          <h2>No Patient Currently</h2>
        )}
      </div>

      <div className="tv-upcoming">
        <h2>UP NEXT</h2>

        <div className="tv-token-list">
          {waitingPatients.slice(0, 3).map((patient) => (
            <div className="tv-token-card" key={patient.id}>
              <h1>#{patient.token}</h1>
              <p>{patient.name}</p>
            </div>
          ))}
        </div>

        {waitingPatients.length === 0 && (
          <p>No Upcoming Patients</p>
        )}
      </div>

      <footer className="tv-footer">
        Please wait for your token number.
      </footer>
    </div>
  );
};

export default TVScreen;