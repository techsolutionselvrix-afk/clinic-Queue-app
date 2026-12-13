import { NavLink } from "react-router-dom";

const Sidebar = () => {
  const menuItems = [
    { name: "Today-List", path: "/today-list" },
    { name: "Walk-in Entry", path: "/walk-in" },
    { name: "Patient Search", path: "/patient-search" },
    { name: "Next Patient", path: "/next-patient" },
    { name: "Patient History", path: "/patient-history" },
    { name: "TV Screen", path: "/tv-screen" },
    { name: "Daily Report", path: "/report" },
    { name: "Settings", path: "/settings" },
  ];

  return (
    <aside className="sidebar">
      <h2>Clinic Queue</h2>

      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive ? "menu-link active" : "menu-link"
            }
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;