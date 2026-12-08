import { useEffect, useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FormControl, InputGroup, Table } from 'react-bootstrap';

function Clients() {
  const [search, setSearch] = useState("");
  const [show, setShow] = useState(false);

  const [clients, setClients] = useState(() => {
    const savedClients = localStorage.getItem("clients");
    return savedClients ? JSON.parse(savedClients) : [];
  });

  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: ""
  });

  // Save data in localStorage
  useEffect(() => {
    localStorage.setItem("clients", JSON.stringify(clients));
  }, [clients]);

  const handleClose = () => {
    setShow(false);

    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setEditId(null);
  };

  const handleShow = () => {
    setEditId(null);

    setFormData({
      name: "",
      email: "",
      phone: ""
    });

    setShow(true);
  };

  // Input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Save / Update
  const handleSave = () => {

    // Validation
    if (!formData.name || !formData.email || !formData.phone) {
      alert("Please fill all data");
      return;
    }

    // Update
    if (editId !== null) {

      const updateClients = clients.map((client) =>
        client.id === editId
          ? {
            ...client,
            name: formData.name,
            email: formData.email,
            phone: formData.phone
          }
          : client
      );

      setClients(updateClients);
      handleClose();
      return;
    }

    // Add new client
    const newClient = {
      id: Date.now(),
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    };

    setClients([...clients, newClient]);

    handleClose();
  };

  // Edit
  const handleEdit = (client) => {
    setEditId(client.id);

    setFormData({
      name: client.name,
      email: client.email,
      phone: client.phone
    });

    setShow(true);
  };

  // Delete
  const handleDelete = (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this data?"
    );

    if (!confirmDelete) {
      return;
    }

    const updateClients = clients.filter(
      (client) => client.id !== id
    );

    setClients(updateClients);
  };

  // Search
  const filterdata = clients.filter((client) => {
    const searchText = search.toLowerCase();

    return (
      client.name.toLowerCase().includes(searchText) ||
      client.email.toLowerCase().includes(searchText) ||
      client.phone.includes(searchText)
    );
  });

  return (
    <div style={{ marginTop: "20px", backgroundColor: "white", padding: "30px", borderRadius: "12px" }}>

      {/* Search + Add */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px" }}>
        <h1>Clients</h1>
        <InputGroup style={{ width: "200px" }}>
          <FormControl
            type="text" placeholder="Search data" value={search} onChange={(e) => setSearch(e.target.value)} />
        </InputGroup>

        <Button variant="primary" onClick={handleShow}>
          Add Client
        </Button>
      </div>

      {/* Table */}
      <Table striped bordered hover>

        <thead>
          <tr>

            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{ width: "180px" }}>Action</th>
          </tr>
        </thead>

        <tbody>

          {filterdata.length > 0 ? (

            filterdata.map((client) => (

              <tr key={client.id}>

                <td>{client.name}</td>

                <td>{client.email}</td>

                <td>{client.phone}</td>

                <td>
                  <div style={{ display: "flex", gap: "5px" }}>
                    <Button variant="success" size="sm" onClick={() => handleEdit(client)}>
                      Edit
                    </Button>

                    <Button variant="danger" size="sm" onClick={() => handleDelete(client.id)}>
                      Delete
                    </Button>
                  </div>
                </td>

              </tr>
            ))

          ) : (

            <tr>
              <td colSpan={5} style={{ textAlign: "center", padding: "30px" }}>
                {search ? "No client found" : "No data"}
              </td>
            </tr>

          )}

        </tbody>
      </Table>

      {/* Modal */}
      <Modal show={show} onHide={handleClose}>

        <Modal.Header closeButton>
          <Modal.Title>
            {editId !== null ? "Edit Client" : "Add Client"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body>

          <Form>

            <Form.Group className="mb-3">
              <Form.Label>Name</Form.Label>

              <Form.Control
                type="text"
                name="name"
                placeholder="Enter your name"
                value={formData.name}
                onChange={handleChange}
                autoFocus
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email address</Form.Label>

              <Form.Control
                type="email"
                name="email"
                placeholder="name@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Phone Number</Form.Label>

              <Form.Control
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
              />
            </Form.Group>

          </Form>

        </Modal.Body>

        <Modal.Footer>

          <Button
            variant="secondary"
            onClick={handleClose}
          >
            Close
          </Button>

          <Button
            variant="primary"
            onClick={handleSave}
          >
            {editId !== null
              ? "Update Client"
              : "Save Client"}
          </Button>

        </Modal.Footer>

      </Modal>

    </div>
  );
}

export default Clients;