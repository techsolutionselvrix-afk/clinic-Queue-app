import { useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/dailyReport.css";

const DailyReport = () => {
  const { patients } = useContext(PatientsContext);

  const totalPatients = patients.length;

  const completedPatients = patients.filter(
    (patient) => patient.status === "Completed"
  ).length;

  const waitingPatients = patients.filter(
    (patient) => patient.status === "Waiting"
  ).length;

  const skippedPatients = patients.filter(
    (patient) => patient.status === "Skipped"
  ).length;

  const absentPatients = patients.filter(
    (patient) => patient.status === "Aaya Nahi"
  ).length;

  return (
    <div className="report-container">
      <div className="report-header">
        <div>
          <h1>Daily Report</h1>
          <p>Today's clinic performance overview</p>
        </div>

        <span>{new Date().toLocaleDateString("en-IN")}</span>
      </div>

      <div className="report-cards">

        <div className="report-card">
          <h3>Total Patients</h3>
          <h1>{totalPatients}</h1>
        </div>

        <div className="report-card">
          <h3>Completed</h3>
          <h1>{completedPatients}</h1>
        </div>

        <div className="report-card">
          <h3>Waiting</h3>
          <h1>{waitingPatients}</h1>
        </div>

        <div className="report-card">
          <h3>Skipped</h3>
          <h1>{skippedPatients}</h1>
        </div>

        <div className="report-card">
          <h3>No Show</h3>
          <h1>{absentPatients}</h1>
        </div>

      </div>

      <div className="report-table">
        <h2>Patient Details</h2>

        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient Name</th>
              <th>Doctor</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id}>
                <td>#{patient.token}</td>
                <td>{patient.name}</td>
                <td>{patient.doctor}</td>
                <td>{patient.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default DailyReport;