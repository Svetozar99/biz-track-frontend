import React, { useState, useEffect } from "react";
import { Card, Button, Table, Form, InputGroup } from "react-bootstrap";
// import "bootstrap-icons/font/bootstrap-icons.css";
import bgImage from "../assets/photo-bg.avif";

interface Client {
  id: number;
  username: string;
  email: string;
  role: string;
  firstName: string;
  lastName: string;
}

const ClientList: React.FC = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Client>("username");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    // Dummy podaci (API call ovde)
    setClients([
      { id: 1, username: "admin123", email: "admin@mail.com", role: "ADMIN", firstName: "Petar", lastName: "Petrović" },
      { id: 2, username: "user456", email: "user@mail.com", role: "USER", firstName: "Jovan", lastName: "Jovanović" },
      { id: 3, username: "mika", email: "mika@mail.com", role: "USER", firstName: "Milan", lastName: "Mikić" },
    ]);
  }, []);

  const handleSort = (field: keyof Client) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);
  };

  const sortedClients = [...clients]
    .filter(
      (c) =>
        c.username.toLowerCase().includes(search.toLowerCase()) ||
        c.email.toLowerCase().includes(search.toLowerCase()) ||
        c.firstName.toLowerCase().includes(search.toLowerCase()) ||
        c.lastName.toLowerCase().includes(search.toLowerCase())
    )
    .sort((a, b) => {
      const valA = a[sortField].toString().toLowerCase();
      const valB = b[sortField].toString().toLowerCase();
      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Card
  className="shadow-lg border-0 rounded-4 bg-white bg-opacity-75"
  style={{ width: "90%", maxWidth: "1400px" }}
>
  <Card.Header className="bg-primary text-white d-flex justify-content-between align-items-center p-4">
    <h2 className="mb-0">📊 Client List</h2>
    <Button variant="light" size="lg" className="fw-bold">
      <i className="bi bi-person-plus-fill me-2"></i>Add Client
    </Button>
  </Card.Header>
  <Card.Body className="p-5">
    {/* Search */}
    <InputGroup className="mb-4">
      <InputGroup.Text>
        <i className="bi bi-search"></i>
      </InputGroup.Text>
      <Form.Control
        placeholder="Search clients..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="fs-5"
      />
    </InputGroup>

    {/* Table */}
    <div className="table-responsive">
      <Table hover striped bordered className="align-middle fs-4">
        <thead className="table-dark">
          <tr>
            <th onClick={() => handleSort("username")} style={{ cursor: "pointer" }}>
              Username {sortField === "username" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("email")} style={{ cursor: "pointer" }}>
              Email {sortField === "email" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("firstName")} style={{ cursor: "pointer" }}>
              First Name {sortField === "firstName" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("lastName")} style={{ cursor: "pointer" }}>
              Last Name {sortField === "lastName" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th onClick={() => handleSort("role")} style={{ cursor: "pointer" }}>
              Role {sortField === "role" && (sortOrder === "asc" ? "▲" : "▼")}
            </th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {sortedClients.map((client) => (
            <tr key={client.id}>
              <td>{client.username}</td>
              <td>{client.email}</td>
              <td>{client.firstName}</td>
              <td>{client.lastName}</td>
              <td>
                <span
                  className={`badge px-4 py-3 fs-6 ${
                    client.role === "ADMIN" ? "bg-danger" : "bg-secondary"
                  }`}
                >
                  {client.role}
                </span>
              </td>
              <td>
                <Button variant="warning" size="sm" className="me-2">
                  <i className="bi bi-pencil-fill"></i>
                </Button>
                <Button variant="danger" size="sm">
                  <i className="bi bi-trash-fill"></i>
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  </Card.Body>
</Card>

    </div>
  );
};

export default ClientList;
