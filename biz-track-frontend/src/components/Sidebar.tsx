import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Nav, Button, Stack } from "react-bootstrap";
import { FaHome, FaUsers, FaClipboard, FaComments, FaFileAlt, FaCog, FaSignOutAlt } from "react-icons/fa";
import { FcTodoList } from "react-icons/fc";

const Sidebar: React.FC = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("username");
    navigate("/login");
  };

  const links = [
    { to: "/dashboard", icon: <FaHome />, label: "Home" },
    { to: "/clients", icon: <FaUsers />, label: "Klijenti" },
    { to: "/requests", icon: <FaClipboard />, label: "Zahtevi" },
    { to: "/reports", icon: <FaFileAlt />, label: "Izveštaji" },
    { to: "/admin", icon: <FaCog />, label: "Admin panel" },
  ];

  return (
    <div className="d-flex flex-column vh-100 bg-white shadow-lg p-3" style={{ width: "220px" }}>
      
      <div className="mb-4 text-center fw-bold fs-4 border-bottom pb-3">
        <FcTodoList size={40} className="text-success mb-2"/>
        Dashboard</div>

      <Nav className="flex-column flex-grow-1">
        <Stack gap={2}>
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `d-flex align-items-center px-3 py-2 rounded-3 text-decoration-none ${
                  isActive ? "bg-primary text-white" : "text-dark hover-bg-light"
                }`
              }
            >
              <span className="me-2">{link.icon}</span>
              {link.label}
            </NavLink>
          ))}
        </Stack>
      </Nav>

      <div className="mt-auto pt-3 border-top">
        <Button variant="danger" className="w-100 d-flex align-items-center justify-content-center" onClick={handleLogout}>
          <FaSignOutAlt className="me-2" /> Logout
        </Button>
      </div>
    </div>
  );
};

export default Sidebar;
