import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/global.css";

const Login = () => {
  const navigate = useNavigate()
  const [mobile, setMobile] = useState("");
  const [otp, setOtp] = useState("");
  const [role, setRole] = useState("Reception");
  const [showOtp, setShowOtp] = useState(false);
  const [message, setMessage] = useState("");

  // Send OTP
  const handleSendOtp = () => {
    if (mobile.length !== 10) {
      setMessage("Please enter a valid 10 digit mobile number");
      return;
    }

    setShowOtp(true);
    setMessage("Demo OTP sent: 1234");
  };

  // Verify OTP
const handleVerifyOtp = () => {
  if (otp === "1234") {

    // Login role save karna
    localStorage.setItem("userRole", role);

    // Mobile number save karna
    localStorage.setItem("userMobile", mobile);

    // Direct dashboard open
    navigate("/today-list", { replace: true });

  } else {
    setMessage("Invalid OTP. Please try again.");
  }
};

  return (
    <div className="login-container">
      <div className="login-card">

        <h1>Clinic Queue</h1>
        <p className="subtitle">Staff Login</p>

        <label>Mobile Number</label>
        <input
          type="tel"
          placeholder="Enter mobile number"
          value={mobile}
          maxLength="10"
          onChange={(e) => setMobile(e.target.value)}
        />

        <label>Select Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="Reception">Reception</option>
          <option value="Doctor">Doctor</option>
          <option value="Owner">Owner</option>
        </select>

        {!showOtp ? (
          <button onClick={handleSendOtp}>Send OTP</button>
        ) : (
          <>
            <label>Enter OTP</label>
            <input
              type="text"
              placeholder="Enter 4 digit OTP"
              maxLength="4"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button onClick={handleVerifyOtp}>Login</button>
          </>
        )}

        {message && <p className="message">{message}</p>}

      </div>
    </div>
  );
};

export default Login;