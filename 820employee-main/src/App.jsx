import { Route, Routes } from "react-router-dom";
import "./App.css";
import AdminDashboard from "./components/AdminDashboard";
import Login from "./components/Login";
import Welcome from "./components/Welcome";
import Register from "./components/Register";
import EmployeeProfile from "./components/EmployeeProfile";
import About from "./components/About";
import '@fortawesome/fontawesome-free/css/all.min.css';
import WelcomeMenu from "./components/WelcomeMenu";
import Footer from "./components/Footer";
import Attendance from "./components/Attendance";


function App() {
 
 
  return (
    <>

   <WelcomeMenu/>
      <Routes>

        <Route path="/" element={<Welcome />}></Route>

        <Route path="/login" element={<Login />}></Route>
         <Route path="/register" element={<Register />}></Route>
         <Route path="/about" element={<About />}></Route>
  <Route path="/attendance" element={<Attendance/>}></Route>
         <Route path="/admin-dashboard" element={<AdminDashboard />}></Route>
         <Route path="/employee-profile/:id" element={<EmployeeProfile/>}></Route>
        

        
      </Routes>
      <Footer/>
    </>
  );
}

export default App;
