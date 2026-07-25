import { NavLink, useNavigate } from "react-router-dom";
import {
  FaTachometerAlt,
  FaBed,
  FaUsers,
  FaClipboardList,
  FaMoneyBill,
  FaUserShield,
  FaSignOutAlt,
} from "react-icons/fa";

function Sidebar() {
  
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
  };

 const role = localStorage.getItem("role");

const menuItems = [
  {
    name: "Dashboard",path: "/dashboard",icon: <FaTachometerAlt />,},
  { name: "Rooms", path: "/rooms",icon: <FaBed />,},
  {
    name: "Customers", path: "/customers", icon: <FaUsers />,},
  {
    name: "Reservations",path: "/reservations",icon: <FaClipboardList />,},
  {
    name: "Payments", path: "/payments", icon: <FaMoneyBill />,},

  ...(role === "Admin"
    ? [
        {
          name: "Users",  path: "/users", icon: <FaUserShield />,},
      ]
    : []),
];

  return (
    <div className="w-64 min-h-screen bg-[#07152f] text-white flex flex-col">
      <div className="p-6 border-b border-blue-900">
        <h1 className="text-xl font-bold">HOTEL</h1>
        <p className="text-xs text-gray-300">Reservation System</p>
      </div>

      <div className="flex-1 p-4">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-blue-800 text-gray-200"
              }`
            }
          >
            {item.icon}
            {item.name}
          </NavLink>
        ))}
      </div>

      <div className="p-4 border-t border-blue-900">
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 text-red-400 hover:text-red-300"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;