import { useState } from "react";
import "../styles/settings.css";

const Settings = () => {
  const [onlineBooking, setOnlineBooking] = useState(() => {
    const saved = localStorage.getItem("onlineBooking");
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [tokenLimit, setTokenLimit] = useState(() => {
    const saved = localStorage.getItem("tokenLimit");
    return saved !== null ? JSON.parse(saved) : 50;
  });
  const [opdTime, setOpdTime] = useState({
    start: "09:00",
    end: "17:00",
  });

  const [doctors, setDoctors] = useState([
    { id: 1, name: "Dr. Amit" },
    { id: 2, name: "Dr. Neha" },
    { id: 3, name: "Dr. shobha"}
  ]);

  const [doctorName, setDoctorName] = useState("");

  // Add Doctor
  const handleAddDoctor = () => {
    if (!doctorName.trim()) {
      alert("Please enter doctor name");
      return;
    }

    const newDoctor = {
      id: Date.now(),
      name: doctorName,
    };

    setDoctors([...doctors, newDoctor]);
    setDoctorName("");
  };

  // Remove Doctor
  const handleRemoveDoctor = (id) => {
    const updatedDoctors = doctors.filter((doctor) => doctor.id !== id);

    setDoctors(updatedDoctors);
  };

  // Save Settings
  const handleSave = () => {
    localStorage.setItem("onlineBooking", JSON.stringify(onlineBooking));
    localStorage.setItem("tokenLimit", JSON.stringify(tokenLimit));
    localStorage.setItem("opdTime", JSON.stringify(opdTime));
    localStorage.setItem("doctors", JSON.stringify(doctors));

    alert("Settings Saved Successfully!");
  };

  return (
    <div className="settings-container">
      <h1>Clinic Settings</h1>
      <p>Manage your clinic preferences.</p>

      {/* Online Booking */}
      <div className="setting-card">
        <h2>Online Token Booking</h2>

        <label className="toggle">
          <input
            type="checkbox"
            checked={onlineBooking}
            onChange={(e) => setOnlineBooking(e.target.checked)}
          />
          <span>Enable Online Booking</span>
        </label>
      </div>

      {/* Token Limit */}
      <div className="setting-card">
        <h2>Daily Token Limit</h2>

        <input
          type="number"
          min="1"
          value={tokenLimit}
          onChange={(e) => setTokenLimit(Number(e.target.value))}
        />
      </div>

      {/* OPD Timing */}
      <div className="setting-card">
        <h2>OPD Timings</h2>

        <label>Start Time</label>
        <input
          type="time"
          value={opdTime.start}
          onChange={(e) => setOpdTime({ ...opdTime, start: e.target.value })}
        />

        <label>End Time</label>
        <input
          type="time"
          value={opdTime.end}
          onChange={(e) => setOpdTime({ ...opdTime, end: e.target.value })}
        />
      </div>

      {/* Manage Doctors */}
      <div className="setting-card">
        <h2>Manage Doctors</h2>

        <div className="doctor-input">
          <input
            type="text"
            placeholder="Enter doctor name"
            value={doctorName}
            onChange={(e) => setDoctorName(e.target.value)}
          />

          <button onClick={handleAddDoctor}>Add Doctor</button>
        </div>

        {doctors.map((doctor) => (
          <div className="doctor-item" key={doctor.id}>
            <span>{doctor.name}</span>

            <button onClick={() => handleRemoveDoctor(doctor.id)}>
              Remove
            </button>
          </div>
        ))}
      </div>

      <button className="save-btn" onClick={handleSave}>
        Save Settings
      </button>
    </div>
  );
};

export default Settings;
