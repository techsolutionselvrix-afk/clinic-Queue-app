import { useState, useContext } from "react";
import { PatientsContext } from "../context/PatientsContext";
import { useNavigate } from "react-router-dom";
import "../styles/tokenBooking.css";

const TokenBooking = () => {
    const navigate = useNavigate();
  const { patients, setPatients } = useContext(PatientsContext);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    doctor: "",
    day: "Today",
  });

  const [booking, setBooking] = useState(null);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleBooking = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.phone || !formData.doctor) {
      alert("Please fill all fields");
      return;
    }

    if (formData.phone.length !== 10) {
      alert("Enter valid 10 digit phone number");
      return;
    }

    const doctorPatients = patients.filter(
      (patient) => patient.doctor === formData.doctor
    );

    const newPatient = {
      id: Date.now(),
      token:
        Math.max(
          ...doctorPatients.map((patient) => patient.token),
          0
        ) + 1,
      name: formData.name,
      phone: formData.phone,
      doctor: formData.doctor,
      day: formData.day,
      status: "Waiting",
    };

    setPatients([...patients, newPatient]);

    // setBooking(newPatient);
    navigate("/token-confirm", {
  state: { booking: newPatient },
});


    setFormData({
      name: "",
      phone: "",
      doctor: "",
      day: "Today",
    });
  };

  return (
    <div className="booking-container">
      <h1>Book Your Clinic Token</h1>
      <p>Book your appointment without waiting in line.</p>

      {booking ? (
        <div className="booking-success">
          <h2>Booking Successful!</h2>
          <h1>Token #{booking.token}</h1>
          <p>Patient: {booking.name}</p>
          <p>Doctor: {booking.doctor}</p>
          <p>Day: {booking.day}</p>

          <button onClick={() => setBooking(null)}>
            Book Another Token
          </button>
        </div>
      ) : (
        <form onSubmit={handleBooking}>
          <label>Patient Name</label>
          <input
            type="text"
            name="name"
            placeholder="Enter your name"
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
          </select>

          <label>Select Day</label>
          <select
            name="day"
            value={formData.day}
            onChange={handleChange}
          >
            <option value="Today">Today</option>
            <option value="Tomorrow">Tomorrow</option>
          </select>

          <button type="submit">Book Token</button>
        </form>
      )}
    </div>
  );
};

export default TokenBooking;