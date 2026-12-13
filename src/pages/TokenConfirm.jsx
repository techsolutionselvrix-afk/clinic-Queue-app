import { useLocation, useNavigate } from "react-router-dom";
import "../styles/tokenConfirm.css";

const TokenConfirm = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const booking = location.state?.booking;

  if (!booking) {
    return (
      <div className="confirm-container">
        <h2>No booking details found</h2>
        <button onClick={() => navigate("/book-token")}>
          Book Token
        </button>
      </div>
    );
  }

  return (
    <div className="confirm-container">
      <div className="confirm-card">
        <div className="success-icon">✓</div>

        <h1>Booking Successful!</h1>
        <p>Your token has been generated successfully.</p>

        <div className="token-number">
          <span>Your Token Number</span>
          <h1>#{booking.token}</h1>
        </div>

        <div className="booking-details">
          <p>
            <strong>Patient:</strong> {booking.name}
          </p>

          <p>
            <strong>Phone:</strong> {booking.phone}
          </p>

          <p>
            <strong>Doctor:</strong> {booking.doctor}
          </p>

          <p>
            <strong>Day:</strong> {booking.day}
          </p>
        </div>

        <button
  onClick={() =>
    navigate("/live-queue", {
      state: { booking },
    })
  }
>
  View Live Queue
</button>
      </div>
    </div>
  );

}
export default TokenConfirm;