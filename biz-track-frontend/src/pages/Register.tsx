import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "2",
  });
  
  const [modalMsg, setModalMsg] = useState("");
  const [modalType, setModalType] = useState<"success" | "danger">("success");
  const [showModal, setShowModal] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch("http://localhost:80/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (response.ok) {
      setModalType("success");
      setModalMsg("Registracija uspešna! Možeš da se uloguješ.");
      setShowModal(true);
      setTimeout(() => {
        setShowModal(false);
        navigate("/login");
      }, 3000);
    } else {
      setModalType("danger");
      setModalMsg("Greška pri registraciji! Proverite unete podatke.");
      setShowModal(true);
      setTimeout(() => setShowModal(false), 3000);
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "linear-gradient(135deg, #e3f2fd, #f8f9fa)" }}
    >
      <div className="card shadow-lg rounded-4 w-100" style={{ maxWidth: "450px", padding: "2rem" }}>
        <div className="text-center mb-3">
          <h2 className="fw-bold text-success" style={{ fontSize: "1.8rem" }}>Registracija</h2>
          <p className="text-muted mb-0" style={{ fontSize: "0.9rem" }}>Popunite formu za registraciju</p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit}>
          {[
            { name: "username", label: "Korisničko ime", type: "text", min: 3, max: 50 },
            { name: "email", label: "Email", type: "email", max: 50 },
            { name: "password", label: "Lozinka", type: "password", min: 6, max: 150 },
            { name: "firstName", label: "Ime", type: "text", min: 3, max: 50 },
            { name: "lastName", label: "Prezime", type: "text", min: 3, max: 50 },
          ].map((field) => (
            <div className="mb-2" key={field.name}>
              <label className="form-label fw-medium" style={{ fontSize: "0.9rem" }}>{field.label}</label>
              <input
                type={field.type}
                name={field.name}
                className="form-control rounded-pill"
                placeholder={`Unesite ${field.label.toLowerCase()}`}
                value={(formData as any)[field.name]}
                onChange={handleChange}
                required
                minLength={field.min}
                maxLength={field.max}
              />
            </div>
          ))}

          <div className="mb-3">
            <label className="form-label fw-medium" style={{ fontSize: "0.9rem" }}>Uloga</label>
            <select
              name="role"
              className="form-select rounded-pill"
              value={formData.role}
              onChange={handleChange}
              required
            >
              <option value="1">ADMIN</option>
              <option value="2">USER</option>
            </select>
          </div>

          <button
            type="submit"
            className="btn btn-success w-100 rounded-pill"
            style={{ padding: "0.5rem 0", fontSize: "1rem" }}
          >
            Registruj se
          </button>
        </form>

        <div className="d-flex justify-content-center mt-3" style={{ fontSize: "0.85rem" }}>
          <span className="text-muted">Već imate nalog? </span>
          <span
            className="text-primary fw-medium ms-1"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Ulogujte se
          </span>
        </div>

        <div className="text-center mt-3 text-muted small">
          &copy; 2025 Vaš Projekat
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex={-1} role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className={`modal-content border-${modalType}`}>
              <div className={`modal-header bg-${modalType} text-white`}>
                <h5 className="modal-title">
                  {modalType === "success" ? "Uspeh" : "Greška"}
                </h5>
                <button
                  type="button"
                  className="btn-close btn-close-white"
                  onClick={() => setShowModal(false)}
                ></button>
              </div>
              <div className="modal-body">
                <p>{modalMsg}</p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className={`btn btn-${modalType}`}
                  onClick={() => setShowModal(false)}
                >
                  Zatvori
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Register;
