import React, { useState } from "react";
import { useAuth } from "../auth/AuthProvider";
import { useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const { login } = useAuth();
  const nav = useNavigate();

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [modalMsg, setModalMsg] = useState("");
  const [modalType, setModalType] = useState<"success" | "danger" | "info">("info");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login(username, password);
      nav("/dashboard");
    } catch (err) {
      setModalType("danger");
      setModalMsg("Login failed. Proverite korisničko ime i lozinku.");
      setShowModal(true);
    }
  };

  const showInfo = (msg: string) => {
    setModalType("info");
    setModalMsg(msg);
    setShowModal(true);
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "#f8f9fa" }}
    >
      <div
        className="card shadow-lg p-4 p-md-5 rounded-4"
        style={{ width: "100%", maxWidth: "400px" }}
      >
        <div className="text-center mb-4">
          <h1 className="fw-bold text-primary">Dobro došli</h1>
          <p className="text-muted">Prijavite se da nastavite</p>
        </div>

        <form onSubmit={submit}>
          <div className="mb-3">
            <label className="form-label fw-medium">Korisničko ime</label>
            <input
              type="text"
              className="form-control form-control-lg rounded-pill"
              placeholder="Unesite korisničko ime"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-medium">Lozinka</label>
            <input
              type="password"
              className="form-control form-control-lg rounded-pill"
              placeholder="Unesite lozinku"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="d-flex justify-content-between mb-4 flex-column flex-sm-row">
            <span
              className="text-primary fw-medium mb-2 mb-sm-0"
              onClick={() => showInfo("Funkcionalnost za reset lozinke još nije implementirana.")}
              style={{ cursor: "pointer" }}
            >
              Zaboravili ste lozinku?
            </span>
            <span
              className="text-primary fw-medium"
              onClick={() => nav("/register")}
              style={{ cursor: "pointer" }}
            >
              Registrujte se
            </span>
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-lg w-100 rounded-pill"
          >
            Prijava
          </button>
        </form>

        <div className="text-center mt-4 text-muted small">
          &copy; 2025 Vaš Projekat
        </div>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal fade show d-block" tabIndex={-1} role="dialog">
          <div className="modal-dialog modal-dialog-centered" role="document">
            <div className={`modal-content border-${modalType}`}>
              <div
                className={`modal-header ${
                  modalType === "danger"
                    ? "bg-danger text-white"
                    : modalType === "success"
                    ? "bg-success text-white"
                    : "bg-primary text-white"
                }`}
              >
                <h5 className="modal-title">
                  {modalType === "danger"
                    ? "Greška"
                    : modalType === "success"
                    ? "Uspeh"
                    : "Informacija"}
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
                  className={`btn btn-${modalType === "info" ? "primary" : modalType}`}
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
}
