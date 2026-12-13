import { useState, useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import "../styles/walkIn.css";

const WalkInEntry = () => {
  const { patients, setPatients } = useContext(PatientsContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    doctor: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.doctor) {
      alert("Please fill all fields");
      return;
    }

    const newPatient = {
      id: Date.now(),
      token: Math.max(...patients.map((p) => p.token), 0) + 1,
      name: formData.name,
      phone: formData.phone,
      doctor: formData.doctor,
      status: "Waiting",
    };

    setPatients([...patients, newPatient]);

    setFormData({
      name: "",
      phone: "",
      doctor: "",
    });

    alert(`Token #${newPatient.token} generated successfully!`);
  };

  return (
    <div className="walkin-container">
      <h1>Walk-in Entry</h1>
      <p>Add a new patient who visits the clinic directly.</p>

      <form onSubmit={handleSubmit}>
        <label>Patient Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter patient name"
          value={formData.name}
          onChange={handleChange}
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          placeholder="Enter phone number"
          value={formData.phone}
          onChange={handleChange}
        />

        <label>Select Doctor</label>
        <select
          name="doctor"
          value={formData.doctor}
          onChange={handleChange}
        >
          <option value="">Select Doctor</option>
          <option value="Dr. Amit">Dr. Amit</option>
          <option value="Dr. Neha">Dr. Neha</option>
           <option value="Dr. shobha">Dr. Shobha</option>
        </select>

        <button type="submit">Generate Token</button>
      </form>
    </div>
  );
};

export default WalkInEntry;