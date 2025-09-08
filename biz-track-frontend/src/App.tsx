import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import { AuthProvider } from "./auth/AuthProvider";
import ClientList from "./pages/ClientList";
import RequestList from "./pages/RequestsList";

export default function App() {
  return (
    <div className="vh-100 d-flex justify-content-center align-items-center">
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/clients" element={<ClientList />} />
            <Route path="/requests" element={<RequestList />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </div>
  );
}
