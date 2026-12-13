import { useNavigate } from "react-router-dom";
const Navbar = () => {
  const navigate = useNavigate()
  const userRole = localStorage.getItem("userRole") 
  const handleLogout = () => {
  localStorage.removeItem("userRole");
  localStorage.removeItem("userMobile");

  navigate("/", { replace: true });
};
  return (
    <header className="navbar">
      <h3>Dashboard</h3>

      <div className="user-info">
        <span>{userRole || "staff"}</span>

        <button onClick={handleLogout}>Logout</button>
      </div>
    </header>
  );
};

export default Navbar;