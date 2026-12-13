import { useState, useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";


import "../styles/todayList.css";

const TodayList = () => {
const { patients, setPatients } = useContext(PatientsContext);

  const [search, setSearch] = useState("");
  const [selectedDoctor, setSelectedDoctor] = useState("All");

  // Mark patient as arrived
  const handleArrived = (id) => {
    const updatedPatients = patients.map((patient) => {
      if (patient.id === id) {
        return {
          ...patient,
          status: "Waiting",
        };
      }

      return patient;
    });

    setPatients(updatedPatients);
  };

  // Search and filter
  const filteredPatients = patients.filter((patient) => {
    const matchSearch =
      patient.name.toLowerCase().includes(search.toLowerCase()) ||
      patient.phone.includes(search);

    const matchDoctor =
      selectedDoctor === "All" ||
      patient.doctor === selectedDoctor;

    return matchSearch && matchDoctor;
  });

  return (
    <div className="today-container">

      <div className="today-header">
        <div>
          <h1>Today List</h1>
          <p>Manage today's patients and tokens</p>
        </div>

        <div className="patient-count">
          Aaj: {patients.length} Patients
        </div>
      </div>

      {/* Search and Filter */}

      <div className="filter-section">

        <input
          type="text"
          placeholder="Search name or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={selectedDoctor}
          onChange={(e) => setSelectedDoctor(e.target.value)}
        >
          <option value="All">All Doctors</option>
          <option value="Dr. Amit">Dr. Amit</option>
          <option value="Dr. Neha">Dr. Neha</option>
          <option value="Dr. shobha">Dr. Shobha</option>

        </select>

      </div>

      {/* Patients Table */}

      <div className="table-container">

        <table>
          <thead>
            <tr>
              <th>Token</th>
              <th>Patient Name</th>
              <th>Phone</th>
              <th>Doctor</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredPatients.length > 0 ? (
              filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>#{patient.token}</td>

                  <td>{patient.name}</td>

                  <td>{patient.phone}</td>

                  <td>{patient.doctor}</td>

                  <td>
                    <span
                      className={`status ${patient.status === "Chal Raha"
                        ? "running"
                        : patient.status === "Waiting"
                        ? "waiting"
                        : "absent"
                      }`}
                    >
                      {patient.status}
                    </span>
                  </td>

                  <td>
                    {patient.status === "Aaya Nahi" ? (
                      <button
                        className="arrived-btn"
                        onClick={() => handleArrived(patient.id)}
                      >
                        Arrived
                      </button>
                    ) : (
                      "-"
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No patients found</td>
              </tr>
            )}
          </tbody>
        </table>

      </div>
    </div>
  );
};

export default TodayList;