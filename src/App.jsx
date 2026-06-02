import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Landing from "./pages/Landing"
import Login from "./pages/Login"
import Register from "./pages/Register"
import VerifyEmailPage from "./pages/VerifyEmailPage"
import UploadID from "./pages/UploadID";
import UploadPassport from "./pages/UploadPassport";
import Residence from "./pages/Residence";
import SetPin from "./pages/SetPin";
import ConfirmPin from "./pages/ConfirmPin";

function App() {
  return (
    <Router>
      <Routes>
        {/* <Route path="/" element={<Register />} /> */}
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
         <Route path="/verify" element={<VerifyEmailPage />} />
          <Route path="/upload-id" element={<UploadID />} />
          <Route path="/upload-passport" element={<UploadPassport/>} />
          <Route path="/residence" element={<Residence/>} />
           <Route path="/set-pin" element={<SetPin/>} />
           <Route path="/confirm-pin" element={<ConfirmPin/>} />
      </Routes>
    </Router>
  );
}

export default App;