import { useState } from "react";
import "./App.css";
import { Navigate, Route, Router, Routes } from "react-router-dom";
import Login from "./Component/Login/Login";
import Navbar from "./Component/Navbar/Navbar";
import Home from "./Pages/Home/Home";
import About from "./Pages/About/About";
import AdminDashboard from "./Pages/Admin/AdminDasboard/AdminDashboard";
import AdminSalon from "./Pages/SalonAdmin/AdminSalon/AdminSalon";
import Footer from "./Pages/Footer/Footer";
import Contact from "./Pages/Contact/Contact";
import Service from "./Pages/Service/Service";

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userRole, setUserRole] = useState(null);
 const HandleLogin = (username, password) => {
  if (username === "user" && password === "12345") {
    setIsAuthenticated(true);
    setUserRole("user");
  } else if (username === "admin" && password === "admin123") {
    setIsAuthenticated(true);
    setUserRole("admin");
  } else if (username === "salonAdmin" && password === "salon123") {
    setIsAuthenticated(true);
    setUserRole("salonAdmin");
  } else {
    alert("Invalid Credential");
  }
};
  const handleLogout = () => {
    setIsAuthenticated(false);
    setUserRole(null);
  };

  return (
    <>
      {isAuthenticated && <Navbar onLogout={handleLogout} role={userRole} />}
      <Routes>
        {!isAuthenticated && (
          <>
            <Route path="/" element={<Login onLogin={HandleLogin} />} />
            <Route path="*" element={<Navigate to="/" />} />
          </>
        )} 
          <>
            {isAuthenticated&&userRole === "user" && (
              <>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact/>}/>
                <Route path="/service"element={<Service/>}/>
              </>
            )}

            {isAuthenticated && userRole==="admin"&&(
              <>
              <Route path="/admin-dashbaord"element={<AdminDashboard/>}/>
              <Route path="*" element={<Navigate to="/admin-dashbaord" />} />
              </>
            )}
            {isAuthenticated && userRole==="salonAdmin"&&(
              <>
              <Route path="/salon-dasboard"element={<AdminSalon/>}/>
              <Route path="*" element={<Navigate to="/salon-dasboard" />} />

              </>
            )}
          </>
      </Routes>
        {isAuthenticated && userRole === "user" && <Footer />}
    </>
  );
}

export default App;
