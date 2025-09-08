import React, { useState, useEffect } from "react";
import { Card, Button, Table, Form, InputGroup } from "react-bootstrap";
import bgImage from "../assets/photo-bg.avif";

interface Request {
  id: number;
  title: string;
  requester: string;
  status: string;
  date: string;
}

const RequestList: React.FC = () => {
  const [requests, setRequests] = useState<Request[]>([]);
  const [search, setSearch] = useState("");
  const [sortField, setSortField] = useState<keyof Request>("title");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  useEffect(() => {
    // Dummy podaci (API call kasnije)
    setRequests([
      { id: 1, title: "Vacation Request", requester: "Petar Petrović", status: "Approved", date: "2025-09-01" },
      { id: 2, title: "Purchase Laptop", requester: "Jovan Jovanović", status: "Pending", date: "2025-09-05" },
      { id: 3, title: "Work From Home", requester: "Milan Mikić", status: "Rejected", date: "2025-09-07" },
    ]);
  }, []);

  const handleSort = (field: keyof Request) => {
    const order = sortField === field && sortOrder === "asc" ? "desc" : "asc";
    setSortField(field);
    setSortOrder(order);
  };

  const sortedRequests = [...requests]
    .filter(
      (r) =>
        r.title.toLowerCase().includes(search.toLowerCase()) ||
        r.requester.toLowerCase().includes(search.toLowerCase()) ||
        r.status.toLowerCase().includes(search.toLowerCase())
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
        <Card.Header className="bg-success text-white d-flex justify-content-between align-items-center p-4">
          <h2 className="mb-0">📑 Request List</h2>
          <Button variant="light" size="lg" className="fw-bold">
            <i className="bi bi-plus-circle me-2"></i>New Request
          </Button>
        </Card.Header>
        <Card.Body className="p-5">
          {/* Search */}
          <InputGroup className="mb-4">
            <InputGroup.Text>
              <i className="bi bi-search"></i>
            </InputGroup.Text>
            <Form.Control
              placeholder="Search requests..."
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
                  <th onClick={() => handleSort("title")} style={{ cursor: "pointer" }}>
                    Title {sortField === "title" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th onClick={() => handleSort("requester")} style={{ cursor: "pointer" }}>
                    Requester {sortField === "requester" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th onClick={() => handleSort("status")} style={{ cursor: "pointer" }}>
                    Status {sortField === "status" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th onClick={() => handleSort("date")} style={{ cursor: "pointer" }}>
                    Date {sortField === "date" && (sortOrder === "asc" ? "▲" : "▼")}
                  </th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {sortedRequests.map((req) => (
                  <tr key={req.id}>
                    <td>{req.title}</td>
                    <td>{req.requester}</td>
                    <td>
                      <span
                        className={`badge px-4 py-3 fs-6 ${
                          req.status === "Approved"
                            ? "bg-success"
                            : req.status === "Pending"
                            ? "bg-warning text-dark"
                            : "bg-danger"
                        }`}
                      >
                        {req.status}
                      </span>
                    </td>
                    <td>{req.date}</td>
                    <td>
                      <Button variant="info" size="sm" className="me-2 text-white">
                        <i className="bi bi-eye-fill"></i>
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

export default RequestList;
