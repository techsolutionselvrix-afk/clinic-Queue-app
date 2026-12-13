import { useContext } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/liveQueue.css";

const LiveQueue = () => {
  const { patients } = useContext(PatientsContext);

  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="live-container">
        <h2>Booking details not found</h2>
        <button onClick={() => navigate("/book-token")}>
          Book Token
        </button>
      </div>
    );
  }

  // Current running patient
  const currentPatient = patients.find(
    (patient) =>
      patient.doctor === booking.doctor &&
      patient.status === "Chal Raha"
  );

  // Patients ahead in queue
  const patientsAhead = patients.filter(
    (patient) =>
      patient.doctor === booking.doctor &&
      patient.status === "Waiting" &&
      patient.token < booking.token
  );

  // Estimated waiting time
  const waitingTime = patientsAhead.length * 10;

  // Next upcoming patients
  const upcomingPatients = patients.filter(
    (patient) =>
      patient.doctor === booking.doctor &&
      patient.status === "Waiting" &&
      patient.token > (currentPatient?.token ?? 0)
  );

  return (
    <div className="live-container">

      <header className="live-header">
        <h1>ABC Clinic</h1>
        <p>Live Queue Status</p>
      </header>

      {/* Current Token */}
      <div className="live-current">
        <h2>Currently Running</h2>

        {currentPatient ? (
          <h1>#{currentPatient.token}</h1>
        ) : (
          <h1>--</h1>
        )}

        <p>
          {currentPatient
            ? currentPatient.name
            : "No patient currently running"}
        </p>
      </div>

      {/* Patient Token Details */}
      <div className="my-token">
        <h2>Your Token</h2>

        <h1>#{booking.token}</h1>

        <p>Patient: {booking.name}</p>

        <p>Doctor: {booking.doctor}</p>

        <div className="waiting-info">
          <div>
            <h2>{patientsAhead.length}</h2>
            <p>People Ahead</p>
          </div>

          <div>
            <h2>{waitingTime} min</h2>
            <p>Estimated Wait</p>
          </div>
        </div>
      </div>

      {/* Upcoming Patients */}
      <div className="live-upcoming">
        <h2>Upcoming Tokens</h2>

        {upcomingPatients.slice(0, 3).map((patient) => (
          <div className="live-patient" key={patient.id}>
            <span>#{patient.token}</span>
            <span>{patient.name}</span>
          </div>
        ))}

        {upcomingPatients.length === 0 && (
          <p>No upcoming patients</p>
        )}
      </div>

    </div>
  );
};

export default LiveQueue;